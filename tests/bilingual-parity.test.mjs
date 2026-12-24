import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';

const ROOT_DIR = process.cwd();

const CORE_HTML_PAGES = [
  'index.html',
  'dashboard.html',
  'rebalance.html',
  'months-slips.html',
  'tax-calculator-base.html',
  'tax-calculator.html',
  'remaining-money.html',
  'debt-calculator.html',
];

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
};

// Thai Unicode block: U+0E01 - U+0E59
const THAI_UNICODE_REGEX = /[\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59]/;

describe('Bilingual Parity & Localization Regression Suite', () => {
  describe('Static Translation Symmetry & DOM Target Invariants', () => {
    const LOCALIZED_MODULES = [
      'js/app-shell.js',
      'js/dashboard.js',
      'js/debt-calculator.js',
      'js/remaining-money.js',
      'js/rebalance.js',
      'js/tax-calculator.js',
      'js/tax-calculator-base.js',
      'js/months-slips.js',
    ];

    for (const file of LOCALIZED_MODULES) {
      it(`proves 100% key symmetry between Thai and English in ${file}`, () => {
        const filePath = path.join(ROOT_DIR, file);
        const content = fs.readFileSync(filePath, 'utf8');

        const match = content.match(/const\s+translations\s*=\s*(\{[\s\S]*?\n\};)/);
        assert.ok(match, `${file} must define a translations object`);

        const fn = new Function(`return ${match[1]}`);
        const t = fn();

        assert.ok(t.th, `${file} translations must contain "th" object`);
        assert.ok(t.en, `${file} translations must contain "en" object`);

        const thKeys = Object.keys(t.th);
        const enKeys = Object.keys(t.en);

        const missingInEn = thKeys.filter((k) => !enKeys.includes(k));
        const missingInTh = enKeys.filter((k) => !thKeys.includes(k));

        assert.deepEqual(
          missingInEn,
          [],
          `In ${file}, keys defined in 'th' but missing in 'en': ${missingInEn.join(', ')}`,
        );
        assert.deepEqual(
          missingInTh,
          [],
          `In ${file}, keys defined in 'en' but missing in 'th': ${missingInTh.join(', ')}`,
        );
      });
    }
  });

  describe('Headless Chrome Live DOM Parity Invariant (EN Mode)', () => {
    let server = null;
    let serverPort = 0;
    let chromeProcess = null;
    let cdpWs = null;
    let msgId = 1;
    let isChromeAvailable = false;

    // Helper to send CDP command
    const sendCdp = (method, params = {}) => {
      return new Promise((resolve, reject) => {
        if (!cdpWs) return reject(new Error('CDP WebSocket not connected'));
        const curId = msgId++;
        const onMsg = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.id === curId) {
              cdpWs.removeEventListener('message', onMsg);
              if (data.error) reject(new Error(JSON.stringify(data.error)));
              else resolve(data.result);
            }
          } catch (e) {
            reject(e);
          }
        };
        cdpWs.addEventListener('message', onMsg);
        cdpWs.send(JSON.stringify({ id: curId, method, params }));
      });
    };

    before(async () => {
      // 1. Verify chrome binary
      try {
        const checkProc = spawn('which', ['google-chrome']);
        await new Promise((res, rej) => {
          checkProc.on('exit', (code) => (code === 0 ? res() : rej(new Error('not found'))));
        });
        isChromeAvailable = true;
      } catch (_e) {
        isChromeAvailable = false;
        return;
      }

      // 2. Start local static server
      await new Promise((resolve) => {
        server = http.createServer((req, res) => {
          const reqPath = req.url.split('?')[0].replace(/^\//, '') || 'index.html';
          const filePath = path.join(ROOT_DIR, reqPath);
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath);
            res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
            fs.createReadStream(filePath).pipe(res);
          } else {
            res.writeHead(404);
            res.end('Not found');
          }
        });
        server.listen(0, '127.0.0.1', () => {
          serverPort = server.address().port;
          resolve();
        });
      });

      // 3. Launch headless Chrome on an ephemeral remote debugging port (zero collision risk)
      const userDataDir = path.join('/tmp', `chrome-parity-${Date.now()}-${Math.floor(Math.random() * 10000)}`);
      chromeProcess = spawn(
        'google-chrome',
        [
          '--headless=new',
          '--no-sandbox',
          '--disable-gpu',
          '--disable-dev-shm-usage',
          '--remote-debugging-port=0',
          `--user-data-dir=${userDataDir}`,
          'about:blank',
        ],
        { stdio: ['ignore', 'pipe', 'pipe'] },
      );

      // 4. Wait for Chrome CDP WebSocket URL from stderr/stdout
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
        chromeProcess.stderr.on('data', onData);
        chromeProcess.stdout.on('data', onData);
      });

      const dbgPort = new URL(wsUrl).port;
      const targets = await (await fetch(`http://127.0.0.1:${dbgPort}/json/list`)).json();
      const pageTarget = targets.find((t) => t.type === 'page' && !t.url.startsWith('chrome-extension:')) || targets[0];
      assert.ok(pageTarget?.webSocketDebuggerUrl, 'Headless Chrome failed to return CDP WebSocket URL');
      cdpWs = new WebSocket(pageTarget.webSocketDebuggerUrl);
      await new Promise((resolve, reject) => {
        cdpWs.addEventListener('open', resolve);
        cdpWs.addEventListener('error', reject);
      });

      // Pre-seed localStorage moneySuperapp.lang = 'en' on lightweight same-origin resource
      await sendCdp('Page.navigate', { url: `http://127.0.0.1:${serverPort}/manifest.json` });
      for (let attempt = 0; attempt < 40; attempt++) {
        try {
          const ok = await sendCdp('Runtime.evaluate', {
            returnByValue: true,
            expression: `(() => {
              if (!location.href.startsWith('http://127.0.0.1:${serverPort}')) return false;
              localStorage.setItem('moneySuperapp.lang', 'en');
              return localStorage.getItem('moneySuperapp.lang') === 'en';
            })()`,
          });
          if (ok?.result?.value === true) break;
        } catch (_e) {}
        await new Promise((r) => setTimeout(r, 100));
      }
    });

    after(async () => {
      if (cdpWs) {
        try {
          cdpWs.close();
        } catch (_e) {}
      }
      if (chromeProcess) {
        try {
          chromeProcess.kill('SIGKILL');
        } catch (_e) {}
      }
      if (server) {
        await new Promise((resolve) => server.close(resolve));
      }
    });

    for (const page of CORE_HTML_PAGES) {
      it(`verifies ${page} renders 0 untranslated Thai elements in English mode`, async (t) => {
        if (!isChromeAvailable) {
          t.skip('google-chrome is not available on this platform');
          return;
        }

        // Navigate to the target page with unique nonce to force a fresh full document load
        const nonce = String(Date.now());
        await sendCdp('Page.navigate', { url: `http://127.0.0.1:${serverPort}/${page}?parity=${nonce}` });
        await new Promise((r) => setTimeout(r, 350));

        // Poll until the navigated document (with nonce) finishes hydrating EN mode
        const needsActiveCheck = page === 'index.html';
        for (let attempt = 0; attempt < 50; attempt++) {
          try {
            const ready = await sendCdp('Runtime.evaluate', {
              returnByValue: true,
              expression: `(() => {
                if (!location.search.includes('${nonce}')) return false;
                if (localStorage.getItem('moneySuperapp.lang') !== 'en') {
                  localStorage.setItem('moneySuperapp.lang', 'en');
                  location.reload();
                  return false;
                }
                if (document.readyState !== 'complete') return false;
                if (document.documentElement.lang !== 'en') return false;
                ${needsActiveCheck ? 'if (!document.querySelector(\'.lang-toggle button[data-lang="en"].active\')) return false;' : ''}
                return true;
              })()`,
            });
            if (ready?.result?.value === true) break;
          } catch (_e) {
            // Transient error while the navigated page commits its context
          }
          await new Promise((r) => setTimeout(r, 100));
        }
        await new Promise((r) => setTimeout(r, 200));

        // Expand all foldable cards if universal toolbar exists
        await sendCdp('Runtime.evaluate', {
          expression: `
            const exp = document.querySelector('[data-action="expand-all"]');
            if (exp) exp.click();
          `,
        });
        await new Promise((r) => setTimeout(r, 300));

        // Audit live DOM for any untranslated Thai text nodes or attributes
        const evalResult = await sendCdp('Runtime.evaluate', {
          returnByValue: true,
          expression: `
            (() => {
              const thaiRegex = /[\\u0E01-\\u0E3A\\u0E40-\\u0E4E\\u0E50-\\u0E59]/;
              const htmlLeakRegex = /<\\/?(span|div|strong|b|i|em|br|p|button|a|ul|li|table|tr|td|h[1-6])\\b/i;
              const found = [];

              // 1. Text nodes in visible body (check untranslated Thai AND leaked literal HTML tags)
              const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
              let node;
              while ((node = walker.nextNode())) {
                const text = (node.nodeValue || '').trim();
                if (!text) continue;
                const el = node.parentElement;
                if (!el || el.closest('script, style, noscript, template, textarea, code, pre')) continue;
                if (thaiRegex.test(text)) {
                  found.push({
                    type: 'text',
                    id: el.id || '',
                    tag: el.tagName,
                    snippet: text.slice(0, 60),
                  });
                }
                if (htmlLeakRegex.test(text)) {
                  found.push({
                    type: 'html-leak',
                    id: el.id || '',
                    tag: el.tagName,
                    snippet: text.slice(0, 80),
                  });
                }
              }

              // 2. Form input placeholders
              document.querySelectorAll('input, select, textarea').forEach((el) => {
                if (el.placeholder && thaiRegex.test(el.placeholder)) {
                  found.push({
                    type: 'placeholder',
                    id: el.id || '',
                    tag: el.tagName,
                    snippet: el.placeholder.slice(0, 60),
                  });
                }
              });

              return found;
            })()
          `,
        });

        const violations = evalResult?.result?.value || [];
        assert.deepEqual(
          violations,
          [],
          `Found ${violations.length} untranslated Thai / leaked HTML elements in ${page} (EN mode): ` +
            JSON.stringify(violations, null, 2),
        );

        // Also audit Thai mode for zero leaked literal HTML tags in visible DOM text
        await sendCdp('Runtime.evaluate', { expression: `localStorage.setItem('moneySuperapp.lang', 'th');` });
        await sendCdp('Page.navigate', { url: `http://127.0.0.1:${serverPort}/${page}` });
        await new Promise((r) => setTimeout(r, 450));
        const thLeakResult = await sendCdp('Runtime.evaluate', {
          returnByValue: true,
          expression: `
            (() => {
              const htmlLeakRegex = /<\\/?(span|div|strong|b|i|em|br|p|button|a|ul|li|table|tr|td|h[1-6])\\b/i;
              const leaks = [];
              const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
              let node;
              while ((node = walker.nextNode())) {
                const text = (node.nodeValue || '').trim();
                if (!text) continue;
                const el = node.parentElement;
                if (!el || el.closest('script, style, noscript, template, textarea, code, pre')) continue;
                if (htmlLeakRegex.test(text)) {
                  leaks.push({ id: el.id || '', tag: el.tagName, snippet: text.slice(0, 80) });
                }
              }
              return leaks;
            })()
          `,
        });
        const thLeaks = thLeakResult?.result?.value || [];
        await sendCdp('Runtime.evaluate', {
          expression: `localStorage.clear(); localStorage.setItem('moneySuperapp.lang', 'en');`,
        });
        assert.deepEqual(
          thLeaks,
          [],
          `Found ${thLeaks.length} leaked HTML tags in ${page} (TH mode): ${JSON.stringify(thLeaks, null, 2)}`,
        );
      });
    }
  });
});
