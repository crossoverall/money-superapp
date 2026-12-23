import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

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

function getAllJsFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllJsFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      files.push(fullPath);
    }
  }
  return files;
}

describe('Automated Security Smoke & Content Security Policy (CSP) Suite (Phase 93)', () => {
  describe('Content Security Policy (CSP) Meta Tag Integrity', () => {
    for (const page of CORE_HTML_PAGES) {
      it(`verifies ${page} declares a valid Content-Security-Policy meta tag`, () => {
        const filePath = path.join(ROOT_DIR, page);
        const html = fs.readFileSync(filePath, 'utf8');

        const cspMatch = html.match(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content="([^"]+)"/i);
        assert.ok(cspMatch, `${page} is missing Content-Security-Policy meta tag`);

        const policy = cspMatch[1];
        assert.ok(policy.includes("default-src 'self'"), `${page} CSP must include "default-src 'self'"`);
        assert.ok(policy.includes("object-src 'none'"), `${page} CSP must include "object-src 'none'"`);
        assert.ok(policy.includes("base-uri 'self'"), `${page} CSP must include "base-uri 'self'"`);

        if (page === 'index.html') {
          // index.html may allow optional Google Identity client for user-consented GDrive vault backup
          assert.ok(
            policy.includes('https://accounts.google.com'),
            'index.html CSP must allow Google accounts for optional drive backup',
          );
        } else {
          // All standalone sub-tools must strictly isolate network connections to self
          assert.ok(policy.includes("connect-src 'self'"), `${page} CSP must restrict connect-src strictly to 'self'`);
          assert.ok(
            policy.includes("frame-src 'none'"),
            `${page} CSP must restrict frame-src to 'none' to prevent clickjacking`,
          );
          assert.ok(
            !policy.includes('https://'),
            `${page} CSP must contain zero remote HTTPS sources for total offline isolation`,
          );
        }
      });
    }
  });

  describe('Prohibition of Dangerous Execution Primitives in Production Code', () => {
    const jsFiles = getAllJsFiles(path.join(ROOT_DIR, 'js'));

    it('proves zero occurrences of eval() across all production JS files', () => {
      for (const file of jsFiles) {
        const content = fs.readFileSync(file, 'utf8');
        const relativePath = path.relative(ROOT_DIR, file);
        assert.ok(
          !/\beval\s*\(/.test(content),
          `Security violation: ${relativePath} contains forbidden eval() execution`,
        );
      }
    });

    it('proves zero occurrences of document.write() across all production JS files', () => {
      for (const file of jsFiles) {
        const content = fs.readFileSync(file, 'utf8');
        const relativePath = path.relative(ROOT_DIR, file);
        assert.ok(
          !/document\.write\s*\(/.test(content),
          `Security violation: ${relativePath} contains forbidden document.write() execution`,
        );
      }
    });

    it('proves zero occurrences of new Function() across all production JS files', () => {
      for (const file of jsFiles) {
        const content = fs.readFileSync(file, 'utf8');
        const relativePath = path.relative(ROOT_DIR, file);
        assert.ok(
          !/new\s+Function\s*\(/.test(content),
          `Security violation: ${relativePath} contains forbidden dynamic new Function() constructor`,
        );
      }
    });
  });

  describe('Zero-Telemetry & Offline Isolation Invariants', () => {
    const jsFiles = getAllJsFiles(path.join(ROOT_DIR, 'js'));
    const BANNED_TRACKER_DOMAINS = [
      'google-analytics.com',
      'googletagmanager.com',
      'segment.io',
      'mixpanel.com',
      'sentry.io',
      'hotjar.com',
      'amplitude.com',
      'facebook.net',
      'doubleclick.net',
    ];

    it('proves zero telemetry or tracking domains exist across all JS files', () => {
      for (const file of jsFiles) {
        const content = fs.readFileSync(file, 'utf8');
        const relativePath = path.relative(ROOT_DIR, file);
        for (const domain of BANNED_TRACKER_DOMAINS) {
          assert.ok(
            !content.includes(domain),
            `Security violation: ${relativePath} references banned telemetry domain "${domain}"`,
          );
        }
      }
    });

    it('proves all standalone sub-pages reference zero external script tags', () => {
      for (const page of CORE_HTML_PAGES) {
        if (page === 'index.html') continue;
        const filePath = path.join(ROOT_DIR, page);
        const html = fs.readFileSync(filePath, 'utf8');
        const remoteScripts = html.match(/<script\b[^>]*?\bsrc=["'](https?:\/\/|\/\/)[^"']+["']/gi) || [];
        assert.deepEqual(
          remoteScripts,
          [],
          `Security violation: ${page} contains external script tag(s): ${JSON.stringify(remoteScripts)}`,
        );
      }
    });
  });

  describe('HTML Escaping & XSS Sanitization Contracts', () => {
    const sharedCode = fs.readFileSync(path.join(ROOT_DIR, 'js/shared.js'), 'utf8');
    const mockWindow = {
      addEventListener: () => {},
      removeEventListener: () => {},
      document: {
        documentElement: { lang: '', dataset: {} },
      },
      localStorage: {
        getItem: () => null,
        setItem: () => {},
      },
    };
    const fn = new Function(
      'window',
      'document',
      'localStorage',
      'globalThis',
      `${sharedCode}; return window.MoneyApp;`,
    );
    const MoneyApp = fn(mockWindow, mockWindow.document, mockWindow.localStorage, mockWindow);

    it('verifies escapeHtml neutralizes all standard XSS characters', () => {
      assert.equal(
        MoneyApp.escapeHtml('<script>alert("XSS")</script>'),
        '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;',
      );
      assert.equal(MoneyApp.escapeHtml("foo 'bar' & baz"), 'foo &#39;bar&#39; &amp; baz');
    });

    it('safely handles non-string, null, and empty inputs without throwing', () => {
      assert.equal(MoneyApp.escapeHtml(null), '');
      assert.equal(MoneyApp.escapeHtml(undefined), '');
      assert.equal(MoneyApp.escapeHtml(12345), '12345');
      assert.equal(MoneyApp.escapeHtml(0), '0');
    });

    it('verifies escapeAttr sanitizes all attribute injection characters', () => {
      assert.equal(MoneyApp.escapeAttr(null), '');
      assert.equal(MoneyApp.escapeAttr(undefined), '');
      assert.equal(
        MoneyApp.escapeAttr('test" onfocus="alert(1)" <script>'),
        'test&quot; onfocus=&quot;alert(1)&quot; &lt;script&gt;',
      );
    });

    it('verifies safeHTML tagged template literal auto-escapes string interpolations', () => {
      const dangerous = '<img src=x onerror=alert(1)>';
      const result = MoneyApp.safeHTML`<div class="card">${dangerous}</div>`;
      assert.equal(result, '<div class="card">&lt;img src=x onerror=alert(1)&gt;</div>');
    });

    it('verifies safeHTML preserves numbers, booleans, and static template markup', () => {
      const amount = 45000.5;
      const isActive = true;
      const count = 0;
      const result = MoneyApp.safeHTML`<span data-active="${isActive}">Total: ${amount} (items: ${count})</span>`;
      assert.equal(result, '<span data-active="true">Total: 45000.5 (items: 0)</span>');
    });

    it('verifies safeHTML allows explicit trusted markup via rawHTML', () => {
      const dangerous = '<script>bad()</script>';
      const trustedIcon = MoneyApp.rawHTML('<svg class="icon"><path d="M0 0"/></svg>');
      const result = MoneyApp.safeHTML`<button>${trustedIcon} ${dangerous}</button>`;
      assert.equal(
        result,
        '<button><svg class="icon"><path d="M0 0"/></svg> &lt;script&gt;bad()&lt;/script&gt;</button>',
      );
    });

    it('verifies safeHTML maps arrays of items with appropriate escaping', () => {
      const items = ['<b>apple</b>', 123, null, MoneyApp.rawHTML('<i>banana</i>')];
      const result = MoneyApp.safeHTML`<ul>${items}</ul>`;
      assert.equal(result, '<ul>&lt;b&gt;apple&lt;/b&gt;123<i>banana</i></ul>');
    });
  });

  describe('Track 1 (v2.10.0) — Strict CSP (No unsafe-inline Scripts) & Origin-Locked EventBus', () => {
    for (const page of CORE_HTML_PAGES) {
      it(`enforces strict script-src without unsafe-inline and zero inline scripts/handlers in ${page}`, () => {
        const html = fs.readFileSync(path.join(ROOT_DIR, page), 'utf8');
        const cspMatch = html.match(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content="([^"]+)"/i);
        assert.ok(cspMatch, `${page} must declare CSP`);
        const scriptSrc = (cspMatch[1].match(/script-src[^;]+/i) || [''])[0];
        assert.ok(
          !scriptSrc.includes("'unsafe-inline'"),
          `${page} script-src must NOT contain 'unsafe-inline' (got: ${scriptSrc})`,
        );

        const inlineScripts = html.match(/<script(?![^>]*\bsrc=)[^>]*>/gi) || [];
        assert.deepEqual(inlineScripts, [], `${page} must have zero inline <script> blocks`);

        const inlineHandlers = html.match(/\bon(?:click|change|input|keydown|keyup|submit|focus|blur)="/gi) || [];
        assert.deepEqual(inlineHandlers, [], `${page} must have zero inline on* HTML attributes`);
      });
    }

    it('proves zero wildcard postMessage(..., "*") calls and zero inline on* HTML attributes across production JS', () => {
      const jsFiles = getAllJsFiles(path.join(ROOT_DIR, 'js'));
      for (const file of jsFiles) {
        const content = fs.readFileSync(file, 'utf8');
        const rel = path.relative(ROOT_DIR, file);
        const wildcards = content.match(/postMessage\([^)]*['"]\*['"]/g) || [];
        assert.deepEqual(wildcards, [], `${rel} must not use wildcard postMessage(..., '*')`);
        const inlineAttrs = content.match(/\bon(?:click|change|input|keydown|submit)="/gi) || [];
        assert.deepEqual(inlineAttrs, [], `${rel} must not emit inline on* HTML attributes`);
      }
    });

    it('verifies declarative event dispatcher blocks prototype/eval paths and invokes safe handlers', () => {
      const sharedCode = fs.readFileSync(path.join(ROOT_DIR, 'js/shared.js'), 'utf8');
      const calls = [];
      const mockWindow = {
        addEventListener: () => {},
        removeEventListener: () => {},
        document: { documentElement: { lang: '', dataset: {} } },
        localStorage: { getItem: () => null, setItem: () => {} },
        testAction: (a, b, c) => calls.push([a, b, c]),
      };
      const fn = new Function(
        'window',
        'document',
        'localStorage',
        'globalThis',
        `${sharedCode}; return window.MoneyApp;`,
      );
      const MoneyApp = fn(mockWindow, mockWindow.document, mockWindow.localStorage, mockWindow);
      const fakeEl = { value: '42', checked: true };
      MoneyApp.invokeDeclarativeExpr("testAction('hello', 123, this.checked)", fakeEl, {});
      assert.deepEqual(calls, [['hello', 123, true]]);

      // Dangerous paths must be silently ignored
      assert.doesNotThrow(() => {
        MoneyApp.invokeDeclarativeExpr("eval('1+1')", fakeEl, {});
        MoneyApp.invokeDeclarativeExpr('constructor.constructor("return 1")()', fakeEl, {});
      });
    });
  });
});
