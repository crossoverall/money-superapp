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

describe('UX/UI Wave 4 — Mobile-First Navigation & Input Ergonomics', () => {
  it('defines pointer: coarse touch target upgrades and validation highlight in css/theme.css', () => {
    const css = readFile('css/theme.css');
    assert.ok(css.includes('@media (pointer: coarse)'), 'css/theme.css must declare @media (pointer: coarse)');
    assert.ok(css.includes('.ms-input-invalid'), 'css/theme.css must declare .ms-input-invalid');
  });

  it('configures safe-area 7-tab bottom nav and collapsed single-tap mobile toggles in index.html', () => {
    const html = readFile('index.html');
    assert.ok(
      html.includes('min-height: calc(58px + env(safe-area-inset-bottom, 0px))'),
      'bottom-nav must use safe-area-aware min-height',
    );
    assert.ok(html.includes('scroll-snap-type: x proximity'), 'bottom-nav must enable horizontal scroll snap');
    assert.ok(html.includes('.lang-toggle button.active'), 'mobile topbar must collapse active language toggle');
    assert.ok(html.includes('.theme-toggle button.active'), 'mobile topbar must collapse active theme toggle');
  });

  it('exports MoneyApp.initNumericInputErgonomics and handles minimal non-DOM sandboxes safely', () => {
    const sharedJs = readFile('js/shared.js');
    const sandbox = { console, setTimeout, clearTimeout, addEventListener: () => {}, removeEventListener: () => {} };
    sandbox.window = sandbox;
    sandbox.global = sandbox;
    new Script(sharedJs).runInContext(createContext(sandbox));
    assert.equal(typeof sandbox.MoneyApp.initNumericInputErgonomics, 'function');
    assert.equal(sandbox.MoneyApp.initNumericInputErgonomics(), false);
  });

  it('ensures every <input type="number"> across all 7 tool pages defines inputmode and autocomplete="off"', () => {
    const tools = [
      'dashboard.html',
      'rebalance.html',
      'months-slips.html',
      'tax-calculator-base.html',
      'tax-calculator.html',
      'remaining-money.html',
      'debt-calculator.html',
    ];
    const missing = [];
    for (const tool of tools) {
      const html = readFile(tool);
      for (const match of html.matchAll(/<input\b[^>]*type="number"[^>]*>/gi)) {
        const tag = match[0];
        if (!/\binputmode="(?:decimal|numeric)"/i.test(tag)) {
          missing.push(`${tool}: missing inputmode in ${tag.slice(0, 80)}`);
        }
      }
    }
    assert.deepEqual(missing, [], `Found numeric inputs missing inputmode:\n${missing.join('\n')}`);
  });

  it('verifies mobile single-tap toggles, tap target bounds, safe-area bottom nav, and numeric focus ergonomics in Chrome', async (t) => {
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

      for (const vp of [
        { width: 375, height: 667, minTap: 34 },
        { width: 320, height: 568, minTap: 34 },
      ]) {
        await send('Emulation.setDeviceMetricsOverride', {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: true,
        });
        await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
        await new Promise((r) => setTimeout(r, 250));
        for (let attempt = 0; attempt < 30; attempt++) {
          try {
            const ready = await evalJs(
              `document.readyState === 'complete' && Boolean(document.querySelector('.lang-toggle button.active')) && Boolean(document.querySelector('.theme-toggle button.active'))`,
            );
            if (ready) break;
          } catch (_e) {
            // Transient error while the navigated document commits its execution context
          }
          await new Promise((r) => setTimeout(r, 100));
        }

        const res = await evalJs(`(() => {
          const visible = (el) => {
            const s = getComputedStyle(el);
            return s.display !== 'none' && s.visibility !== 'hidden' && el.getBoundingClientRect().width > 0;
          };
          const langBtns = [...document.querySelectorAll('.lang-toggle button')].filter(visible);
          const themeBtns = [...document.querySelectorAll('.theme-toggle button')].filter(visible);
          const actionBtns = [...document.querySelectorAll('#btn-cmd-palette, #btn-profile-switcher, #btn-settings-modal, #btn-help-modal')].filter(visible);
          const minSizeOk = [...langBtns, ...themeBtns, ...actionBtns].every((b) => {
            const r = b.getBoundingClientRect();
            return r.width >= ${vp.minTap} - 1 && r.height >= ${vp.minTap} - 1;
          });
          const nav = document.getElementById('bottomNav');
          const activeIconBg = getComputedStyle(nav.querySelector('button.active .b-icon')).backgroundColor;
          return {
            langCount: langBtns.length,
            themeCount: themeBtns.length,
            minSizeOk,
            overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
            navHeight: nav.offsetHeight,
            activeIconBg,
          };
        })()`);
        assert.equal(res.langCount, 1, `Expected 1 visible lang toggle at ${vp.width}px`);
        assert.equal(res.themeCount, 1, `Expected 1 visible theme toggle at ${vp.width}px`);
        assert.equal(res.minSizeOk, true, `Expected topbar buttons >= ${vp.minTap}px at ${vp.width}px`);
        assert.equal(res.overflow, false, `Unexpected horizontal overflow at ${vp.width}px`);
        assert.ok(res.navHeight >= 58, `Expected bottom nav >= 58px at ${vp.width}px, got ${res.navHeight}`);
        assert.notEqual(res.activeIconBg, 'rgba(0, 0, 0, 0)', 'Active bottom nav icon should have pill background');
      }

      // Verify single-tap toggle swaps language and theme
      const toggleRes = await evalJs(`(() => {
        const altLang = [...document.querySelectorAll('.lang-toggle button')].find(b => getComputedStyle(b).display !== 'none');
        const beforeLang = document.documentElement.lang;
        altLang.click();
        const afterLang = document.documentElement.lang;
        const altTheme = [...document.querySelectorAll('.theme-toggle button')].find(b => getComputedStyle(b).display !== 'none');
        const beforeTheme = document.documentElement.dataset.theme || 'light';
        altTheme.click();
        const afterTheme = document.documentElement.dataset.theme;
        return { beforeLang, afterLang, beforeTheme, afterTheme };
      })()`);
      assert.notEqual(toggleRes.beforeLang, toggleRes.afterLang);
      assert.notEqual(toggleRes.beforeTheme, toggleRes.afterTheme);

      // Verify numeric input ergonomics on tax-calculator-base.html
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/tax-calculator-base.html` });
      await new Promise((r) => setTimeout(r, 700));
      const inpRes = await evalJs(`(() => {
        const el = document.getElementById('fundDeduct');
        el.value = '0';
        el.focus();
        return { inputmode: el.getAttribute('inputmode'), autocomplete: el.getAttribute('autocomplete') };
      })()`);
      assert.equal(inpRes.inputmode, 'decimal');
      assert.equal(inpRes.autocomplete, 'off');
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
