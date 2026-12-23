# Project Context: Money Superapp

> High-level entry point for AI agents. Source code is the ultimate source of truth (`v3.0.1`).

## Project
- **Name:** Money Superapp
- **Archetype:** Client-Side Single-Page Application (SPA) / Progressive Web App (PWA) / Financial Toolkit
- **Purpose:** Lightweight, offline-first personal finance toolkit for Thailand covering Net Worth tracking, FIRE planning, DCA portfolio rebalancing, payslip simulation, personal income tax (PIT, ThaiESG/ThaiESGX, Easy E-Receipt 2.0), severance/PVD tax (Section 48(5)), cash flow runway, and debt payoff planning.
- **Privacy Model:** 100% Client-Side Privacy — zero backend, zero telemetry, Strict CSP (`script-src 'self'`, zero `'unsafe-inline'`), optional user-consented Google Drive appdata vault sync.

## Technology Stack
- **Languages:** HTML5, CSS3, Vanilla JavaScript (ES6+ in browser, Node.js ESM in scripts & tests)
- **Frameworks / Libraries:** None (Zero NPM runtime dependencies; Vanilla DOM, native SVG rendering via `MoneyApp.Chart`, dedicated Web Worker `js/workers/simulation-worker.js`)
- **Styling:** Local `css/theme.css`, `css/tailwind-lite.css`, and `css/utilities.css` (Light/Dark tokens, WCAG 2.1 AA)
- **Architecture Layers:**
  - `js/boot-theme.js` — Synchronous `<head>` FOUC-free theme/lang bootstrap
  - `js/shared.js` — Core utilities (`MoneyApp.EventBus`, `MoneyApp.loadEngine`, `MoneyApp.runSimulationAsync`, `MoneyApp.safeHTML`, declarative `data-on-*` event delegator)
  - `js/engines/` — 29 pure offline financial/chart/storage/crypto engines (100% `@typedef` JSDoc coverage)
  - `js/ui/` — 18 modular UI sub-controllers decomposed from page controllers
  - `js/workers/` — Off-thread `simulation-worker.js` (`SIMULATE_MONTE_CARLO`, `SIMULATE_STRESS_TEST`)
  - `js/i18n/` — Bilingual Thai/English dictionaries (`th.js`, `en.js`)
- **Persistence:** Browser `localStorage` + IndexedDB adapter (`js/engines/storage-db.js`, Schema v4) + Multi-Profile Partitioning (`profile-partition.js`)
- **Offline / PWA:** Service Worker (`sw.js`) precaching 100% of disk assets + `manifest.json` + vector SVG & raster PNG icons (`icons/icon-192.png`, `icons/icon-512.png`, `icons/apple-touch-icon.png`)
- **Version Automation:** `scripts/bump.mjs`

## Major Components
- **App Shell (`index.html` + `js/app-shell.js` + `js/ui/shell-*.js`):** Navigation tabs, safe-area bottom nav, TH/EN & theme toggles, Cmd+K palette, App Lock PIN, multi-profile manager, rolling snapshots, QR P2P & Google Drive vault sync.
- **Dashboard (`dashboard.html` + `js/dashboard.js` + `js/ui/dashboard-*.js`):** Net Worth KPIs, Financial Health Score, Goals, Historical Trends, Executive Dossier, Monte Carlo (Web Worker), FIRE calculator, and lazy-loaded simulators (`insurance`, `retirement-buckets`, `stress-test`).
- **Rebalance Calculator (`rebalance.html` + `js/rebalance.js` + `js/ui/rebalance-*.js`):** Multi-currency DCA allocation, donut/heatmap charts, glidepath, Thai gold, and foreign tax advisor.
- **Payslip Simulator (`months-slips.html` + `js/months-slips.js`):** Tax Year 2025/2026 SSO presets, 12-month cashflow stream, job-offer comparator, PND.1→Income Tax bridge, and printable payslip.
- **Income Tax Estimation (`tax-calculator-base.html` + `js/tax-calculator-base.js` + `js/ui/tax-*.js`):** Thai PIT brackets, Tax Year 2025/2026 SSO sync, ThaiESG/ThaiESGX, Easy E-Receipt 2.0, E-Filing worksheet, optimizer advisor, tax calendar, and PND.1 bridge receiver.
- **PVD & Severance Tax (`tax-calculator.html` + `js/tax-calculator.js`):** Thai Labor Act severance tiers and Section 48(5) lump-sum tax calculation.
- **Remaining Money (`remaining-money.html` + `js/remaining-money.js` + `js/ui/remaining-*.js`):** Cash flow budget, Sankey/waterfall charts, emergency runway, stress tester, CSV/JSON import/export, templates, and bridges.
- **Debt Payoff Planner (`debt-calculator.html` + `js/debt-calculator.js` + `js/ui/debt-*.js`):** Snowball vs Avalanche, windowed 24-row amortization schedule, mortgage prepayment & refinance tools.

## Essential Development Commands

```bash
# Run full automated test suite (62 suites, 930+ tests incl. headless Chrome E2E & visual regression)
npm test

# Asset budget & Service Worker cache coverage gate
npm run test:budget

# Strict lint & format (Biome, covering js/, scripts/, tests/, sw.js)
npm run lint
npm run format

# Static syntax & 100% engine @typedef contract check
npm run typecheck

# Version bump across HTML, sw.js, README.md, package.json
node scripts/bump.mjs [patch|minor|major|<version>]
```

---

## Detailed Context References
- Architecture & System Design: [`context/architecture.md`](context/architecture.md)
- Coding Conventions & Idioms: [`context/conventions.md`](context/conventions.md)
- Architectural Decisions (ADRs): [`context/decisions.md`](context/decisions.md)
- Active Task State: [`memory/active.md`](memory/active.md)
- Lessons & Quirks: [`memory/lessons.md`](memory/lessons.md)
