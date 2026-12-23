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

describe('Track 4 — Unified Chart Core, Worker Bridge & Windowed Amortization Schedule', () => {
  it('implements MoneyApp.Chart helpers with safe bounds and XSS escaping, cached in sw.js', () => {
    const sw = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
    assert.ok(sw.includes("'./js/engines/chart-core.js'"), 'sw.js must cache js/engines/chart-core.js');

    const chartCode = fs.readFileSync(path.join(ROOT_DIR, 'js/engines/chart-core.js'), 'utf8');
    const sandbox = { Math, Number, String, Array, Object, RegExp, globalThis: null };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    new Script(chartCode).runInContext(createContext(sandbox));

    const Chart = sandbox.MoneyApp.Chart;
    assert.ok(Chart, 'MoneyApp.Chart must be exported');

    const vb = Chart.createViewBox(600, 240, { top: 20, right: 30, bottom: 40, left: 50 });
    assert.equal(vb.viewBox, '0 0 600 240');
    assert.equal(vb.innerWidth, 520);
    assert.equal(vb.innerHeight, 180);

    const ticks = Chart.computeNiceTicks(0, 93, 5);
    assert.ok(Array.isArray(ticks) && ticks.length >= 4);
    assert.ok(ticks[0] <= 0 && ticks[ticks.length - 1] >= 93);

    const equalTicks = Chart.computeNiceTicks(50, 50, 4);
    assert.ok(equalTicks.length >= 2 && equalTicks.every((n) => Number.isFinite(n)));

    const clamped = Chart.clampTooltipPosition(999, -50, 120, 60, 320, 240, 8);
    assert.equal(clamped.left, 192);
    assert.equal(clamped.top, 8);

    const pills = Chart.renderLegendPills([
      { label: '<img src=x onerror=alert(1)>', color: 'javascript:bad', value: '100' },
    ]);
    assert.ok(!pills.includes('<img'), 'renderLegendPills must escape HTML in labels');
    assert.ok(pills.includes('&lt;img'), 'renderLegendPills must encode < as &lt;');
    assert.ok(!pills.includes('javascript:'), 'renderLegendPills must sanitize invalid colors');
  });

  it('exposes MoneyApp.runSimulationAsync with synchronous fallback in non-Worker environments', async () => {
    const sharedJs = fs.readFileSync(path.join(ROOT_DIR, 'js/shared.js'), 'utf8');
    const sandbox = { console, setTimeout, clearTimeout, addEventListener: () => {}, removeEventListener: () => {} };
    sandbox.window = sandbox;
    sandbox.global = sandbox;
    new Script(sharedJs).runInContext(createContext(sandbox));

    assert.equal(typeof sandbox.MoneyApp.runSimulationAsync, 'function');
    const res = await sandbox.MoneyApp.runSimulationAsync('SIMULATE_MONTE_CARLO', { n: 42 }, (p) => ({ ok: p.n * 2 }));
    assert.deepEqual(res, { ok: 84 });
  });

  it('windows debt amortization schedule to 24 rows with working bilingual expand/collapse toggle in Chrome', async (t) => {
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
          const msgId = id++;
          const timer = setTimeout(() => {
            pending.delete(msgId);
            reject(new Error(`CDP timeout: ${method}`));
          }, 15000);
          pending.set(msgId, {
            resolve: (v) => {
              clearTimeout(timer);
              resolve(v);
            },
            reject: (e) => {
              clearTimeout(timer);
              reject(e);
            },
          });
          ws.send(JSON.stringify({ id: msgId, method, params }));
        });

      await send('Runtime.enable');
      await send('Page.enable');
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/debt-calculator.html` });
      await new Promise((r) => setTimeout(r, 350));
      for (let i = 0; i < 25; i++) {
        try {
          const ok = await send('Runtime.evaluate', {
            expression: 'document.readyState === "complete" && typeof window.toggleFullSchedule === "function"',
            returnByValue: true,
          });
          if (ok.result?.value) break;
        } catch (_e) {
          // Transient error while document commits
        }
        await new Promise((r) => setTimeout(r, 100));
      }

      const res = await send('Runtime.evaluate', {
        expression: `(() => {
          localStorage.setItem('moneySuperapp.lang', 'en');
          const tbody = document.getElementById('scheduleTableBody');
          const initialRows = tbody ? tbody.querySelectorAll('tr').length : 0;
          const btn = document.getElementById('btnToggleFullSchedule');
          const hasToggle = Boolean(btn);
          let expandedRows = initialRows;
          let collapsedAgainRows = initialRows;
          let toggleTextEn = '';
          if (btn) {
            toggleTextEn = btn.textContent || '';
            btn.click();
            expandedRows = tbody.querySelectorAll('tr').length;
            const btn2 = document.getElementById('btnToggleFullSchedule');
            if (btn2) btn2.click();
            collapsedAgainRows = tbody.querySelectorAll('tr').length;
          }
          return { initialRows, hasToggle, expandedRows, collapsedAgainRows, toggleTextEn };
        })()`,
        returnByValue: true,
      });

      const v = res.result?.value;
      assert.equal(v.hasToggle, true, 'Default debt schedule (>24 months) must show #btnToggleFullSchedule');
      assert.equal(v.initialRows, 25, 'Collapsed schedule must render 24 data rows + 1 toggle row');
      assert.ok(v.expandedRows > 25, `Expanded schedule must show >25 rows (got ${v.expandedRows})`);
      assert.equal(v.collapsedAgainRows, 25, 'Second click must collapse back to 24 rows + toggle row');
    } finally {
      try {
        ws?.close();
      } catch (_e) {}
      try {
        chrome.kill('SIGKILL');
      } catch (_e) {}
      server.close();
    }
  });

  it('activates MoneyApp.loadEngine(), MoneyApp.Chart, and unified runSimulationAsync in production', () => {
    const dashHtml = fs.readFileSync(path.join(ROOT_DIR, 'dashboard.html'), 'utf8');
    const dashJs =
      fs.readFileSync(path.join(ROOT_DIR, 'js/dashboard.js'), 'utf8') +
      '\n' +
      fs.readFileSync(path.join(ROOT_DIR, 'js/ui/dashboard-snapshots.js'), 'utf8');
    const dashViz = fs.readFileSync(path.join(ROOT_DIR, 'js/engines/dashboard-viz.js'), 'utf8');
    const cashViz = fs.readFileSync(path.join(ROOT_DIR, 'js/engines/cashflow-viz.js'), 'utf8');
    const workerJs = fs.readFileSync(path.join(ROOT_DIR, 'js/workers/simulation-worker.js'), 'utf8');

    // Lazy-loaded secondary dashboard engines are not eagerly included in dashboard.html
    for (const lazy of ['insurance.js', 'retirement-buckets.js', 'stress-test.js']) {
      assert.ok(!dashHtml.includes(`js/engines/${lazy}`), `dashboard.html should lazy-load ${lazy} via loadEngine()`);
    }
    assert.ok(dashJs.includes("MoneyApp.loadEngine('insurance')"), 'dashboard.js must lazy-load insurance');
    assert.ok(
      dashJs.includes("MoneyApp.loadEngine('retirement-buckets')"),
      'dashboard.js must lazy-load retirement-buckets',
    );
    assert.ok(dashJs.includes("MoneyApp.loadEngine('stress-test')"), 'dashboard.js must lazy-load stress-test');

    // MoneyApp.Chart adoption across viz engines and dashboard tooltip clamping
    assert.ok(dashHtml.includes('js/engines/chart-core.js'), 'dashboard.html must load chart-core.js');
    assert.ok(dashViz.includes('Chart?.createViewBox'), 'dashboard-viz.js must delegate viewBox to MoneyApp.Chart');
    assert.ok(cashViz.includes('Chart?.createViewBox'), 'cashflow-viz.js must delegate viewBox to MoneyApp.Chart');
    assert.ok(dashJs.includes('Chart?.clampTooltipPosition'), 'dashboard.js must clamp tooltips via MoneyApp.Chart');

    // Unified Worker delegation & SIMULATE_STRESS_TEST task
    assert.ok(
      dashJs.includes("MoneyApp.runSimulationAsync('SIMULATE_MONTE_CARLO'"),
      'dashboard.js must use shared runSimulationAsync',
    );
    assert.ok(
      workerJs.includes("type === 'SIMULATE_STRESS_TEST'"),
      'simulation-worker.js must handle SIMULATE_STRESS_TEST',
    );
  });
});
