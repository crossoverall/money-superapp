# Money Superapp — Architecture, Security, Performance & Product Plan (v2.10 → v3.0)

**Created:** 2026-12-23  
**Baseline:** `v2.9.1` (`f94b33e`) — 909/909 tests passing (60 suites), 0 Biome errors (current ruleset), 20/20 asset budget checks passing, 100% `@typedef` JSDoc across 29 engines  
**Constraints:** Zero runtime NPM dependencies (ADR-001) · Standalone `file://` + iframe shell offline-first PWA (ADR-002) · Local CSS only (ADR-003) · Explicit cross-tool bridges (ADR-004) · Synchronized version bump via `scripts/bump.mjs` (ADR-005) · 100% TH/EN bilingual parity · Per-HTML ≤ 150 KB / Raw ≤ 950 KB / Gzip ≤ 220 KB

---

## 1. Evidence-Based Baseline Audit (`v2.9.1`)

### 1.1 HTML Size, Inline Style & CSP Surface

| Page | Raw HTML / 150 KB | Utilization | `<style>` Lines | Inline `style=""` | Inline `on*` Handlers | `<script src>` | CSP `script-src` |
|---|---:|---:|---:|---:|---:|---:|---|
| `dashboard.html` | **138.9 KB** | **92.6%** ⚠️ | 217 L | **577** | **114** | 17 | `'unsafe-inline'` |
| `tax-calculator-base.html` | **132.2 KB** | **88.1%** ⚠️ | 83 L | **324** | **93** | 9 | `'unsafe-inline'` |
| `index.html` | 94.3 KB | 62.9% | **652 L** | 285 | 87 | 13 | `'unsafe-inline'` |
| `rebalance.html` | 81.8 KB | 54.5% | 332 L | 288 | 59 | 10 | `'unsafe-inline'` |
| `remaining-money.html` | 71.2 KB | 47.5% | **455 L** | 244 | 35 | 10 | `'unsafe-inline'` |
| `tax-calculator.html` | 62.5 KB | 41.7% | 361 L | 192 | 39 | 7 | `'unsafe-inline'` |
| `debt-calculator.html` | 59.6 KB | 39.7% | 187 L | 228 | 51 | 6 | `'unsafe-inline'` |
| `months-slips.html` | 37.9 KB | 25.3% | 104 L | 65 | 19 | 5 | `'unsafe-inline'` |
| **Total** | **678.4 KB** | — | **2,391 L** | **2,203** | **497** | **77** | **8/8 require unsafe-inline** |

### 1.2 Controller Monoliths, i18n Fragmentation & DOM Sinks

| File | Lines | Size | Top-Level Fns | Inline Dict Lines | `LANG ===` Branches | `.innerHTML` Sinks |
|---|---:|---:|---:|---:|---:|---:|
| `js/app-shell.js` | **4,626 L** | 188.3 KB | 110 | 344 L | 0 | 12 |
| `js/dashboard.js` | **4,607 L** | 198.0 KB | 90 | 548 L | 91 | 20 |
| `js/remaining-money.js` | **4,176 L** | 179.4 KB | 92 | 285 L | 76 | 19 |
| `js/tax-calculator-base.js` | **3,295 L** | 163.3 KB | 67 | 456 L | 33 | **33** |
| `js/rebalance.js` | **3,280 L** | 134.1 KB | 95 | 255 L | 41 | **25** |
| `js/shared.js` | 2,838 L | 101.1 KB | — | — | — | 4 |
| `js/debt-calculator.js` | 2,672 L | 115.0 KB | 54 | 234 L | 68 | **24** |
| `js/tax-calculator.js` | 1,298 L | 65.8 KB | — | inline | 13 | 16 |
| `js/months-slips.js` | 974 L | 50.6 KB | — | inline | 18 | 14 |
| **All JS (`44` files)** | **42,488 L** | — | — | **>2,122 L** | **340** | **199** |

### 1.3 Verified Gaps Discovered in Source Audit

1. **CSP Still Allows `'unsafe-inline'` Scripts (Security P0):** All 8 HTML pages carry an identical 6-line inline FOUC theme/lang `<script>` plus **497 inline `on*` event attributes**, forcing `script-src 'self' 'unsafe-inline'`.
2. **10 Unmigrated Wildcard `postMessage(..., '*')` Calls (Security P0):** Missed during Track 3:
   - `dashboard.html`: 7 inline `onclick` calls (`L892`, `L1391–L1396`)
   - `js/engines/rebalance-subtools.js:979`
   - `js/months-slips.js:395`
   - `js/tax-calculator.js:654`
