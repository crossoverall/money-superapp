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

describe('UX/UI Wave 6 — Contextual Glossary Tooltips & Skip-Link Accessibility', () => {
  it('defines skip-link, help trigger, and tooltip popover styles in css/theme.css', () => {
    const css = readFile('css/theme.css');
    for (const cls of ['.ms-skip-link', '.ms-help-btn', '.ms-tooltip-popover', '.ms-tooltip-title']) {
      assert.ok(css.includes(cls), `css/theme.css must define ${cls}`);
    }
  });

  it('exports MoneyApp.GLOSSARY with full TH/EN symmetry and MoneyApp.Tooltip', () => {
    const sharedJs = readFile('js/shared.js');
    const sandbox = { console, setTimeout, clearTimeout, addEventListener: () => {}, removeEventListener: () => {} };
    sandbox.window = sandbox;
    sandbox.global = sandbox;
    new Script(sharedJs).runInContext(createContext(sandbox));

    const glossary = sandbox.MoneyApp.GLOSSARY;
    assert.ok(glossary && Object.keys(glossary).length >= 5);
    for (const [key, entry] of Object.entries(glossary)) {
      assert.ok(entry.titleTh && entry.titleEn, `Glossary "${key}" missing bilingual title`);
      assert.ok(entry.bodyTh && entry.bodyEn, `Glossary "${key}" missing bilingual body`);
    }
    assert.equal(typeof sandbox.MoneyApp.Tooltip.show, 'function');
    assert.equal(typeof sandbox.MoneyApp.Tooltip.hide, 'function');
  });

  it('auto-injects skip-link on all 7 tools and clamps contextual glossary popovers inside mobile viewport', async (t) => {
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
      await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 1, mobile: true });

      // 1. All 7 standalone tools have a skip-link
      for (const page of [
        'dashboard.html',
        'rebalance.html',
        'months-slips.html',
        'tax-calculator-base.html',
        'tax-calculator.html',
        'remaining-money.html',
        'debt-calculator.html',
      ]) {
        await send('Page.navigate', { url: `http://127.0.0.1:${port}/${page}` });
        await new Promise((r) => setTimeout(r, 500));
        const hasSkip = await evalJs(`Boolean(document.querySelector('.skip-link, .ms-skip-link'))`);
        assert.equal(hasSkip, true, `${page} must render an accessible skip-link`);
      }

      // 2. Clamped glossary popover on narrow 320x568 viewport + Escape dismiss
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/debt-calculator.html` });
      await new Promise((r) => setTimeout(r, 600));
      const popRes = await evalJs(`(() => {
        const btn = document.querySelector('[data-ms-glossary="avalancheVsSnowball"]');
        btn.click();
        const pop = document.getElementById('msTooltipPopover');
        const r = pop.getBoundingClientRect();
        const clamped = r.left >= 0 && r.right <= window.innerWidth && r.top >= 0 && r.bottom <= window.innerHeight;
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        const closed = !document.getElementById('msTooltipPopover');
        return { clamped, closed, ariaExpanded: btn.getAttribute('aria-expanded') };
      })()`);
      assert.equal(popRes.clamped, true);
      assert.equal(popRes.closed, true);
      assert.equal(popRes.ariaExpanded, 'false');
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
