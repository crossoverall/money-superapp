# Money Superapp — UX/UI Improvement Plan (`v2.7.0+`)

> Evidence-backed UX/UI roadmap created from a source-level audit of all 8 HTML documents, shared stylesheets (`css/theme.css`, `css/tailwind-lite.css`), client scripts, and automated quality gates. Strictly preserves **zero runtime dependencies (ADR-001)**, **offline-first standalone tools (ADR-002)**, **explicit cross-tool bridges (ADR-004)**, **synchronized cache busting (ADR-005)**, **TH/EN bilingual parity**, and **WCAG 2.1 AA**.

---

## 1. Status Overview

| Wave | Scope | Priority | Complexity | Status |
|---|---|---|---|---|
| **Wave 1** | Unified Design System v2 & Light/Dark Modal Parity | Critical | Level 2 | ✅ Shipped (`v2.7.1`) |
| **Wave 2** | Non-Blocking Feedback System (Replace 99 Native Dialogs) | High | Level 2 | ✅ Shipped (`v2.7.2`) |
| **Wave 3** | Information Architecture & Cognitive Load Reduction | High | Level 2–3 | ✅ Shipped (`v2.7.3`) |
| **Wave 4** | Mobile-First Navigation & Input Ergonomics | High | Level 2 | ✅ Shipped (`v2.7.4`) |
| **Wave 5** | Live Modeling Feedback & Cohesive Cross-Tool Flows | Medium-High | Level 2 | ✅ Shipped (`v2.7.5`) |
| **Wave 6** | Contextual Guidance, Unified Chart Interactivity & A11y Polish | Medium | Level 2 | ✅ Shipped (`v2.7.6`) |

---

## 2. Verified Current-State Audit (Key Findings)

| Area | Verified Codebase Evidence | User Impact |
|---|---|---|
| **Blocking OS Dialogs** | **99** native `alert()` / `confirm()` / `prompt()` calls (`81` in `js/app-shell.js`, `8` in `js/dashboard.js`, `4` in `js/debt-calculator.js`, `3` in `js/remaining-money.js`, `2` in `js/tax-calculator-base.js`, `1` in `js/rebalance.js`); **0** shared toast/confirm helper in `js/shared.js`. | Jarring browser popups, no non-blocking feedback or Undo, poor PWA/mobile feel. |
| **Broken Light-Theme Modals** | All 6 shell modals in `index.html` (`#settingsModal`, `#onboardingModal`, `#gdriveConflictModal`, `#cmdPaletteModal`, `#qrExportModal`, `#qrImportModal`) hardcode dark hex surfaces (`#131E19`, `#0E1512`, `#24352C`, `#EAF2EE`). | Opening Settings, Quick Tour, or Search in Light Theme flashes a dark-mode overlay. |
| **Mega-Scroll Cognitive Overload** | `dashboard.html` stacks **12 reorderable panels / 29 cards / 73 buttons** vertically; `#settingsModal` packs **10+ unrelated sections** into one scrolling sheet; `tax-calculator-base.html` has **30 cards / 44 inputs**. | High scroll fatigue; hard to locate key numbers or settings quickly. |
| **Design System & Budget Strain** | **2,515 lines** of duplicated `<style>` blocks + **2,179** inline `style="..."` attributes + **210** hardcoded hex values; `tax-calculator-base.html` is **134.6 KB** (90% of 150 KB cap) and `dashboard.html` is **132.5 KB** (88% of cap); `months-slips.html` references undefined `var(--paper)`. | Inconsistent UI across tools and shrinking headroom under the 150 KB HTML budget. |
| **Semantic & Typographic Gaps** | `months-slips.html` and `tax-calculator-base.html` lack an `<h1>`; `dashboard.html` & `debt-calculator.html` embed emoji buttons inside `<h1>`; `font-variant-numeric: tabular-nums` is missing from `css/theme.css`, `index.html`, `months-slips.html`, and `tax-calculator-base.html`. | Jumping digits during live typing; inconsistent page headers & heading hierarchy. |
| **Mobile Ergonomics & Touch Targets** | `inputmode="decimal"` missing on **16/16** inputs in `tax-calculator.html`, **25/34** in `tax-calculator-base.html`, **9/14** in `rebalance.html`, **8/12** in `months-slips.html`; `.bottom-nav` fixes `height: 56px` while adding `padding-bottom: env(safe-area-inset-bottom)`; cramped topbar buttons on narrow viewports. | Full QWERTY keyboard pops up for Baht inputs; clipped/tiny tap targets on smartphones. |
| **Motion Accessibility** | **0** `@media (prefers-reduced-motion: reduce)` rules across CSS and HTML files. | Skeleton shimmers and transitions ignore OS reduced-motion preferences. |

