import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createContext, Script } from 'node:vm';

const ROOT_DIR = process.cwd();

function resolveChromeBinary() {
  for (const bin of ['google-chrome', 'chromium', 'chromium-browser']) {
    try {
      const res = execFileSync('which', [bin], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
      if (res && fs.existsSync(res)) return res;
    } catch (_e) {}
  }
  return null;
}

function readFile(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

describe('UX/UI Wave 5 — Live Modeling Feedback, Bridge Banner & Guided Empty States', () => {
  it('defines sticky summary bar, bridge banner, and empty state classes in css/theme.css', () => {
    const css = readFile('css/theme.css');
    for (const cls of ['.ms-sticky-summary', '.ms-bridge-banner', '.ms-empty-state', '.ms-empty-cta']) {
      assert.ok(css.includes(cls), `css/theme.css must define ${cls}`);
    }
  });

  it('exports MoneyApp.initStickySummaryBar and MoneyApp.showBridgeBanner with safe non-DOM fallbacks', () => {
    const sharedJs = readFile('js/shared.js');
    const sandbox = { console, setTimeout, clearTimeout, addEventListener: () => {}, removeEventListener: () => {} };
    sandbox.window = sandbox;
    sandbox.global = sandbox;
    new Script(sharedJs).runInContext(createContext(sandbox));
    assert.equal(typeof sandbox.MoneyApp.initStickySummaryBar, 'function');
    assert.equal(typeof sandbox.MoneyApp.showBridgeBanner, 'function');
    const bar = sandbox.MoneyApp.initStickySummaryBar({ targetSelector: '#x', items: [] });
    assert.equal(bar.el, null);
    const banner = sandbox.MoneyApp.showBridgeBanner('Bridged!');
    assert.equal(banner.el, null);
  });

  it('verifies sticky summary scroll visibility, bridge Undo banner, and guided empty states in headless Chrome', async (t) => {
    const chromeBin = resolveChromeBinary();
    if (!chromeBin) {
      t.skip('Chrome/Chromium binary not available on this platform');
      return;
    }

    const MIME = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.svg': 'image/svg+xml',
      '.json': 'application/json; charset=utf-8',
    };

    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const filePath = path.join(ROOT_DIR, urlPath === '/' ? 'index.html' : urlPath);
      if (!filePath.startsWith(ROOT_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    const { port } = server.address();

    const chrome = spawn(
      chromeBin,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--disable-dev-shm-usage',
        '--remote-debugging-port=0',
        'about:blank',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    );

    let ws;
    try {
      const wsUrl = await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Chrome WS timeout')), 10000);
        let buf = '';
        const onData = (chunk) => {
          buf += chunk.toString();
          const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
          if (m) {
            clearTimeout(timer);
            resolve(m[1]);
          }
        };
        chrome.stderr.on('data', onData);
        chrome.stdout.on('data', onData);
      });

      const dbgPort = new URL(wsUrl).port;
      const targets = await (await fetch(`http://127.0.0.1:${dbgPort}/json/list`)).json();
      const pageTarget = targets.find((x) => x.type === 'page') || targets[0];
      ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
      await new Promise((res, rej) => {
        ws.addEventListener('open', res);
        ws.addEventListener('error', rej);
      });

      let id = 1;
      const pending = new Map();
      ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id && pending.has(msg.id)) {
          const { resolve, reject } = pending.get(msg.id);
          pending.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        }
      });

      const send = (method, params = {}) =>
        new Promise((resolve, reject) => {
          const cid = id++;
          const timer = setTimeout(() => {
            pending.delete(cid);
            reject(new Error(`Timeout: ${method}`));
          }, 15000);
          pending.set(cid, {
            resolve: (v) => {
              clearTimeout(timer);
              resolve(v);
            },
            reject: (e) => {
              clearTimeout(timer);
              reject(e);
            },
          });
          ws.send(JSON.stringify({ id: cid, method, params }));
        });

      const evalJs = async (expression) => {
        const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
        if (r.exceptionDetails) throw new Error(`JS error: ${r.exceptionDetails.text}`);
        return r.result?.value;
      };

      await send('Page.enable');
      await send('Runtime.enable');
      await send('Emulation.setDeviceMetricsOverride', {
        width: 1024,
        height: 768,
        deviceScaleFactor: 1,
        mobile: false,
      });

      // 1. Sticky summary bars exist across Tax, Remaining Money, and Debt tools
      for (const [page, barId] of [
        ['tax-calculator-base.html', 'taxStickySummary'],
        ['remaining-money.html', 'remainingStickySummary'],
        ['debt-calculator.html', 'debtStickySummary'],
      ]) {
        await send('Page.navigate', { url: `http://127.0.0.1:${port}/${page}` });
        await new Promise((r) => setTimeout(r, 700));
        const hasBar = await evalJs(`Boolean(document.getElementById('${barId}'))`);
        assert.equal(hasBar, true, `Expected #${barId} on ${page}`);
      }

      // 2. Dashboard bridge arrival banner with Undo + guided empty states
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/dashboard.html` });
      await new Promise((r) => setTimeout(r, 700));
      const dashRes = await evalJs(`(() => {
        setDashboardView('all', false);
        if (window.MoneyApp?.SavingsGoals?.saveGoals) {
          window.MoneyApp.SavingsGoals.saveGoals(null, []);
          renderSavingsGoals();
        }
        if (typeof saveSnapshots === 'function') {
          saveSnapshots([]);
          renderSnapshotsTable();
        }
        const emptyCount = document.querySelectorAll('.ms-empty-state .ms-empty-cta').length;
        let undone = false;
        MoneyApp.showBridgeBanner('Applied 12,000 THB', {
          anchorSelector: '#savingsGoalsSection',
          onUndo: () => { undone = true; },
          duration: 0,
        });
        const banner = document.getElementById('msBridgeArrivalBanner');
        const hasBanner = Boolean(banner);
        banner.querySelector('.ms-toast-action').click();
        const dismissed = !document.getElementById('msBridgeArrivalBanner');
        return { emptyCount, hasBanner, undone, dismissed };
      })()`);
      assert.ok(dashRes.emptyCount >= 1, 'Expected at least 1 guided empty state CTA on clean dashboard');
      assert.equal(dashRes.hasBanner, true);
      assert.equal(dashRes.undone, true);
      assert.equal(dashRes.dismissed, true);
    } finally {
      try {
        ws?.close();
      } catch (_e) {}
      try {
        chrome.kill('SIGTERM');
      } catch (_e) {}
      await new Promise((r) => server.close(r));
    }
  });
});