3. **Under-Adopted v2.8–v2.9 Infrastructure ("Shelfware") (Architecture/Perf P1):**
   - `MoneyApp.loadEngine()` (`js/shared.js`): **0 production callers** — `dashboard.html` still eagerly loads 12 engines (`17` scripts) on initial render even though Simulators are a secondary tab.
   - `MoneyApp.Chart` (`js/engines/chart-core.js`): **0 production callers** — `dashboard-viz.js` (550L) and `cashflow-viz.js` (1,026L) still duplicate SVG geometry/tooltip code.
   - `MoneyApp.runSimulationAsync()` (`js/shared.js`): **0 production callers** — `js/dashboard.js` (`L2786–L2912`) maintains its own bespoke `Worker('js/workers/simulation-worker.js')` lifecycle, and `simulation-worker.js` only handles `SIMULATE_MONTE_CARLO`.
   - `MoneyApp.safeHTML` (`js/shared.js`): **0 production callers** across all 199 `.innerHTML` sinks.
4. **HTML Raw Size Ceiling Risk (Budget P0/P1):** `dashboard.html` (138.9/150 KB, only 11.1 KB left) and `tax-calculator-base.html` (132.2/150 KB, 17.8 KB left) will block future features unless inline styles and handlers are extracted.
5. **Static Analysis & Documentation Drift (Quality P2):**
   - `biome.json` turns off `correctness/noUnusedVariables` (**114 latent warnings** across `js/` and `scripts/`) and omits `sw.js` from `files.includes`.
   - `jsconfig.json` only covers `js/engines/**/*` with `strict: false`, and `package.json` has no `typecheck` script.
   - `.ai/context/architecture.md` and `.ai/context/conventions.md` are out of date (still reference `?v=1.3.15`, mark E2E tests `UNKNOWN`, and omit `js/engines/`, `js/ui/`, `js/workers/`, `EventBus`, `StorageDB` v4, and `FIRE`).
6. **Thai 2025/2026 Financial Domain Parity & PWA Polish (Product P2):**
   - Tax Year `2025`/`2026` selector exists only in `tax-calculator-base.html` (not synced as a preset option in `months-slips.html` / `remaining-money.html`); `thai-pit.js` defaults `evaluateThaiEsgDeduction` to `2024` and does not yet model **ThaiESGX (LTF conversion / extra 300k tier)** or the **2025/2026 Easy E-Receipt split ceiling (30k general + 20k OTOP/community enterprise)**.
   - No explicit **Payslip → Income Tax PND.1 withholding bridge** (`months-slips.html` → `tax-calculator-base.html`) to compute final refund vs. tax payable.
   - No offline **multi-currency (THB/USD FX rate)** bucket modeling in `rebalance.html` for Thai investors holding US ETFs/DRs.
   - `manifest.json` only declares `icon.svg` (no raster `192x192` / `512x512` PNG fallback + `apple-touch-icon` for iOS Safari / legacy Android launchers).

---

## 2. Strategic Roadmap (`v2.10.0` → `v3.0.1`)

| Track | Target Version | Priority | Complexity | Focus | Primary Outcome |
|---|---|---|---|---|---|
| **Track 1** | `v2.10.0` | **P0** | Level 3 | Strict CSP (`script-src 'self'`), EventBus Completion & `safeHTML` Rollout | ✅ Shipped (`v2.10.0`) |
| **Track 2** | `v2.10.1` | **P0/P1** | Level 2 | HTML Budget Relief & Shared CSS Consolidation | Reclaim 25–35 KB in `dashboard.html` & `tax-calculator-base.html`; cut inline `style=""` by ≥70% |
| **Track 3** | `v2.10.2` | **P1** | Level 2 | Activate Lazy Engine Loading, `chart-core.js` & Unified Worker | Cut `dashboard.html` initial scripts from 17 → ≤9; unify SVG & Worker execution |
| **Track 4** | `v2.10.3` | **P1** | Level 2–3 | Monolith Controller Decomposition & Centralized i18n | Split top 4 controllers (`>3.2kL`) into `js/ui/*` modules; move inline dicts into `js/i18n/` |
| **Track 5** | `v3.0.0` | **P2** | Level 2–3 | Thai Finance 2026 Parity, PND.1 Tax Bridge, FX Rebalance & PWA Icons | ThaiESGX, Easy E-Receipt 30k+20k, PND.1→PIT bridge, offline THB/USD rebalance, PNG PWA icons |
| **Track 6** | `v3.0.1` | **P2** | Level 1–2 | Strict Lint/Typecheck Gates & `.ai/` Context Refresh | 0 unused-variable warnings, `sw.js` linted, `npm run typecheck`, fresh `.ai/context/` docs |

