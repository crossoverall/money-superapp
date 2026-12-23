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

describe('Track 2 — Monolith UI Decomposition & CSS Deduplication', () => {
  it('extracts dashboard-export.js and shell-storage-health.js and registers both in sw.js & HTML', () => {
    const dashExportPath = path.join(ROOT_DIR, 'js/ui/dashboard-export.js');
    const shellHealthPath = path.join(ROOT_DIR, 'js/ui/shell-storage-health.js');
    assert.ok(fs.existsSync(dashExportPath), 'js/ui/dashboard-export.js must exist');
    assert.ok(fs.existsSync(shellHealthPath), 'js/ui/shell-storage-health.js must exist');

    const sw = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
    assert.ok(sw.includes("'./js/ui/dashboard-export.js'"), 'sw.js must cache dashboard-export.js');
    assert.ok(sw.includes("'./js/ui/shell-storage-health.js'"), 'sw.js must cache shell-storage-health.js');

    const dashHtml = fs.readFileSync(path.join(ROOT_DIR, 'dashboard.html'), 'utf8');
    const expIdx = dashHtml.indexOf('src="js/ui/dashboard-export.js"');
    const dashIdx = dashHtml.indexOf('src="js/dashboard.js"');
    assert.ok(expIdx > 0 && expIdx < dashIdx, 'dashboard-export.js must load before dashboard.js');

    const idxHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    const healthIdx = idxHtml.indexOf('src="js/ui/shell-storage-health.js"');
    const shellIdx = idxHtml.indexOf('src="js/app-shell.js"');
    assert.ok(healthIdx > 0 && healthIdx < shellIdx, 'shell-storage-health.js must load before app-shell.js');

    // Track 4 (v2.10.3): Verify all 6 primary controllers stay modular (<2,700L) and every js/ui/*.js is cached in sw.js
    for (const ctrl of [
      'js/app-shell.js',
      'js/dashboard.js',
      'js/remaining-money.js',
      'js/tax-calculator-base.js',
      'js/rebalance.js',
      'js/debt-calculator.js',
    ]) {
      const lineCount = fs.readFileSync(path.join(ROOT_DIR, ctrl), 'utf8').split('\n').length;
      assert.ok(lineCount < 2700, `${ctrl} (${lineCount}L) should remain modular (<2,700 lines)`);
    }
    const uiFiles = fs.readdirSync(path.join(ROOT_DIR, 'js/ui')).filter((f) => f.endsWith('.js'));
    assert.ok(uiFiles.length >= 18, `Expected >= 18 modular js/ui/*.js files (found ${uiFiles.length})`);
    for (const uiFile of uiFiles) {
      assert.ok(sw.includes(`'./js/ui/${uiFile}'`), `sw.js must precache ./js/ui/${uiFile}`);
    }

    // Verify duplicate :root tokens were removed from remaining-money.html (uses css/theme.css)
    const remHtml = fs.readFileSync(path.join(ROOT_DIR, 'remaining-money.html'), 'utf8');
    assert.ok(!remHtml.includes('--ink-faint: #8B9A92'), 'remaining-money.html must not override theme.css tokens');
  });

  it('preserves extracted window.* globals and renders cleanly in headless Chrome', async (t) => {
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
      const errors = [];
      ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id && pending.has(msg.id)) {
          const { resolve, reject } = pending.get(msg.id);
          pending.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        } else if (msg.method === 'Runtime.exceptionThrown') {
          const d = msg.params?.exceptionDetails;
          errors.push(`EXCEPTION: ${d?.exception?.description || d?.text}`);
        } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params?.type === 'error') {
          errors.push(`CONSOLE_ERROR: ${(msg.params.args || []).map((a) => a.value || a.description || '').join(' ')}`);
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

      const checks = [
        {
          page: 'index.html',
          expr: `({
            a: typeof window.inspectStorageHealth === 'function',
            b: typeof window.runStorageHealthCheck === 'function',
            c: typeof window.repairCorruptedStorage === 'function',
            d: typeof window.formatStorageBytes === 'function',
            e: typeof window.MoneyApp?.formatStorageBytes === 'function',
          })`,
        },
        {
          page: 'dashboard.html',
          expr: `({
            a: typeof window.generateDashboardDossierCSV === 'function',
            b: typeof window.openDriveModal === 'function',
            c: typeof window.closeDriveModal === 'function',
            d: typeof window.saveToGoogleDrive === 'function',
            e: typeof window.printDossierExecutiveReport === 'function',
            f: typeof window.shareDossierExecutiveSummary === 'function',
            g: typeof window.toggleDossierPrivacyMask === 'function',
          })`,
        },
        {
          page: 'remaining-money.html',
          expr: `({
            inkFaint: getComputedStyle(document.documentElement).getPropertyValue('--ink-faint').trim().toUpperCase(),
          })`,
        },
      ];

      for (const chk of checks) {
        errors.length = 0;
        await send('Page.navigate', { url: `http://127.0.0.1:${port}/${chk.page}` });
        await new Promise((r) => setTimeout(r, 300));
        for (let attempt = 0; attempt < 25; attempt++) {
          const ready = await send('Runtime.evaluate', {
            expression: 'document.readyState === "complete"',
            returnByValue: true,
          });
          if (ready.result?.value) break;
          await new Promise((r) => setTimeout(r, 100));
        }
        assert.deepEqual(errors, [], `Errors on ${chk.page}: ${errors.join('; ')}`);
        const res = await send('Runtime.evaluate', { expression: chk.expr, returnByValue: true });
        if (chk.page === 'remaining-money.html') {
          assert.equal(
            res.result?.value?.inkFaint,
            '#5E7169',
            'remaining-money.html should inherit WCAG AA --ink-faint',
          );
        } else {
          for (const [k, v] of Object.entries(res.result?.value || {})) {
            assert.equal(v, true, `${chk.page} missing export ${k}`);
          }
        }
      }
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
