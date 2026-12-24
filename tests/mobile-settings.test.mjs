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

describe('Mobile Settings Modal & Touch Interaction Suite', () => {
  it('opens, navigates tabs, runs controls, and closes Settings reliably via real mobile touch across 320px-390px viewports', async (t) => {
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
      '.png': 'image/png',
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

      const tap = async (x, y) => {
        await send('Input.dispatchTouchEvent', {
          type: 'touchStart',
          touchPoints: [{ x, y, radiusX: 6, radiusY: 6, force: 1, id: 1 }],
        });
        await new Promise((r) => setTimeout(r, 35));
        await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await new Promise((r) => setTimeout(r, 120));
      };

      await send('Runtime.enable');
      await send('Page.enable');
      await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

      for (const [w, h] of [
        [320, 568],
        [360, 740],
        [375, 667],
        [390, 844],
      ]) {
        errors.length = 0;
        await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: true });
        await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
        for (let i = 0; i < 30; i++) {
          try {
            const ready = await send('Runtime.evaluate', {
              expression: 'document.readyState === "complete" && typeof window.openSettingsModal === "function"',
              returnByValue: true,
            });
            if (ready.result?.value) break;
          } catch (_e) {}
          await new Promise((r) => setTimeout(r, 100));
        }

        // Dismiss onboarding & simulate PWA install button visible on real mobile Chrome
        await send('Runtime.evaluate', {
          expression: `(() => {
            localStorage.setItem('moneySuperapp.hasSeenOnboarding', 'true');
            if (typeof closeOnboardingModal === 'function') closeOnboardingModal();
            const pwaBtn = document.getElementById('btn-pwa-install');
            if (pwaBtn) pwaBtn.style.display = 'inline-flex';
          })()`,
        });

        // 1. Verify Text-node click target (mobile Safari) opens Settings
        const textNodeOpened = (
          await send('Runtime.evaluate', {
            returnByValue: true,
            expression: `(() => {
              const span = document.querySelector('#btn-settings-modal .settings-icon');
              span.firstChild.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
              const opened = getComputedStyle(document.getElementById('settingsModal')).display === 'flex';
              window.closeSettingsModal();
              return opened;
            })()`,
          })
        ).result?.value;
        assert.equal(textNodeOpened, true, `[${w}x${h}] Text-node tap on ⚙️ must open Settings modal`);

        // 2. Real touch tap on #btn-settings-modal
        const btnBox = (
          await send('Runtime.evaluate', {
            returnByValue: true,
            expression: `(() => {
              const b = document.getElementById('btn-settings-modal');
              const r = b.getBoundingClientRect();
              return { cx: Math.round(r.left + r.width / 2), cy: Math.round(r.top + r.height / 2), right: Math.round(r.right) };
            })()`,
          })
        ).result?.value;
        assert.ok(btnBox.right <= w, `[${w}x${h}] Settings button must not clip past right edge`);
        await tap(btnBox.cx, btnBox.cy);

        const openState = (
          await send('Runtime.evaluate', {
            returnByValue: true,
            expression: `(() => {
              const modal = document.getElementById('settingsModal');
              const dialog = modal.querySelector('.ms-modal-dialog');
              const closeBtn = modal.querySelector('.ms-modal-close');
              const cr = closeBtn.getBoundingClientRect();
              const syncTab = modal.querySelector('[data-settings-tab="sync"]');
              const sr = syncTab.getBoundingClientRect();
              return {
                isOpen: getComputedStyle(modal).display === 'flex',
                overflowX: dialog.scrollWidth > dialog.clientWidth + 2,
                closePos: { cx: Math.round(cr.left + cr.width / 2), cy: Math.round(cr.top + cr.height / 2) },
                syncPos: { cx: Math.round(sr.left + sr.width / 2), cy: Math.round(sr.top + sr.height / 2) },
              };
            })()`,
          })
        ).result?.value;
        assert.equal(openState.isOpen, true, `[${w}x${h}] Real touch tap on Settings button must open #settingsModal`);
        assert.equal(
          openState.overflowX,
          false,
          `[${w}x${h}] Settings modal dialog must have zero horizontal overflow`,
        );

        // 3. Real touch tap on Sync tab + Rolling Snapshot creation + Storage check
        await tap(openState.syncPos.cx, openState.syncPos.cy);
        const insideChecks = (
          await send('Runtime.evaluate', {
            returnByValue: true,
            expression: `(() => {
              const syncActive = document.querySelector('#settingsModal [data-settings-tab="sync"]').classList.contains('active');
              window.selectSettingsTab('system');
              document.getElementById('btn-diagnose-storage').click();
              const beforeSnaps = document.querySelectorAll('#rolling-snapshots-list > div[style*="justify-content"]').length;
              document.getElementById('btn-create-snapshot').click();
              const afterSnaps = document.querySelectorAll('#rolling-snapshots-list > div[style*="justify-content"]').length;
              window.selectSettingsTab('profiles');
              document.getElementById('btn-show-add-profile').click();
              const profileFormVisible = document.getElementById('newProfileFormContainer').style.display !== 'none';
              return { syncActive, beforeSnaps, afterSnaps, profileFormVisible };
            })()`,
          })
        ).result?.value;
        assert.equal(insideChecks.syncActive, true, `[${w}x${h}] Tapping Sync tab must activate Sync category`);
        assert.ok(
          insideChecks.afterSnaps > insideChecks.beforeSnaps,
          `[${w}x${h}] Creating rolling snapshot inside Settings must add a snapshot item`,
        );
        assert.equal(
          insideChecks.profileFormVisible,
          true,
          `[${w}x${h}] Tapping Add Profile inside Settings must reveal profile creation form`,
        );

        // 4. Real touch tap on Close button closes modal
        await tap(openState.closePos.cx, openState.closePos.cy);
        const closedByBtn = (
          await send('Runtime.evaluate', {
            returnByValue: true,
            expression: 'getComputedStyle(document.getElementById("settingsModal")).display === "none"',
          })
        ).result?.value;
        assert.equal(closedByBtn, true, `[${w}x${h}] Real touch tap on close button must close Settings`);

        // 5. Resilience: even if a sub-panel refresh throws, openSettingsModal still opens the modal
        const resilientOpen = (
          await send('Runtime.evaluate', {
            returnByValue: true,
            expression: `(() => {
              const orig = window.updateGoogleUI;
              window.updateGoogleUI = () => { throw new Error('Simulated offline failure'); };
              window.openSettingsModal();
              const opened = getComputedStyle(document.getElementById('settingsModal')).display === 'flex';
              window.updateGoogleUI = orig;
              window.closeSettingsModal();
              return opened;
            })()`,
          })
        ).result?.value;
        assert.equal(resilientOpen, true, `[${w}x${h}] openSettingsModal must still open even if sub-panel throws`);
        assert.deepEqual(errors, [], `[${w}x${h}] Unexpected runtime/console errors: ${errors.join('; ')}`);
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
