import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT_DIR = process.cwd();

function readFile(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

function extractModalSection(html, modalId, nextMarker) {
  const start = html.indexOf(`id="${modalId}"`);
  assert.ok(start !== -1, `Expected #${modalId} in index.html`);
  const end = html.indexOf(nextMarker, start);
  assert.ok(end !== -1, `Expected marker "${nextMarker}" after #${modalId}`);
  return html.slice(start, end);
}

describe('UX/UI Wave 1 — Unified Design System v2 & Light/Dark Modal Parity', () => {
  it('defines reduced-motion, tabular-nums, modal primitives, and segmented controls in css/theme.css', () => {
    const themeCss = readFile('css/theme.css');

    assert.ok(
      themeCss.includes('@media (prefers-reduced-motion: reduce)'),
      'css/theme.css must respect prefers-reduced-motion',
    );
    assert.ok(
      themeCss.includes('font-variant-numeric: tabular-nums'),
      'css/theme.css must enable tabular-nums for financial figures',
    );
    assert.ok(themeCss.includes('--paper: var(--panel);'), 'css/theme.css must alias --paper to var(--panel)');
    assert.ok(themeCss.includes('--overlay-bg:'), 'css/theme.css must define --overlay-bg');
    assert.ok(themeCss.includes('--shadow-modal:'), 'css/theme.css must define --shadow-modal');

    for (const cls of [
      '.ms-modal-backdrop',
      '.ms-modal-dialog',
      '.ms-modal-header',
      '.ms-modal-close',
      '.ms-modal-card',
      '.ms-modal-subcard',
      '.ms-modal-input',
      '.ms-modal-btn-ghost',
      '.md-segmented-group',
      '.md-segment-btn',
      '.md-btn-flat',
      '.md-btn-outlined',
    ]) {
      assert.ok(themeCss.includes(cls), `css/theme.css must define shared primitive ${cls}`);
    }
  });

  it('removes hardcoded dark-only hex colors from all 6 shell modals in index.html', () => {
    const indexHtml = readFile('index.html');
    const forbiddenHexes = ['#131E19', '#0E1512', '#EAF2EE'];

    const modalSlices = [
      ['settingsModal', '<!-- Onboarding & Quick Tour Modal -->'],
      ['onboardingModal', '<!-- Google Drive Cloud Sync Conflict Resolution Modal -->'],
      ['gdriveConflictModal', '<!-- Command Palette & Omnisearch Modal -->'],
      ['cmdPaletteModal', '<!-- Phase 69: QR Code Export Modal'],
      ['qrExportModal', '<!-- Phase 69: QR Code Import Modal'],
      ['qrImportModal', '<!-- Phase 70: Fullscreen App Lock Screen Overlay -->'],
    ];

    for (const [modalId, nextMarker] of modalSlices) {
      const slice = extractModalSection(indexHtml, modalId, nextMarker);
      for (const hex of forbiddenHexes) {
        assert.ok(
          !slice.includes(hex),
          `#${modalId} must not hardcode dark-only color ${hex}; use CSS theme variables instead`,
        );
      }
      assert.ok(
        slice.includes('ms-modal-backdrop') && slice.includes('ms-modal-dialog'),
        `#${modalId} must use shared .ms-modal-backdrop and .ms-modal-dialog primitives`,
      );
    }
  });

  it('removes hardcoded dark-only hex colors from dynamic modal markup in js/app-shell.js', () => {
    const appShellJs = readFile('js/app-shell.js');
    for (const hex of ['#131E19', '#0E1512', '#EAF2EE', '#1e293b', '#f1f5f9']) {
      assert.ok(
        !appShellJs.includes(hex),
        `js/app-shell.js must not hardcode dark-only color ${hex} in dynamic modal templates`,
      );
    }
  });

  it('fixes undefined var(--paper) and ensures semantic <h1> headings on months-slips.html and tax-calculator-base.html', () => {
    const slipsHtml = readFile('months-slips.html');
    const taxBaseHtml = readFile('tax-calculator-base.html');

    assert.ok(!slipsHtml.includes('var(--paper)'), 'months-slips.html must not reference undefined var(--paper)');
    assert.match(slipsHtml, /<h1\b[^>]*id="lbl-slips-page-title"/, 'months-slips.html must include a semantic <h1>');
    assert.match(taxBaseHtml, /<h1\b[^>]*id="lbl-title"/, 'tax-calculator-base.html must promote #lbl-title to <h1>');
    assert.ok(
      !taxBaseHtml.includes('.md-segmented-group {'),
      'tax-calculator-base.html should reuse .md-segmented-group from css/theme.css instead of duplicating it',
    );
  });

  it('defines lbl-slips-page-title in both Thai and English dictionaries in js/months-slips.js', () => {
    const slipsJs = readFile('js/months-slips.js');
    assert.match(slipsJs, /th:\s*\{[\s\S]*?'lbl-slips-page-title':\s*'[^']+'/, 'Missing Thai lbl-slips-page-title');
    assert.match(slipsJs, /en:\s*\{[\s\S]*?'lbl-slips-page-title':\s*'[^']+'/, 'Missing English lbl-slips-page-title');
  });
});
