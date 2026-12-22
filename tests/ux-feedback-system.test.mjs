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

describe('UX/UI Wave 2 — Non-Blocking Feedback System (Toast, Confirm, Prompt)', () => {
  it('defines theme-aware toast and accessible dialog classes in css/theme.css', () => {
    const themeCss = readFile('css/theme.css');
    for (const cls of [
      '.ms-toast-container',
      '.ms-toast',
      '.ms-toast-success',
      '.ms-toast-warn',
      '.ms-toast-error',
      '.ms-toast-info',
      '.ms-toast-action',
      '.ms-dialog-backdrop',
      '.ms-dialog-box',
      '.ms-dialog-input',
      '.ms-dialog-btn-danger',
    ]) {
      assert.ok(themeCss.includes(cls), `css/theme.css must define ${cls}`);
    }
  });

  it('exports MoneyApp.toast, MoneyApp.confirm, and MoneyApp.prompt with safe non-DOM fallbacks', async () => {
    const sharedJs = readFile('js/shared.js');
    const sandbox = { console, setTimeout, clearTimeout, addEventListener: () => {}, removeEventListener: () => {} };
    sandbox.window = sandbox;
    sandbox.global = sandbox;
    new Script(sharedJs).runInContext(createContext(sandbox));

    assert.equal(typeof sandbox.MoneyApp.toast, 'function');
    assert.equal(typeof sandbox.MoneyApp.confirm, 'function');
    assert.equal(typeof sandbox.MoneyApp.prompt, 'function');

    const toastRes = sandbox.MoneyApp.toast('✓ Saved', { type: 'success' });
    assert.equal(typeof toastRes.dismiss, 'function');
    assert.equal(toastRes.type, 'success');

    assert.equal(await sandbox.MoneyApp.confirm('Delete?'), false);
    assert.equal(await sandbox.MoneyApp.prompt('Enter PIN'), null);
  });

  it('removes all blocking native alert(), confirm(), and prompt() calls from js/*.js', () => {
    const jsDir = path.join(ROOT_DIR, 'js');
    const files = fs.readdirSync(jsDir).filter((f) => f.endsWith('.js'));
    const nativeCallRe = /(?<![.\w$])(alert|confirm|prompt)\s*\(/g;
    const windowCallRe = /\bwindow\.(alert|confirm|prompt)\s*\(/g;
    const violations = [];

    for (const file of files) {
      const src = fs.readFileSync(path.join(jsDir, file), 'utf8');
      const lines = src.split('\n');
      lines.forEach((line, idx) => {
        const trimmed = line.trim();
        if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;
        for (const match of line.matchAll(nativeCallRe)) {
          violations.push(`${file}:${idx + 1}: ${match[0].trim()}`);
        }
        for (const match of line.matchAll(windowCallRe)) {
          violations.push(`${file}:${idx + 1}: ${match[0].trim()}`);
        }
      });
    }

    assert.deepEqual(violations, [], `Found leftover native OS dialogs:\n${violations.join('\n')}`);
  });

  it('verifies toast Undo action, confirm accept/cancel/Escape, and password prompt in headless Chrome', async (t) => {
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
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
      await new Promise((r) => setTimeout(r, 700));

      const result = await evalJs(`(async () => {
        document.documentElement.dataset.theme = 'light';
        document.documentElement.lang = 'en';

        // 1. Toast with Undo action
        let undone = false;
        MoneyApp.toast('Deleted item', { type: 'info', duration: 0, actionLabel: 'Undo', onAction: () => { undone = true; } });
        const toastEl = document.querySelector('#msToastContainer .ms-toast');
        const lightToastBg = getComputedStyle(toastEl).backgroundColor;
        document.querySelector('#msToastContainer .ms-toast-action').click();

        // 2. Dark mode toast contrast
        document.documentElement.dataset.theme = 'dark';
        const darkT = MoneyApp.toast('Saved', { type: 'success', duration: 0 });
        const darkToastBg = getComputedStyle(darkT.el).backgroundColor;
        darkT.dismiss();

        // 3. Confirm accept, cancel, Escape
        const pAccept = MoneyApp.confirm({ message: 'Proceed?', tone: 'danger' });
        const lightDialogCheck = getComputedStyle(document.querySelector('#msConfirmDialog .ms-dialog-box')).backgroundColor;
        document.getElementById('msConfirmAccept').click();
        const acceptVal = await pAccept;

        const pCancel = MoneyApp.confirm('Cancel me?');
        document.getElementById('msConfirmCancel').click();
        const cancelVal = await pCancel;

        const pEsc = MoneyApp.confirm('Escape me?');
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        const escVal = await pEsc;

        // 4. Prompt with password masking
        const pPwd = MoneyApp.prompt({ message: 'Enter secret', inputType: 'password' });
        const inp = document.getElementById('msPromptInput');
        const inputType = inp.type;
        inp.value = 's3cr3t!';
        document.getElementById('msPromptAccept').click();
        const pwdVal = await pPwd;

        const pPwdCancel = MoneyApp.prompt({ message: 'Cancel prompt' });
        document.getElementById('msPromptCancel').click();
        const pwdCancelVal = await pPwdCancel;

        return { undone, lightToastBg, darkToastBg, lightDialogCheck, acceptVal, cancelVal, escVal, inputType, pwdVal, pwdCancelVal };
      })()`);

      assert.equal(result.undone, true);
      assert.equal(result.lightToastBg, 'rgb(255, 255, 255)');
      assert.equal(result.darkToastBg, 'rgb(19, 30, 25)');
      assert.equal(result.lightDialogCheck, 'rgb(19, 30, 25)');
      assert.equal(result.acceptVal, true);
      assert.equal(result.cancelVal, false);
      assert.equal(result.escVal, false);
      assert.equal(result.inputType, 'password');
      assert.equal(result.pwdVal, 's3cr3t!');
      assert.equal(result.pwdCancelVal, null);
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
