# Contributing to Money Superapp

Thank you for contributing to **Money Superapp** — a zero-build, offline-first personal finance toolkit for Thailand.

## Core Architectural Rules

1. **Zero Runtime Dependencies (ADR-001):** Never add runtime packages to `package.json`. Only dev tooling (`@biomejs/biome`) is permitted.
2. **Offline-First & Dual Mode (ADR-002):** Every tool must work both standalone (including over `file://`) and inside the `index.html` iframe shell with full Service Worker offline caching (`sw.js`).
3. **100% Client-Side Privacy:** Financial calculations and storage remain strictly on-device (`localStorage` / `IndexedDB`). Never send user data to third-party endpoints.
4. **Explicit Cross-Tool Bridges (ADR-004):** Route cross-tool hand-offs through `MoneyApp.Bridge` and cross-frame messaging through `MoneyApp.EventBus` (never wildcard `postMessage(..., '*')`).
5. **100% TH/EN Bilingual Parity:** Every user-visible string, placeholder, aria-label, and dynamic toast must define symmetric `th` and `en` entries. English mode must render **0 Thai characters**.

## Project Layout

- `*.html` — App shell (`index.html`) + 7 standalone financial tools.
- `css/theme.css` — Unified Sage & Emerald design tokens and shared UI components.
- `js/shared.js` — Core utilities (`MoneyApp.loadEngine`, `MoneyApp.EventBus`, `MoneyApp.runSimulationAsync`, `MoneyApp.toast`, `MoneyApp.confirm`, `MoneyApp.prompt`, `MoneyApp.GLOSSARY`).
- `js/engines/*.js` — Pure, zero-dependency calculation & storage engines (100% `@typedef` JSDoc annotated). Every engine must be cached in `sw.js` `ASSETS_TO_CACHE`.
- `js/ui/*.js` — Extracted shell/tool UI subsystems (e.g., `dashboard-export.js`, `shell-storage-health.js`).
- `js/workers/simulation-worker.js` — Web Worker for heavy Monte Carlo simulations on `http(s):`.
- `tests/*.test.mjs` — Node native test suites (unit, fuzz, E2E, visual regression, bilingual parity, security, asset budget).

## Adding or Modifying an Engine

1. Create `js/engines/<name>.js` wrapped in an IIFE exposing `global.MoneyApp.<Name>` with `@typedef` JSDoc contracts.
2. Register `'./js/engines/<name>.js'` in `sw.js` `ASSETS_TO_CACHE`.
3. Only add `<script src="js/engines/<name>.js">` to the HTML pages that actually require it (or load lazily via `MoneyApp.loadEngine('<name>')`).
4. Add unit tests (and fuzz tests for math engines) under `tests/`.

## Development & Verification Commands

```bash
npm run dev          # Local HTTP server for PWA & Worker testing
npm run format       # Format with Biome
npm run lint         # Check formatting & lint rules (must be 0 errors/warnings)
npm test             # Full suite (uses --test-concurrency=4 for Chrome stability)
npm run test:budget  # Asset budget & zero-dependency gate
npm run test:e2e     # End-to-end multi-journey Chrome tests
npm run test:visual  # Visual layout invariant checks
```

## Versioning & Commits

Never manually edit version strings across HTML/SW files. Use the synchronized bumper:

```bash
node scripts/bump.mjs patch   # or minor / major
```

Pre-commit hooks enforce `npm run lint && npm test`. Always keep the repo green before committing.
