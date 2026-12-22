import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { describe, it } from 'node:test';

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

describe('UX/UI Wave 3 — Information Architecture & Cognitive Load Reduction', () => {
  it('defines shared view-tab and pill-badge primitives in css/theme.css', () => {
    const css = readFile('css/theme.css');
    for (const cls of ['.ms-view-hidden', '.ms-view-tabs', '.ms-view-tab', '.ms-pill-badge']) {
      assert.ok(css.includes(cls), `css/theme.css must define ${cls}`);
    }
  });

  it('adds categorized Settings tabs, Dashboard workspace views, and live tax deduction pill markup', () => {
    const indexHtml = readFile('index.html');
    assert.ok(indexHtml.includes('id="settingsTabBar"'));
    for (const cat of ['all', 'profiles', 'sync', 'security', 'system']) {
      assert.ok(indexHtml.includes(`data-settings-tab="${cat}"`), `Missing settings tab ${cat}`);
    }
    for (const cat of ['profiles', 'sync', 'security', 'system']) {
      assert.ok(indexHtml.includes(`data-settings-cat="${cat}"`), `Missing data-settings-cat="${cat}"`);
    }

    const dashHtml = readFile('dashboard.html');
    assert.ok(dashHtml.includes('id="dashboardViewTabs"'));
    assert.ok(dashHtml.includes('id="lbl-btn-refresh"'));
    for (const view of ['overview', 'goals', 'simulators', 'history', 'all']) {
      assert.ok(dashHtml.includes(`data-dash-view="${view}"`), `Missing dashboard view ${view}`);
    }

    const taxHtml = readFile('tax-calculator-base.html');
    assert.ok(taxHtml.includes('id="badge-more-deduct-total"'));
    assert.ok(taxHtml.includes('id="lbl-more-deduct"'));
  });

  it('verifies Settings tabs, Dashboard views persistence, and Tax live subtotal pill in headless Chrome', async (t) => {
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

      // 1. Settings Modal Tab Filtering
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
      await new Promise((r) => setTimeout(r, 700));
      const settingsRes = await evalJs(`(() => {
        openSettingsModal();
        const cards = [...document.querySelectorAll('#settingsModal [data-settings-cat]')];
        const allVisible = cards.filter(c => !c.classList.contains('ms-view-hidden')).length;

        selectSettingsTab('sync');
        const syncVisible = cards.filter(c => !c.classList.contains('ms-view-hidden'));
        const syncOnly = syncVisible.length > 0 && syncVisible.every(c => c.dataset.settingsCat === 'sync');

        selectSettingsTab('security');
        const secVisible = cards.filter(c => !c.classList.contains('ms-view-hidden'));
        const secOnly = secVisible.length === 1 && secVisible[0].dataset.settingsCat === 'security';

        selectSettingsTab('system');
        const sysVisible = cards.filter(c => !c.classList.contains('ms-view-hidden'));
        const sysOnly = sysVisible.length === 3 && sysVisible.every(c => c.dataset.settingsCat === 'system');

        selectSettingsTab('all');
        const restored = cards.filter(c => !c.classList.contains('ms-view-hidden')).length;
        closeSettingsModal();
        return { total: cards.length, allVisible, syncOnly, secOnly, sysOnly, restored };
      })()`);
      assert.equal(settingsRes.allVisible, settingsRes.total);
      assert.equal(settingsRes.syncOnly, true);
      assert.equal(settingsRes.secOnly, true);
      assert.equal(settingsRes.sysOnly, true);
      assert.equal(settingsRes.restored, settingsRes.total);

      // 2. Dashboard Workspace Views & Persistence
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/dashboard.html` });
      await new Promise((r) => setTimeout(r, 700));
      const dashRes = await evalJs(`(() => {
        const vis = (id) => !document.getElementById(id).classList.contains('ms-view-hidden');
        const svgW = document.getElementById('svgChart').getBoundingClientRect().width;
        const overviewOk = vis('panelKPIs') && vis('panelComposition') && vis('panelGrowthTrends') && svgW > 0 && !vis('panelGoals') && !vis('panelHistory');

        setDashboardView('goals');
        const goalsOk = vis('panelGoals') && vis('panelInsuranceAdequacy') && vis('panelChildEducationPlanner') && !vis('panelKPIs');
        const saved = localStorage.getItem('moneySuperapp.dashboardView');
        return { overviewOk, goalsOk, saved };
      })()`);
      assert.equal(dashRes.overviewOk, true);
      assert.equal(dashRes.goalsOk, true);
      assert.equal(dashRes.saved, 'goals');

      // Reload verifies persisted view
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/dashboard.html` });
      await new Promise((r) => setTimeout(r, 700));
      const reloadedGoals = await evalJs(
        `!document.getElementById('panelGoals').classList.contains('ms-view-hidden') && document.getElementById('panelKPIs').classList.contains('ms-view-hidden')`,
      );
      assert.equal(reloadedGoals, true);

      // 3. Tax Base Live Extra Deductions Subtotal Pill
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/tax-calculator-base.html` });
      await new Promise((r) => setTimeout(r, 700));
      const taxRes = await evalJs(`(() => {
        const sal = document.getElementById('salary');
        const esg = document.getElementById('thaiEsgDeduct');
        if (sal) sal.value = '50000';
        if (esg) esg.value = '100000';
        calculateTax();
        return document.getElementById('badge-more-deduct-total')?.textContent?.trim() || '';
      })()`);
      assert.ok(taxRes.includes('100,000'), `Expected 100,000 in #badge-more-deduct-total, got "${taxRes}"`);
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