---

## 3. Architectural Invariants & Guardrails

- **ADR-001 (Zero Dependencies & Asset Budget):** No runtime npm packages, no external CDNs (except optional Google Identity client in `index.html`), every HTML file `<= 150 KB`, combined raw payload `<= 950 KB`, gzipped `<= 220 KB`.
- **ADR-002 (Multi-Document Iframe Shell + Standalone Tools):** Each tool must remain fully functional standalone and embedded inside `index.html`.
- **ADR-004 (Explicit Cross-Tool Bridges):** No automatic background overwriting across tools; state transfers require explicit user action.
- **ADR-005 (Cache Busting):** Every release runs `node scripts/bump.mjs patch` to synchronize `package.json`, `sw.js`, meta tags, and tool footers.
- **Bilingual Parity & WCAG 2.1 AA:** All new labels/titles require matching `th` and `en` entries, keyboard navigation, and accessible contrast in both Light and Dark themes.

---

## 4. Implementation Waves

### Wave 1 — Unified Design System v2 & Light/Dark Modal Parity (Foundation)
*Priority: Critical · Complexity: Level 2*

1. **Extend `css/theme.css` with shared tokens & component primitives**
   - Add `--paper: var(--panel)` safe alias, `--overlay-bg`, `--shadow-sm`, `--shadow-md`, `--shadow-modal`, and `--radius-pill` in both Light and Dark themes.
   - Add global `font-variant-numeric: tabular-nums` rules for financial numbers.
   - Add theme-aware modal primitives (`.ms-modal-backdrop`, `.ms-modal-dialog`, `.ms-modal-header`, `.ms-modal-close`, `.ms-modal-card`, `.ms-modal-subcard`, `.ms-modal-input`, `.ms-modal-btn-ghost`).
   - Lift shared `.md-segmented-group`, `.md-segment-btn`, `.md-btn-flat`, and `.md-btn-outlined` primitives into `css/theme.css`.
   - Add global `@media (prefers-reduced-motion: reduce)` rule.
2. **Fix Light/Dark modal parity in `index.html` & `js/app-shell.js`**
   - Migrate `#settingsModal`, `#onboardingModal`, `#gdriveConflictModal`, `#cmdPaletteModal`, `#qrExportModal`, and `#qrImportModal` off hardcoded dark hex colors onto semantic CSS variables.
   - Migrate dynamic modal markup in `js/app-shell.js` (storage inventory, profile cards, rolling backup snapshots, onboarding archetype cards).
3. **Fix semantic headings, `--paper` token bug & CSS deduplication**
   - Replace undefined `var(--paper)` with `var(--panel)` in `months-slips.html`.
   - Add bilingual `<h1>` header (`lbl-slips-page-title`) to `months-slips.html` + `js/months-slips.js`.
   - Promote `#lbl-title` in `tax-calculator-base.html` from `<h2>` to `<h1>` and remove duplicated `.md-segmented-group` / `.md-btn-*` CSS rules.
4. **Add automated regression tests (`tests/ux-design-system.test.mjs`)**
   - Verify reduced-motion, `tabular-nums`, modal theme parity, semantic `<h1>` presence, absence of `var(--paper)`, and bilingual key parity.

### Wave 2 — Non-Blocking Feedback System (Replace 99 Native Dialogs)
*Priority: High · Complexity: Level 2*