---

## 3. Impact, Risk & Vertical Slicing Matrix

Each track is sliced to obey the repository's **max 5 files / vertical slice** guideline and runs the full SDLC gate (`Plan → Approval → Code → QA → Security Review → Release` via `scripts/bump.mjs`):

| Track | Vertical Slices | Key Files Touched | Risk & Mitigation |
|---|---|---|---|
| **Track 1** | 1A: `boot-theme.js` + 10 wildcard `postMessage(*)` fixes<br>1B–1D: Migrate `on*` handlers page-by-page (2–3 HTML+JS pairs per slice)<br>1E: Flip CSP to remove `'unsafe-inline'` + `safeHTML` audit | `js/boot-theme.js` (new), all 8 `*.html`, `js/engines/rebalance-subtools.js`, `js/months-slips.js`, `js/tax-calculator.js`, `js/tax-calculator-base.js`, `sw.js`, `tests/security.test.mjs` | **Risk:** Breaking click/input bindings or `file://` FOUC.<br>**Mitigation:** Keep `boot-theme.js` synchronous in `<head>`; migrate via centralized `MoneyApp.bindActions(root, handlers)` + headless Chrome CDP smoke verification on every tool. |
| **Track 2** | 2A: `dashboard.html` inline style & `<style>` cleanup<br>2B: `tax-calculator-base.html` inline style cleanup<br>2C: `index.html` + remaining tools shared CSS extraction | `css/theme.css`, `css/tailwind-lite.css`, all 8 `*.html`, `tests/visual-regression.test.mjs`, `tests/asset-budget.test.mjs` | **Risk:** Visual regressions in light/dark mode or 320px/375px mobile layouts.<br>**Mitigation:** Run `npm run test:visual` + `ux-design-system.test.mjs` after each slice; keep CSS specificity order deterministic. |
| **Track 3** | 3A: Lazy-load secondary simulator engines on `dashboard.html` via `MoneyApp.loadEngine()`<br>3B: Migrate `dashboard-viz.js` & `cashflow-viz.js` helpers to `MoneyApp.Chart`<br>3C: Unify `dashboard.js` Worker onto `MoneyApp.runSimulationAsync` + add `SIMULATE_STRESS_TEST` worker task | `dashboard.html`, `js/dashboard.js`, `js/engines/dashboard-viz.js`, `js/engines/cashflow-viz.js`, `js/engines/chart-core.js`, `js/workers/simulation-worker.js`, `js/shared.js` | **Risk:** Offline / `file://` lazy script timing race or Worker fallback failure.<br>**Mitigation:** Keep ALL engines in `sw.js` `ASSETS_TO_CACHE`; await `loadEngine()` with idempotent promise caching + graceful sync fallback on `file://`. |
| **Track 4** | 4A: Split `js/app-shell.js` (`shell-sync.js`, `shell-command-palette.js`)<br>4B: Split `js/dashboard.js` (`dashboard-simulators.js`, `dashboard-snapshots.js`)<br>4C: Split `js/remaining-money.js` & `js/tax-calculator-base.js` renderers<br>4D: Move inline `translations` into per-tool `js/i18n/` packs | `js/ui/*.js` (new), `js/i18n/*.js`, parent controllers, `sw.js`, `tests/bilingual-parity.test.mjs`, `tests/i18n-coverage.test.mjs` | **Risk:** Breaking `window.*` globals tested by Node VM tests or missing `sw.js` cache entries.<br>**Mitigation:** Re-export all legacy globals, register every new file in `sw.js` (enforced by `asset-budget.test.mjs`), verify 100% TH/EN parity. |
| **Track 5** | 5A: `thai-pit.js` ThaiESGX + Easy E-Receipt 2025/2026 split rules + Tax Year selector parity<br>5B: Payslip → Income Tax PND.1 withholding bridge (`MoneyApp.Bridge`)<br>5C: Offline THB/USD FX bucket support in `rebalance.html`<br>5D: Local raster PNG PWA icons (`192x192`, `512x512`) + `apple-touch-icon` | `js/engines/thai-pit.js`, `tax-calculator-base.html`, `js/tax-calculator-base.js`, `months-slips.html`, `js/months-slips.js`, `rebalance.html`, `js/rebalance.js`, `manifest.json`, `icons/`, `sw.js` | **Risk:** Breaking existing tax math or schema backward compatibility.<br>**Mitigation:** Additive optional parameters with defaults preserving all existing tests; bump `StorageDB` migration idempotently if new persisted fields are added. |
| **Track 6** | 6A: Resolve 114 `noUnusedVariables` warnings + enable rule & include `sw.js` in `biome.json`<br>6B: Expand `jsconfig.json` + add `npm run typecheck`<br>6C: Refresh `.ai/context/architecture.md`, `.ai/context/conventions.md`, `.ai/project.md` | `biome.json`, `jsconfig.json`, `package.json`, `sw.js`, touched `js/**/*.js`, `.ai/context/*.md`, `.ai/project.md` | **Risk:** Mechanical lint cleanup accidentally removing globals used by HTML or cross-file scripts.<br>**Mitigation:** Prefix intentionally external/exported handlers or attach explicitly to `window` / `MoneyApp`; verify full 909+ test suite. |

