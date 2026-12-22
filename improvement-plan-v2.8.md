# Money Superapp — Engineering, Security, Performance & Features Plan (v2.8 → v2.9)

**Created:** 2026-12-22  
**Baseline:** `v2.7.6` (`b37d09f`) — 890/890 tests passing, 0 Biome errors/warnings, 20/20 asset budget tests passing  
**Constraints:** Zero runtime NPM dependencies (ADR-001) · Standalone `file://` + iframe shell offline-first PWA (ADR-002) · Explicit cross-tool bridges (ADR-004) · Synchronized version bump via `scripts/bump.mjs` (ADR-005) · 100% TH/EN bilingual parity · Per-HTML ≤ 150 KB / Raw ≤ 950 KB / Gzip ≤ 220 KB

---

## 1. Baseline Asset & Complexity Metrics (`v2.7.6`)

| Page | HTML / 150 KB | Raw / 950 KB | Gzip / 220 KB | Inline `<style>` / `style=""` | Engine Scripts Loaded |
|---|---:|---:|---:|---|---:|
| `dashboard.html` | 134.6 KB | 930.3 KB | **219.6 KB (99.8%)** | 217 L / 550 inline | 24 |
| `tax-calculator-base.html` | 132.3 KB | 831.3 KB | 192.9 KB | 83 L / 324 inline | 21 |
| `remaining-money.html` | 72.9 KB | 778.8 KB | 184.3 KB | 489 L / 244 inline | 21 |
| `rebalance.html` | 82.6 KB | 743.3 KB | 183.4 KB | 332 L / 288 inline | 21 |
| `index.html` | 94.6 KB | 729.8 KB | 171.7 KB | 652 L / 285 inline | 13 |
| `debt-calculator.html` | 60.6 KB | 700.7 KB | 171.8 KB | 187 L / 228 inline | 21 |
| `tax-calculator.html` | 63.4 KB | 655.7 KB | 160.3 KB | 361 L / 192 inline | 21 |
| `months-slips.html` | 39.0 KB | 626.1 KB | 155.0 KB | 104 L / 65 inline | 21 |

---

## 2. Track Status & Roadmap

| Track | Version | Priority | Focus | Status |
|---|---|---|---|---|
| **Track 1** | `v2.8.0` | **P0** | Per-Tool Engine Script Pruning & `MoneyApp.loadEngine()` Lazy Loader | ✅ Shipped (`v2.8.0`) |
| **Track 2** | `v2.8.1` | **P1** | Monolith UI Decomposition (`dashboard-export.js`, `shell-storage-health.js`) & CSS Dedup | ✅ Shipped (`v2.8.1`) |
| **Track 3** | `v2.8.2` | **P1** | Security — Origin-Locked `MoneyApp.EventBus` & `.innerHTML` XSS Sanitization | ✅ Shipped (`v2.8.2`) |
| **Track 4** | `v2.8.3` | **P2** | Performance — Unified `chart-core.js`, Async Worker Bridge & Windowed Amortization Table | ✅ Shipped (`v2.8.3`) |
| **Track 5** | `v2.9.0` | **P2** | Financial Features v3.0 — FIRE Engine/UI, Tax Year 2025/2026 Selector & Schema v4 Migration | ✅ Shipped (`v2.9.0`) |
| **Track 6** | `v2.9.1` | **P3** | Quality — 100% Engine `@typedef` JSDoc Coverage, `CONTRIBUTING.md` & Final Verification | ✅ Shipped (`v2.9.1`) |

---

## 3. Impact & Change Matrix