1. Build shared `MoneyApp.toast(...)` and accessible `MoneyApp.confirm(...)` / `MoneyApp.prompt(...)` helpers in `js/shared.js` with `MoneyApp.announce()` screen-reader sync, focus trapping, and `Escape`/`Enter` handling.
2. Replace 81 native dialogs in `js/app-shell.js` (Slice 2A) and 18 across calculator scripts (Slice 2B).
3. Add 5-second **Undo** toast for destructive single-item deletions (debts, budget lines, savings goals, historical snapshots).

### Wave 3 — Information Architecture & Cognitive Load Reduction
*Priority: High · Complexity: Level 2–3*

1. Reorganize `#settingsModal` in `index.html` into 4 tabs: **Profiles & Privacy**, **Sync & Backup**, **Security**, and **System**.
2. Add a segmented view filter on `dashboard.html` (**Overview**, **Goals & Protection**, **Simulators**, **Trends & History**, plus **All Cards**) with persisted preference.
3. Clean up icon-only tool headers with a primary action + labeled overflow menu (`⋯ More`), and group dense tax deductions in `tax-calculator-base.html` into accordions with live subtotal pills.

### Wave 4 — Mobile-First Navigation & Input Ergonomics
*Priority: High · Complexity: Level 2*

1. De-clutter mobile topbar (`<= 768px`) by collapsing TH/EN and Light/Dark toggles into single pill controls to free horizontal space and achieve `>= 40–44px` tap targets.
2. Change `.bottom-nav` from fixed `height: 56px` to `min-height: calc(56px + env(safe-area-inset-bottom, 0px))` with active pill styling and legible labels.
3. Add `inputmode="decimal"` / `numeric`, `autocomplete="off"`, inline unit adornments (`฿`, `%`, `yrs`, `mo`), select-on-focus, inline validation states, and touch-friendly card controls (`@media (pointer: coarse)`).

### Wave 5 — Live Modeling Feedback & Cohesive Cross-Tool Flows
*Priority: Medium-High · Complexity: Level 2*

1. Add `IntersectionObserver`-driven sticky live summary strips on `tax-calculator-base.html`, `remaining-money.html`, and `debt-calculator.html`.
2. Add inline **Bridge Arrival Banners** with `[Undo] [Dismiss]` when explicit cross-tool bridges deliver data (respecting ADR-004).
3. Standardize `.empty-state` cards across Dashboard, Debt Planner, and Rebalance with clear next actions and quick-try samples.

### Wave 6 — Contextual Guidance, Unified Chart Interactivity & A11y Polish
*Priority: Medium · Complexity: Level 2*

1. Add zero-dependency bilingual contextual tooltip popover (`MoneyApp.Tooltip`) for Thai finance rules (Section 48(5), ThaiESG vs RMF caps, SSO ceilings, Snowball vs Avalanche, 3-Bucket Sequence Risk). Aligns with `plan.md` Phase 159.
2. Standardize SVG chart hover/touch crosshairs, clamped theme-aware tooltips, and legend toggles across tools. Aligns with `plan.md` Phase 151.
3. Add `<a class="skip-link">` to all 7 standalone tools, verify modal focus return on close, and extend `tests/a11y-wcag.test.mjs`.

---

## 5. Verification & Quality Gates (Every Slice)

```bash
npm run lint                  # 0 Biome errors/warnings
npm test                      # Full unit, smoke, i18n, a11y, security & integration suite
npm run test:budget           # HTML <= 150 KB, raw <= 950 KB, gzip <= 220 KB, 0 runtime deps
npm run test:visual           # Headless CDP visual & layout invariant checks
node scripts/bump.mjs patch   # Synchronized version & SW cache busting (ADR-005)
```

---

## 6. Open Product Decisions (For Later Waves)

1. **Mobile Bottom Nav Layout (Wave 4):** Keep all 7 tabs with improved safe-area height + active pill + scroll snap, or group into 5 primary tabs (`Home`, `Cash Flow`, `Tax`, `Invest`, `More`).
2. **Dashboard Default View (Wave 3):** Default to the curated **Overview** sub-view (5 core panels with tabs to Goals/Simulators/History), or keep all 12 panels shown by default with optional filter pills.