---

## 4. Detailed Track Checklists

### Track 1 — Strict CSP (`script-src 'self'`), EventBus Completion & `safeHTML` Hardening (`v2.10.0`)
- [x] **1.1** Create `js/boot-theme.js` (6-line synchronous `<head>` theme/lang pre-initializer), register in `sw.js`, and replace all 8 inline `<script>` blocks across `*.html`.
- [x] **1.2** Migrate all 10 remaining wildcard `postMessage(..., '*')` calls (`dashboard.html` lines 892 & 1391–1396, `js/engines/rebalance-subtools.js:979`, `js/months-slips.js:395`, `js/tax-calculator.js:654`) to `MoneyApp.EventBus.postToParent(...)`.
- [x] **1.3** Add lightweight declarative action delegator `MoneyApp.bindActions(root, actionMap)` in `js/shared.js` (`data-action`, `data-change`, `data-input`, `data-args`).
- [x] **1.4** Replace all **497** inline `on*` HTML attributes across all 8 HTML files with `data-*` bindings / `addEventListener`.
- [x] **1.5** Remove `'unsafe-inline'` from `script-src` in the CSP `<meta>` tag of all 8 HTML files (`script-src 'self'` on the 7 tools; `script-src 'self' https://accounts.google.com/gsi/client` on `index.html`).
- [x] **1.6** Audit high-density template `.innerHTML` sinks (`tax-calculator-base.js`, `rebalance.js`, `remaining-money.js`, `debt-calculator.js`, `months-slips.js`, `dashboard.js`) and migrate user-interpolated templates to `MoneyApp.safeHTML` or explicit `MoneyApp.escapeHtml`.
- [x] **1.7** Add strict CSP + zero-inline-handler + zero-wildcard-`postMessage` regression assertions in `tests/security.test.mjs` and verify zero CSP violations in headless Chrome CDP across all 8 pages.

### Track 2 — HTML Budget Relief & Shared CSS Consolidation (`v2.10.1`)
- [ ] **2.1** Audit top repeated inline `style="..."` patterns across `dashboard.html` (577) and `tax-calculator-base.html` (324) and add semantic utility/component classes to `css/theme.css` / `css/tailwind-lite.css`.
- [ ] **2.2** Extract shared layout/card/badge/modal rules duplicated across the 2,391 lines of embedded `<style>` blocks (`index.html` 652L, `remaining-money.html` 455L, `tax-calculator.html` 361L, `rebalance.html` 332L) into `css/theme.css` (or per-group shared CSS if needed).
- [ ] **2.3** Reduce `dashboard.html` raw HTML from **138.9 KB → < 115 KB** and `tax-calculator-base.html` from **132.2 KB → < 110 KB**, cutting total inline `style="..."` count from **2,203 → < 650**.
- [ ] **2.4** Tighten `tests/asset-budget.test.mjs` warning/regression assertions and verify `npm run test:visual` passes across `320x568`, `375x667`, `768x1024`, `1024x768`, and `1280x800` in Light & Dark themes.

