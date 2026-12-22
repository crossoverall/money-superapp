import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { describe, it } from 'node:test';
import '../js/engines/storage-db.js';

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

describe('Track 5 — Financial Features v3.0 (FIRE UI, Tax Year 2025/2026 & Schema v4)', () => {
  it('runs idempotent v3 -> v4 schema migration without overwriting existing FIRE preferences', () => {
    const SchemaMigration = globalThis.MoneyApp.SchemaMigration;
    const store = { 'moneySuperapp.schemaVersion': '3' };
    const r1 = SchemaMigration.migrate(store, 4);
    assert.equal(r1.fromVersion, 3);
    assert.equal(r1.toVersion, 4);
    assert.ok(r1.appliedMigrations.includes('v3_to_v4_fire_planner_defaults'));
    assert.equal(r1.migratedKeysCount, 1);

    // Repeat call is a no-op
    const r2 = SchemaMigration.migrate(store, 4);
    assert.equal(r2.appliedMigrations.length, 0);
    assert.equal(r2.migratedKeysCount, 0);

    // Pre-existing valid preferences are preserved
    const custom = JSON.stringify({
      monthlyExpenses: 80000,
      monthlySavings: 40000,
      expectedReturnPct: 8,
      inflationPct: 2,
      swrPct: 3.5,
      useRealTerms: false,
    });
    const store2 = { 'moneySuperapp.schemaVersion': '3', 'moneySuperapp.fire.v1': custom };
    const r3 = SchemaMigration.migrate(store2, 4);
    assert.equal(r3.migratedKeysCount, 0);
    assert.equal(store2['moneySuperapp.fire.v1'], custom);
  });

  it('verifies FIRE panel + Real/Nominal toggle and Tax Year 2025/2026 SSO sync in headless Chrome', async (t) => {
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

      // 1. Dashboard FIRE calculator inside Simulators view
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/dashboard.html` });
      for (let i = 0; i < 30; i++) {
        try {
          const ok = await send('Runtime.evaluate', {
            expression: 'document.readyState === "complete" && typeof window.updateFirePlanner === "function"',
            returnByValue: true,
          });
          if (ok.result?.value) break;
        } catch (_e) {}
        await new Promise((r) => setTimeout(r, 100));
      }

      const fireRes = await send('Runtime.evaluate', {
        expression: `(() => {
          window.setDashboardView('simulators', false);
          document.getElementById('inpFireExpenses').value = '40000';
          document.getElementById('inpFireMonthlySave').value = '20000';
          document.getElementById('chkFireRealTerms').checked = true;
          const real = window.updateFirePlanner();
          document.getElementById('chkFireRealTerms').checked = false;
          const nominal = window.updateFirePlanner();
          const panel = document.getElementById('panelFireCalculator');
          return {
            visible: panel && !panel.classList.contains('ms-view-hidden'),
            realTarget: real?.fireNumber,
            realYears: real?.yearsToFire,
            nominalYears: nominal?.yearsToFire,
          };
        })()`,
        returnByValue: true,
      });
      assert.equal(fireRes.result?.value?.visible, true, '#panelFireCalculator must be visible in Simulators view');
      assert.equal(fireRes.result?.value?.realTarget, 12_000_000);
      assert.ok(fireRes.result?.value?.nominalYears < fireRes.result?.value?.realYears);

      // 2. Tax Year 2025/2026 selector SSO sync on tax-calculator-base.html
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/tax-calculator-base.html` });
      for (let i = 0; i < 30; i++) {
        try {
          const ok = await send('Runtime.evaluate', {
            expression: 'document.readyState === "complete" && typeof window.onTaxYearChange === "function"',
            returnByValue: true,
          });
          if (ok.result?.value) break;
        } catch (_e) {}
        await new Promise((r) => setTimeout(r, 100));
      }

      const taxRes = await send('Runtime.evaluate', {
        expression: `(() => {
          const yearEl = document.getElementById('taxYear');
          const ssoEl = document.getElementById('ssoCap');
          yearEl.value = '2025';
          window.onTaxYearChange();
          const sso2025 = ssoEl.value;
          yearEl.value = '2026';
          window.onTaxYearChange();
          const sso2026 = ssoEl.value;
          return { sso2025, sso2026 };
        })()`,
        returnByValue: true,
      });
      assert.equal(taxRes.result?.value?.sso2025, '750');
      assert.equal(taxRes.result?.value?.sso2026, '875');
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
});
