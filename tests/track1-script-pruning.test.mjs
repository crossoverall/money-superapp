import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createContext, Script } from 'node:vm';
import zlib from 'node:zlib';

const ROOT_DIR = process.cwd();

const HTML_PAGES = [
  'index.html',
  'dashboard.html',
  'rebalance.html',
  'months-slips.html',
  'tax-calculator-base.html',
  'tax-calculator.html',
  'remaining-money.html',
  'debt-calculator.html',
];

function resolveChromeBinary() {
  for (const bin of ['google-chrome', 'chromium', 'chromium-browser']) {
    try {
      const res = execFileSync('which', [bin], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
      if (res && fs.existsSync(res)) return res;
    } catch (_e) {}
  }
  return null;
}

function measurePageGzip(htmlFile) {
  const html = fs.readFileSync(path.join(ROOT_DIR, htmlFile), 'utf8');
  const assets = new Set([htmlFile]);
  for (const m of html.matchAll(/(?:src|href)="((?:css|js)\/[^"?#]+)"/g)) {
    const rel = m[1];
    if (fs.existsSync(path.join(ROOT_DIR, rel))) assets.add(rel);
  }
  let gzipBytes = 0;
  for (const rel of assets) {
    const buf = fs.readFileSync(path.join(ROOT_DIR, rel));
    gzipBytes += zlib.gzipSync(buf).length;
  }
  return gzipBytes;
}

describe('Track 1 — Per-Tool Engine Script Pruning & MoneyApp.loadEngine()', () => {
  it('exposes MoneyApp.loadEngine() with strict name validation and non-DOM fallback', async () => {
    const sharedJs = fs.readFileSync(path.join(ROOT_DIR, 'js/shared.js'), 'utf8');
    const sandbox = { console, setTimeout, clearTimeout, addEventListener: () => {}, removeEventListener: () => {} };
    sandbox.window = sandbox;
    sandbox.global = sandbox;
    new Script(sharedJs).runInContext(createContext(sandbox));

    assert.equal(typeof sandbox.MoneyApp.loadEngine, 'function');
    assert.equal(await sandbox.MoneyApp.loadEngine('gold'), false);
    await assert.rejects(() => sandbox.MoneyApp.loadEngine('../evil'), /Invalid engine name/);
    await assert.rejects(() => sandbox.MoneyApp.loadEngine('gold.js'), /Invalid engine name/);
    await assert.rejects(() => sandbox.MoneyApp.loadEngine(''), /Invalid engine name/);
  });

  it('prunes unused engine <script> tags across all 8 HTML pages while keeping every engine in sw.js', () => {
    const sw = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
    const engines = fs.readdirSync(path.join(ROOT_DIR, 'js/engines')).filter((f) => f.endsWith('.js'));
    for (const eng of engines) {
      assert.ok(sw.includes(`'./js/engines/${eng}'`), `sw.js must keep caching ./js/engines/${eng}`);
    }

    let totalScripts = 0;
    for (const file of HTML_PAGES) {
      const html = fs.readFileSync(path.join(ROOT_DIR, file), 'utf8');
      const count = [...html.matchAll(/src="js\/engines\/[^"]+"/g)].length;
      totalScripts += count;
      assert.ok(count <= 12, `${file} should load <= 12 engine scripts after pruning (found ${count})`);
    }
    assert.ok(totalScripts <= 45, `Expected total engine <script> tags <= 45 (found ${totalScripts})`);

    const dashGzip = measurePageGzip('dashboard.html');
    assert.ok(dashGzip < 180 * 1024, `dashboard.html gzip should be < 180 KB (got ${(dashGzip / 1024).toFixed(1)} KB)`);
  });

  it('loads all 8 HTML pages cleanly in headless Chrome and lazy-loads engines via loadEngine()', async (t) => {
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
      '.png': 'image/png',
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
          const txt = (msg.params.args || []).map((a) => a.value || a.description || '').join(' ');
          errors.push(`CONSOLE_ERROR: ${txt}`);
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

      for (const page of HTML_PAGES) {
        errors.length = 0;
        await send('Page.navigate', { url: `http://127.0.0.1:${port}/${page}` });
        await new Promise((r) => setTimeout(r, 350));
        for (let attempt = 0; attempt < 20; attempt++) {
          const ready = await send('Runtime.evaluate', {
            expression: 'document.readyState === "complete"',
            returnByValue: true,
          });
          if (ready.result?.value) break;
          await new Promise((r) => setTimeout(r, 100));
        }
        await new Promise((r) => setTimeout(r, 150));
        assert.deepEqual(errors, [], `Errors on ${page}: ${errors.join('; ')}`);

        if (page === 'months-slips.html') {
          const lazyRes = await send('Runtime.evaluate', {
            expression: `(async () => {
              const before = typeof window.MoneyApp.calculateThaiGoldMetrics;
              const ok1 = await window.MoneyApp.loadEngine('gold');
              const ok2 = await window.MoneyApp.loadEngine('gold');
              const count = document.querySelectorAll('script[data-lazy-engine="gold"]').length;
              return { ok1, ok2, count, before, hasAfter: typeof window.MoneyApp.calculateThaiGoldMetrics === 'function' };
            })()`,
            awaitPromise: true,
            returnByValue: true,
          });
          assert.equal(lazyRes.result?.value?.ok1, true);
          assert.equal(lazyRes.result?.value?.ok2, true);
          assert.equal(lazyRes.result?.value?.count, 1, 'loadEngine must deduplicate repeated loads');
          assert.equal(lazyRes.result?.value?.hasAfter, true, 'lazy-loaded gold engine should register on MoneyApp');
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