| Track | Files Modified / Added | What Changes | Risk / Mitigation |
|---|---|---|---|
| **Track 1** | `js/shared.js`, all 8 `*.html`, `tests/smoke.test.mjs`, `tests/track1-script-pruning.test.mjs` | Remove 122 unused `<script src="js/engines/...">` tags across 8 HTML pages; add `MoneyApp.loadEngine(name)`; keep ALL engines cached in `sw.js` for offline use. | Mitigated by static symbol + transitive cross-engine dependency audit, `smoke.test.mjs` scoping to real owner pages, and live Chrome CDP check of all 8 pages. |
| **Track 2** | `js/ui/dashboard-export.js` (new), `js/ui/shell-storage-health.js` (new), `js/dashboard.js`, `js/app-shell.js`, `dashboard.html`, `index.html`, `remaining-money.html`, `sw.js`, `tests/track2-modular-ui.test.mjs` | Extract self-contained export/report & storage-health UI modules while preserving all `window.*` globals; remove duplicated `.card`/`.panel`/print CSS from `remaining-money.html`. | Mitigated by loading extracted modules right before parent scripts, registering in `sw.js`, and verifying exports & visual layout via CDP. |
| **Track 3** | `js/shared.js`, `js/app-shell.js`, `js/dashboard.js`, `tests/track3-security-eventbus.test.mjs` | Introduce `MoneyApp.EventBus` (strict `window.location.origin` on `http(s):`, `'*'` fallback only on `file:`); migrate cross-frame `postMessage` calls; escape user-supplied strings in `.innerHTML` sinks. | Leave ServiceWorker `MessageChannel`/`SKIP_WAITING` calls untouched. Verify cross-frame theme/lang/shortcut messaging in live Chrome CDP. |
| **Track 4** | `js/engines/chart-core.js` (new), `js/shared.js`, `js/debt-calculator.js`, `sw.js`, `tests/track4-perf-chart.test.mjs` | Shared SVG geometry/tick/tooltip helper engine; `MoneyApp.runSimulationAsync` delegating to `simulation-worker.js` with sync fallback; windowed 24-row amortization table with expand/collapse toggle. | Zero breaking change to existing chart DOM IDs; `file://` and Node VM tests fall back synchronously. |
| **Track 5** | `js/engines/fire.js` (new), `js/engines/storage-db.js`, `dashboard.html`, `js/dashboard.js`, `tax-calculator-base.html`, `js/tax-calculator-base.js`, `sw.js`, `tests/fire-calculator.test.mjs`, `tests/track5-features-v3.test.mjs` | New FIRE & Financial Freedom calculator (Real/Nominal toggle) in `dashboard.html` Simulators view; Tax Year `2025`/`2026` selector syncing SSO ceiling (`750` vs `875`); idempotent schema migration `v3 → v4`. | Budget headroom unlocked by Track 1 keeps `dashboard.html` well under 145 KB HTML / 210 KB gzip; full TH/EN parity verified. |
| **Track 6** | `js/engines/gdrive-sync.js`, `js/engines/profile-partition.js`, `js/engines/storage-db.js`, `CONTRIBUTING.md` (new), `tests/track6-quality-types.test.mjs` | Complete `@typedef` JSDoc annotations across 100% of `js/engines/*.js` modules; document zero-dep architecture, testing, and version bump workflow in `CONTRIBUTING.md`. | Pure JSDoc & documentation changes; validated by automated contract tests + full lint/test/budget gate. |

---

## 4. Detailed Track Checklists

### Track 1 — Per-Tool Engine Pruning & Lazy Loader (`v2.8.0`)
- [x] Add `MoneyApp.loadEngine(engineName)` in `js/shared.js` (strict `/^[a-z0-9-]+$/i` validation, deduplicated `Map`, `./js/engines/<name>.js`, `file://` & `http(s):` safe, non-DOM fallback returns `Promise.resolve(false)`).
- [x] Prune 122 unused `<script src="js/engines/...">` tags across all 8 HTML files (preserving all direct + transitive dependencies and keeping `savings-goals.js` on `index.html` for `smoke.test.mjs`). `dashboard.html` gzip dropped **219.6 KB → 147.8 KB** (−32.7%).
- [x] Keep **all** engine files listed in `sw.js` `ASSETS_TO_CACHE`.
- [x] Scope the 5 multi-HTML engine assertions in `tests/smoke.test.mjs` (`cashflow-viz.js`, `budget-import.js`, `financial-health.js`, `rebalance-subtools.js`, `tax-worksheet.js`) to their actual owner pages.
- [x] Add `tests/track1-script-pruning.test.mjs` verifying `loadEngine`, `dashboard.html` gzip `< 180 KB`, and zero console errors across all 8 HTML pages in headless Chrome.

### Track 2 — Monolith UI Decomposition & CSS Deduplication (`v2.8.1`)
- [x] Extract `js/ui/dashboard-export.js` from `js/dashboard.js` and `js/ui/shell-storage-health.js` from `js/app-shell.js`.
- [x] Link new modules prior to parent scripts and register both in `sw.js`.
- [x] Remove duplicate `:root` / `:root[data-theme="dark"]` color token block from `remaining-money.html` covered by `css/theme.css` (also restoring WCAG AA `--ink-faint`).
- [x] Add `tests/track2-modular-ui.test.mjs`.

