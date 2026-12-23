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

function loadSharedWithLocation(location) {
  const sharedJs = fs.readFileSync(path.join(ROOT_DIR, 'js/shared.js'), 'utf8');
  const sent = [];
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    location,
    parent: { postMessage: (msg, origin) => sent.push({ msg, origin }) },
    addEventListener: () => {},
    removeEventListener: () => {},
  };
  sandbox.window = sandbox;
  sandbox.global = sandbox;
  new Script(sharedJs).runInContext(createContext(sandbox));
  return { MoneyApp: sandbox.MoneyApp, sent };
}

describe('Track 3 — Security: Origin-Locked EventBus & innerHTML Sanitization', () => {
  it('locks EventBus targetOrigin on http(s): and rejects untrusted origins', () => {
    const { MoneyApp, sent } = loadSharedWithLocation({
      protocol: 'https:',
      origin: 'https://app.local',
    });
    assert.equal(MoneyApp.EventBus.getTargetOrigin(), 'https://app.local');
    assert.equal(MoneyApp.EventBus.isTrustedOrigin('https://app.local'), true);
    assert.equal(MoneyApp.EventBus.isTrustedOrigin('https://evil.example'), false);
    assert.equal(MoneyApp.EventBus.isTrustedOrigin('http://app.local'), false);

    assert.equal(MoneyApp.EventBus.postToParent({ action: 'shortcutKey', key: '2' }), true);
    assert.deepEqual(sent[0], { msg: { action: 'shortcutKey', key: '2' }, origin: 'https://app.local' });

    const { MoneyApp: fileApp, sent: fileSent } = loadSharedWithLocation({
      protocol: 'file:',
      origin: 'null',
    });
    assert.equal(fileApp.EventBus.getTargetOrigin(), '*');
    assert.equal(fileApp.EventBus.isTrustedOrigin('null'), true);
    assert.equal(fileApp.EventBus.postToParent({ action: 'clearBadge' }), true);
    assert.equal(fileSent[0].origin, '*');
  });

  it('removes wildcard cross-frame postMessage(..., "*") calls and escapes user-supplied innerHTML', () => {
    for (const file of ['js/shared.js', 'js/app-shell.js', 'js/dashboard.js']) {
      const src = fs.readFileSync(path.join(ROOT_DIR, file), 'utf8');
      const wildcardCalls = src.match(/postMessage\([^;]*['"]\*['"]\s*\)/g) || [];
      assert.deepEqual(wildcardCalls, [], `${file} must not contain wildcard postMessage(..., '*') calls`);
    }

    const appShell =
      fs.readFileSync(path.join(ROOT_DIR, 'js/app-shell.js'), 'utf8') +
      '\n' +
      fs.readFileSync(path.join(ROOT_DIR, 'js/ui/shell-profiles-snapshots.js'), 'utf8');
    assert.ok(appShell.includes('EventBus.isTrustedOrigin'), 'app-shell.js must guard incoming message origin');
    assert.ok(appShell.includes('const safeSnapId = escSnap(snap.id)'), 'app-shell.js must escape snapshot IDs');
    assert.ok(appShell.includes('const safeProfName = escProf(displayName)'), 'app-shell.js must escape profile names');
  });

  it('syncs THEME_CHANGE and LANG_CHANGE across frames in headless Chrome with 0 console errors', async (t) => {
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
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
      await new Promise((r) => setTimeout(r, 400));

      for (let attempt = 0; attempt < 30; attempt++) {
        try {
          const ready = await send('Runtime.evaluate', {
            expression:
              'location.href.includes("/index.html") && document.readyState === "complete" && Boolean(document.querySelector("iframe")?.contentDocument?.readyState === "complete") && Boolean(document.querySelector("iframe")?.contentWindow?.location?.pathname?.endsWith(".html"))',
            returnByValue: true,
          });
          if (ready.result?.value) break;
        } catch (_e) {
          // Transient error while document commits
        }
        await new Promise((r) => setTimeout(r, 120));
      }

      let syncRes;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          syncRes = await send('Runtime.evaluate', {
            expression: `(async () => {
              const darkBtn = document.querySelector('#btn-theme-dark, .theme-toggle button[data-theme-btn="dark"]');
              const enBtn = document.querySelector('.lang-toggle button[data-lang="en"]');
              if (darkBtn) darkBtn.click();
              if (enBtn) enBtn.click();
              await new Promise(r => setTimeout(r, 250));
              const frame = document.querySelector('iframe');
              return {
                origin: window.MoneyApp.EventBus.getTargetOrigin(),
                rejectEvil: window.MoneyApp.EventBus.isTrustedOrigin('https://evil.example') === false,
                frameTheme: frame?.contentDocument?.documentElement?.dataset?.theme,
                frameLang: frame?.contentDocument?.documentElement?.lang,
              };
            })()`,
            awaitPromise: true,
            returnByValue: true,
          });
          break;
        } catch (_e) {
          await new Promise((r) => setTimeout(r, 200));
        }
      }

      assert.deepEqual(errors, [], `Errors on index.html: ${errors.join('; ')}`);
      assert.equal(syncRes.result?.value?.origin, `http://127.0.0.1:${port}`);
      assert.equal(syncRes.result?.value?.rejectEvil, true);
      assert.equal(syncRes.result?.value?.frameTheme, 'dark');
      assert.equal(syncRes.result?.value?.frameLang, 'en');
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