### Track 3 — Activate Lazy Engine Loading, `chart-core.js` & Unified Worker (`v2.10.2`)
- [ ] **3.1** Defer non-overview simulator engines in `dashboard.html` (`fire.js`, `glidepath.js`, `retirement-buckets.js`, `insurance.js`, `inheritance-tax.js`, `property-tax.js`, `stress-test.js`, `monte-carlo.js`) using `MoneyApp.loadEngine()` when the user switches to `DASHBOARD_VIEWS.simulators` or invokes a simulator (reducing initial dashboard `<script>` tags from 17 → ≤9).
- [ ] **3.2** Refactor duplicated SVG axis/tick/scale/tooltip logic in `js/engines/dashboard-viz.js` and `js/engines/cashflow-viz.js` to delegate to `MoneyApp.Chart` (`js/engines/chart-core.js`).
- [ ] **3.3** Replace the bespoke Worker manager in `js/dashboard.js` (`L2786–L2912`) with `MoneyApp.runSimulationAsync` (`js/shared.js`) and extend `js/workers/simulation-worker.js` to support `SIMULATE_STRESS_TEST` (sequence-of-returns) in addition to `SIMULATE_MONTE_CARLO`.
- [ ] **3.4** Add automated contract tests confirming lazy engine loading under both `http://` and `file://` (with `sw.js` still precaching 100% of engines for offline use) and verifying `dashboard.html` initial gzip drops below **130 KB**.

### Track 4 — Monolith Controller Decomposition & Centralized i18n (`v2.10.3`)
- [ ] **4.1** Decompose `js/app-shell.js` (4,626L → <2,500L) by extracting `js/ui/shell-sync.js` (Google Drive + P2P sync UI) and `js/ui/shell-command-palette.js` (Cmd+K search & shortcuts modal).
- [ ] **4.2** Decompose `js/dashboard.js` (4,607L → <2,500L) by extracting `js/ui/dashboard-simulators.js` (Monte Carlo, FIRE, Stress Test, Glidepath, Insurance, Inheritance, Property Tax panels) and `js/ui/dashboard-snapshots.js` (historical net worth snapshots & trend controls).
- [ ] **4.3** Decompose `js/remaining-money.js` (4,176L → <2,500L) and `js/tax-calculator-base.js` (3,295L → <2,500L) into focused UI sub-modules under `js/ui/`.
- [ ] **4.4** Migrate inline `translations` blocks (>2,122L) from controllers into structured tool namespaces registered with `MoneyApp.I18n` under `js/i18n/`, eliminating duplicate translation tables while preserving 100% TH/EN parity.
- [ ] **4.5** Register all newly extracted `js/ui/*.js` and `js/i18n/*.js` files in `sw.js` and verify `tests/smoke.test.mjs`, `tests/bilingual-parity.test.mjs`, and `tests/i18n-coverage.test.mjs`.

### Track 5 — Thai Finance 2026 Domain Parity, Bridges & PWA Polish (`v3.0.0`)
- [ ] **5.1** Update `js/engines/thai-pit.js`:
  - Support **ThaiESGX (ThaiESG Extra / LTF conversion 2025–2026)** separate statutory tier and **Easy E-Receipt 2025/2026 split cap** (30,000 THB general e-Tax + 20,000 THB OTOP/community enterprise).
  - Default `taxYear` dynamically (2026) when unspecified while keeping explicit historical years (`2023`, `2024`, `2025`) deterministic.