### Track 3 — Security: Origin-Locked EventBus & `.innerHTML` Hardening (`v2.8.2`)
- [x] Add `MoneyApp.EventBus` (`getTargetOrigin`, `isTrustedOrigin`, `postToParent`, `postToFrame`, `onMessage`) in `js/shared.js`.
- [x] Migrate frame/parent `postMessage(..., '*')` calls in `js/shared.js`, `js/app-shell.js`, and `js/dashboard.js` (excluding ServiceWorker `MessageChannel`/`SKIP_WAITING` and Web Worker calls).
- [x] Escape user-controlled strings with `MoneyApp.escapeHtml` in `.innerHTML` sinks (`js/app-shell.js`, `js/dashboard.js`, `js/ui/shell-storage-health.js`).
- [x] Add `tests/track3-security-eventbus.test.mjs`.

### Track 4 — Performance: Unified Chart Core, Worker Bridge & Windowed Table (`v2.8.3`)
- [x] Create `js/engines/chart-core.js` (`MoneyApp.Chart`) with `@typedef` and register in `sw.js`.
- [x] Add `MoneyApp.runSimulationAsync(task, payload, fallbackFn)` in `js/shared.js`.
- [x] Add windowed rendering (default 24 rows + bilingual expand/collapse toggle) for the amortization table in `js/debt-calculator.js`.
- [x] Add `tests/track4-perf-chart.test.mjs`.

### Track 5 — Financial Features v3.0 (`v2.9.0`)
- [x] Create `js/engines/fire.js` (`MoneyApp.FIRE.calculateFireMetrics`) with `@typedef`, register in `sw.js`, load in `dashboard.html`.
- [x] Add `#panelFireCalculator` (with `#chkFireRealTerms` Real/Nominal toggle) inside `DASHBOARD_VIEWS.simulators` with full TH/EN parity.
- [x] Add Tax Year `2025` / `2026` selector syncing SSO ceiling (`750` vs `875`) and persisting `taxYear` in `tax-calculator-base.html` / `js/tax-calculator-base.js`.
- [x] Add idempotent schema migration `v3 → v4` in `js/engines/storage-db.js`.
- [x] Add `tests/fire-calculator.test.mjs` and `tests/track5-features-v3.test.mjs`.

### Track 6 — Quality, Types, Docs & Final Verification (`v2.9.1`)
- [x] Add `@typedef` JSDoc annotations to `js/engines/gdrive-sync.js`, `js/engines/profile-partition.js`, `js/engines/storage-db.js` (100% engine coverage: 29/29 files).
- [x] Add `CONTRIBUTING.md`.
- [x] Add `tests/track6-quality-types.test.mjs`.

---

## 6. Final Post-Track-6 Asset Budget Comparison (`v2.7.6` → `v2.9.1`)

| Page | HTML / 150 KB | Raw / 950 KB | Gzip `v2.7.6` → `v2.9.1` | Delta | Engines |
|---|---:|---:|---:|---:|---:|
| `dashboard.html` | 138.9 KB | 661.1 KB | 219.6 KB → **153.2 KB** | **−30.2%** | 24 → 12 |
| `tax-calculator-base.html` | 132.2 KB | 566.2 KB | 192.9 KB → **124.6 KB** | **−35.4%** | 21 → 5 |
| `remaining-money.html` | 71.2 KB | 506.5 KB | 184.3 KB → **114.6 KB** | **−37.8%** | 21 → 6 |
| `rebalance.html` | 81.8 KB | 491.0 KB | 183.4 KB → **117.6 KB** | **−35.9%** | 21 → 6 |
| `index.html` | 94.3 KB | 579.1 KB | 171.7 KB → **135.6 KB** | **−21.0%** | 13 → 7 |
| `debt-calculator.html` | 59.6 KB | 352.2 KB | 171.8 KB → **83.1 KB** | **−51.6%** | 21 → 2 |
| `tax-calculator.html` | 62.5 KB | 303.8 KB | 160.3 KB → **70.5 KB** | **−56.0%** | 21 → 3 |
| `months-slips.html` | 37.9 KB | 256.0 KB | 155.0 KB → **60.6 KB** | **−60.9%** | 21 → 1 |

---

## 5. Protected Invariants
- `sw.js` `ASSETS_TO_CACHE` retains **every** JS engine and UI module for offline-first PWA reliability.
- `index.html` retains `js/engines/savings-goals.js` in `<head>`, `@media (max-width: 380px)`, and default Settings tab `'all'`.
- `js/shared.js` DOM listener registrations stay guarded for minimal Node VM test sandboxes.
- All user-visible UI text maintains 100% TH/EN bilingual parity (zero Thai characters rendered in EN mode).
- Version bumps occur strictly via `node scripts/bump.mjs` prior to every commit, passing `npm run lint && npm test && npm run test:budget`.
