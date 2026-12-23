import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT_DIR = process.cwd();

describe('Track 6 (v3.0.1) — Strict Quality Gates, Typecheck & v3.0 Roadmap Completion', () => {
  it('enforces sw.js linting and strict noUnusedVariables overrides in biome.json', () => {
    const biome = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'biome.json'), 'utf8'));
    assert.ok(biome.files.includes.includes('sw.js'), 'biome.json must include sw.js');
    const strictOverride = (biome.overrides || []).find(
      (o) =>
        Array.isArray(o.includes) &&
        o.includes.includes('js/engines/**') &&
        o.includes.includes('sw.js') &&
        o.linter?.rules?.correctness?.noUnusedVariables === 'error',
    );
    assert.ok(
      strictOverride,
      'biome.json must enforce noUnusedVariables: error for engines, workers, scripts, and sw.js',
    );
  });

  it('passes zero-dependency npm run typecheck gate covering engines, ui, and workers', () => {
    const out = execFileSync(process.execPath, [path.join(ROOT_DIR, 'scripts/typecheck.mjs')], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
    });
    assert.ok(out.includes('Typecheck passed'), `Unexpected typecheck output: ${out}`);
  });

  it('keeps .ai/project.md, architecture.md, conventions.md, and active.md refreshed for v3.0', () => {
    const projectMd = fs.readFileSync(path.join(ROOT_DIR, '.ai/project.md'), 'utf8');
    const archMd = fs.readFileSync(path.join(ROOT_DIR, '.ai/context/architecture.md'), 'utf8');
    const activeMd = fs.readFileSync(path.join(ROOT_DIR, '.ai/memory/active.md'), 'utf8');

    assert.ok(projectMd.includes('js/ui/'), '.ai/project.md must document modular js/ui/ layer');
    assert.ok(projectMd.includes('npm run typecheck'), '.ai/project.md must document npm run typecheck');
    assert.ok(archMd.includes('MoneyApp.EventBus'), '.ai/context/architecture.md must document MoneyApp.EventBus');
    assert.ok(archMd.includes("script-src 'self'"), '.ai/context/architecture.md must document strict CSP');
    assert.ok(activeMd.includes('v3.0.1'), '.ai/memory/active.md must reflect v3.0.1 completion');
  });

  it('marks all 6 tracks as Shipped in improvement-plan-v3.0.md', () => {
    const plan = fs.readFileSync(path.join(ROOT_DIR, 'improvement-plan-v3.0.md'), 'utf8');
    for (let i = 1; i <= 6; i++) {
      const re = new RegExp(`\\*\\*Track ${i}\\*\\*.*✅ Shipped`);
      assert.ok(re.test(plan), `improvement-plan-v3.0.md must mark Track ${i} as ✅ Shipped`);
    }
  });
});