- [ ] **5.2** Synchronize **Tax Year (`2025` / `2026`) SSO ceiling presets** (`750` vs `875` THB/mo; `9,000` vs `10,500` THB/yr) in `months-slips.html` and `remaining-money.html` to match `tax-calculator-base.html`.
- [ ] **5.3** Add explicit **Payslip → Income Tax (PND.1 Withholding) Bridge** via `MoneyApp.Bridge`: one-click transfer of annualized salary, bonus, PVD, SSO, and cumulative PND.1 withholding tax from `months-slips.html` into `tax-calculator-base.html` to display net **Tax Refund vs. Additional Tax Payable (PND.90/91)**.
- [ ] **5.4** Add offline **Multi-Currency (THB / USD) Bucket Support** in `rebalance.html` using a user-configurable THB/USD exchange rate (default persisted locally, zero network calls) with FX exposure summary and sensitivity preview.
- [ ] **5.5** Generate static raster PWA icons (`icons/icon-192.png`, `icons/icon-512.png`, `icons/apple-touch-icon.png`) from `icon.svg`, wire them into `manifest.json`, `index.html`, and `sw.js` `ASSETS_TO_CACHE`.
- [ ] **5.6** Add unit, bilingual, bridge, and CDP E2E tests covering all v3.0 features.

### Track 6 — Strict Quality Gates, Typechecking & `.ai/` Context Refresh (`v3.0.1`)
- [ ] **6.1** Clean up all **114** unused-variable warnings across `js/` and `scripts/`, enable `"noUnusedVariables": "error"` in `biome.json`, and add `"sw.js"` to Biome's `files.includes` and `npm run lint`.
- [ ] **6.2** Expand `jsconfig.json` to include `js/ui/**/*` and `js/workers/**/*`, and add a zero-runtime-dependency validation check (`npm run typecheck` or JSDoc contract check covering `js/engines/` + `js/ui/`).
- [ ] **6.3** Refresh `.ai/context/architecture.md`, `.ai/context/conventions.md`, and `.ai/project.md` to accurately reflect the `v3.0` topology (29+ engines, `js/ui/`, `js/workers/`, `MoneyApp.EventBus`, Strict CSP, `StorageDB` schema, 60+ test suites including CDP E2E & visual regression).
- [ ] **6.4** Run full release gate (`npm run lint && npm test && npm run test:budget`) and bump to `v3.0.1`.

---

## 5. Target Metrics (`v2.9.1` → `v3.0.1`)

| Metric | `v2.9.1` Baseline | `v3.0.1` Target |
|---|---:|---:|
| HTML pages requiring `script-src 'unsafe-inline'` | **8 / 8** | **0 / 8** |
| Inline `on*` event attributes across HTML | **497** | **0** |
| Wildcard `postMessage(..., '*')` calls in prod | **10** | **0** |
| `dashboard.html` raw HTML size (limit 150 KB) | **138.9 KB** (92.6%) | **< 115 KB** (<77%) |
| `tax-calculator-base.html` raw HTML size (limit 150 KB) | **132.2 KB** (88.1%) | **< 110 KB** (<73%) |
| `dashboard.html` eager `<script>` tags on initial paint | **17** (12 engines) | **≤ 9** (≤5 core engines) |
| Inline `style="..."` attributes across all 8 HTML files | **2,203** | **< 650** |
| Controllers exceeding 3,000 lines | **5** (up to 4,626 L) | **0** (all < 2,500 L) |
| Production adoption of `loadEngine`, `Chart`, `runSimulationAsync`, `safeHTML` | **0 / 4** | **4 / 4** |
| Biome `noUnusedVariables` warnings | **114** (rule disabled) | **0** (rule enforced) |

---

## 6. Protected Invariants (Must Never Regress)
1. **Zero Runtime Dependencies (ADR-001):** `package.json` `dependencies` remains absent; zero external CDN `<script>` or `<link>` tags.
2. **Standalone `file://` Compatibility (ADR-002):** Every tool HTML file opens directly via `file://` with zero console errors and graceful sync fallbacks when Web Workers or `window.location.origin` are unavailable.
3. **Explicit Bridges Only (ADR-004):** No background auto-mutation between calculator states; all cross-tool transfers use `MoneyApp.Bridge` triggered by explicit user clicks.
4. **100% Offline Cache Coverage:** `sw.js` `ASSETS_TO_CACHE` continues to precache every HTML, CSS, JS (including lazy-loaded engines), worker, and icon asset on disk.
5. **100% TH/EN Bilingual Parity & WCAG 2.1 AA:** Zero Thai characters rendered in EN mode; `bilingual-parity.test.mjs`, `a11y-wcag.test.mjs`, and `visual-regression.test.mjs` remain 100% green.
6. **Synchronized Releases (ADR-005):** Every shipped track runs `node scripts/bump.mjs` and passes `npm run lint && npm test && npm run test:budget` prior to commit.
