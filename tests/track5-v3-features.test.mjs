import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { describe, it } from 'node:test';
import '../js/engines/thai-pit.js';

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

describe('Track 5 (v3.0.0) — Thai Finance 2026 Parity, PND.1 Bridge & Raster PWA Icons', () => {
  it('evaluates ThaiESGX (new investment 30%/300k + LTF conversion 300k Yr1 / 500k 5yr cap)', () => {
    const fn = globalThis.MoneyApp.evaluateThaiEsgExtraDeduction;
    assert.equal(typeof fn, 'function');

    // High income (2M): 30% = 600k -> capped at 300k new + 300k Yr1 LTF + 200k deferred
    const res = fn({ newInvest: 350000, ltfConversion: 600000, totalIncome: 2000000 });
    assert.equal(res.newInvestCap, 300000);
    assert.equal(res.newInvestEffective, 300000);
    assert.equal(res.isNewInvestExceeded, true);
    assert.equal(res.ltfYear1Effective, 300000);
    assert.equal(res.ltfDeferredTotal, 200000);
    assert.equal(res.isLtfCapExceeded, true);
    assert.equal(res.totalYear1Deduction, 600000);
    assert.equal(res.holdingYears, 5);

    // Lower income (600k): 30% = 180k cap
    const low = fn({ newInvest: 200000, ltfConversion: 250000, totalIncome: 600000 });
    assert.equal(low.newInvestCap, 180000);
    assert.equal(low.newInvestEffective, 180000);
    assert.equal(low.ltfYear1Effective, 250000);
    assert.equal(low.ltfDeferredTotal, 0);
    assert.equal(low.totalYear1Deduction, 430000);
  });

  it('evaluates Easy E-Receipt 2.0 (2025/2026 30k general + 20k OTOP split) while preserving legacy behavior', () => {
    const fn = globalThis.MoneyApp.evaluateEasyEReceiptDeduction;
    // Legacy (no taxYear): 45k VAT + 0 non-VAT -> 45k effective
    const legacy = fn({ vatAmount: 45000, nonVatAmount: 0 });
    assert.equal(legacy.totalEffective, 45000);
    assert.equal(legacy.isCapped, false);

    // 2025/2026 split rule: 45k VAT capped at 30k + 15k OTOP = 45k effective (15k excess VAT)
    const split2026 = fn({ vatAmount: 45000, nonVatAmount: 15000, taxYear: 2026 });
    assert.equal(split2026.maxGeneralCap, 30000);
    assert.equal(split2026.effectiveVat, 30000);
    assert.equal(split2026.effectiveNonVat, 15000);
    assert.equal(split2026.totalEffective, 45000);
    assert.equal(split2026.isCapped, true);
    assert.equal(split2026.excessAmount, 15000);

    // Full 30k + 20k = 50k in 2026
    const max2026 = fn({ vatAmount: 30000, nonVatAmount: 20000 }, 2026);
    assert.equal(max2026.totalEffective, 50000);
    assert.equal(max2026.isCapped, false);
  });

  it('provides valid raster PNG PWA icons (192x192, 512x512, 180x180) wired into manifest.json, index.html & sw.js', () => {
    const expected = [
      ['icons/icon-192.png', 192, 192],
      ['icons/icon-512.png', 512, 512],
      ['icons/apple-touch-icon.png', 180, 180],
    ];
    const sw = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'manifest.json'), 'utf8'));
    const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

    for (const [rel, w, h] of expected) {
      const full = path.join(ROOT_DIR, rel);
      assert.ok(fs.existsSync(full), `${rel} must exist`);
      const buf = fs.readFileSync(full);
      // PNG magic bytes: 89 50 4E 47
      assert.equal(buf[0], 0x89);
      assert.equal(buf[1], 0x50);
      assert.equal(buf[2], 0x4e);
      assert.equal(buf[3], 0x47);
      assert.equal(buf.readUInt32BE(16), w, `${rel} width must be ${w}`);
      assert.equal(buf.readUInt32BE(20), h, `${rel} height must be ${h}`);
      assert.ok(sw.includes(`'./${rel}'`), `sw.js must cache ./${rel}`);
    }
    assert.ok(
      manifest.icons.some((i) => i.src === 'icons/icon-192.png' && i.type === 'image/png'),
      'manifest.json must declare 192px PNG icon',
    );
    assert.ok(
      manifest.icons.some((i) => i.src === 'icons/icon-512.png' && i.type === 'image/png'),
      'manifest.json must declare 512px PNG icon',
    );
    assert.ok(
      indexHtml.includes('href="icons/apple-touch-icon.png"'),
      'index.html must link icons/apple-touch-icon.png',
    );
  });

  it('syncs Payslip Tax Year 2025/2026 SSO cap and bridges PND.1 withholding into Income Tax in headless Chrome', async (t) => {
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

      // 1. Open months-slips.html, test Tax Year 2025/2026 SSO sync, and trigger exportSlipToTax()
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/months-slips.html` });
      for (let i = 0; i < 30; i++) {
        const ok = await send('Runtime.evaluate', {
          expression: 'document.readyState === "complete" && typeof window.exportSlipToTax === "function"',
          returnByValue: true,
        });
        if (ok.result?.value) break;
        await new Promise((r) => setTimeout(r, 100));
      }

      const slipRes = await send('Runtime.evaluate', {
        expression: `(() => {
          document.getElementById('salary').value = '80000';
          document.getElementById('bonus').value = '100000';
          document.getElementById('pvd').value = '5';
          const ty = document.getElementById('slipTaxYear');
          ty.value = '2025';
          window.onSlipTaxYearChange();
          const sso2025 = document.getElementById('ssoCap').value;
          ty.value = '2026';
          window.onSlipTaxYearChange();
          const sso2026 = document.getElementById('ssoCap').value;
          window.exportSlipToTax();
          const raw = localStorage.getItem('moneySuperapp.pendingPnd1Withholding');
          return { sso2025, sso2026, hasPayload: Boolean(raw), parsed: raw ? JSON.parse(raw) : null };
        })()`,
        returnByValue: true,
      });

      assert.equal(slipRes.result?.value?.sso2025, '750');
      assert.equal(slipRes.result?.value?.sso2026, '875');
      assert.equal(slipRes.result?.value?.hasPayload, true);
      assert.ok(slipRes.result?.value?.parsed?.annualWithheldTax > 0);

      // 2. Navigate to tax-calculator-base.html and verify PND.1 bridge consumption & consume-once purge
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/tax-calculator-base.html` });
      for (let i = 0; i < 30; i++) {
        const ok = await send('Runtime.evaluate', {
          expression: 'document.readyState === "complete" && typeof window.checkPendingPnd1Bridge === "function"',
          returnByValue: true,
        });
        if (ok.result?.value) break;
        await new Promise((r) => setTimeout(r, 100));
      }

      const taxRes = await send('Runtime.evaluate', {
        expression: `(() => ({
          salary: document.getElementById('salary')?.value,
          withheldTax: Number(document.getElementById('withheldTax')?.value || 0),
          taxYear: document.getElementById('taxYear')?.value,
          ssoCap: document.getElementById('ssoCap')?.value,
          consumed: localStorage.getItem('moneySuperapp.pendingPnd1Withholding') === null,
        }))()`,
        returnByValue: true,
      });

      assert.equal(taxRes.result?.value?.salary, '80000');
      assert.ok(taxRes.result?.value?.withheldTax > 0, 'withheldTax must be populated from PND.1 bridge');
      assert.equal(taxRes.result?.value?.taxYear, '2026');
      assert.equal(taxRes.result?.value?.ssoCap, '875');
      assert.equal(taxRes.result?.value?.consumed, true, 'PND.1 bridge key must be purged consume-once');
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
