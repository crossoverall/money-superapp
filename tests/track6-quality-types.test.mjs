import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT_DIR = process.cwd();

describe('Track 6 — 100% Engine @typedef Coverage, CONTRIBUTING.md & Plan Completion', () => {
  it('ensures 100% of js/engines/*.js modules define @typedef JSDoc contracts', () => {
    const enginesDir = path.join(ROOT_DIR, 'js/engines');
    const files = fs
      .readdirSync(enginesDir)
      .filter((f) => f.endsWith('.js'))
      .sort();
    assert.ok(files.length >= 29, `Expected >= 29 engine files (found ${files.length})`);

    const missing = [];
    for (const file of files) {
      const src = fs.readFileSync(path.join(enginesDir, file), 'utf8');
      if (!src.includes('@typedef')) {
        missing.push(file);
      }
    }
    assert.deepEqual(missing, [], `Engines missing @typedef annotations: ${missing.join(', ')}`);
  });

  it('documents architecture, commands, and zero-dep guidelines in CONTRIBUTING.md', () => {
    const contribPath = path.join(ROOT_DIR, 'CONTRIBUTING.md');
    assert.ok(fs.existsSync(contribPath), 'CONTRIBUTING.md must exist');
    const content = fs.readFileSync(contribPath, 'utf8');
    for (const section of [
      'ADR-001',
      'ADR-002',
      'MoneyApp.EventBus',
      'MoneyApp.loadEngine',
      'scripts/bump.mjs',
      'npm run test:budget',
    ]) {
      assert.ok(content.includes(section), `CONTRIBUTING.md must document ${section}`);
    }
  });

  it('marks all 6 tracks as Shipped in improvement-plan-v2.8.md', () => {
    const plan = fs.readFileSync(path.join(ROOT_DIR, 'docs/archive/improvement-plan-v2.8.md'), 'utf8');
    for (let i = 1; i <= 6; i++) {
      const re = new RegExp(`\\*\\*Track ${i}\\*\\*.*✅ Shipped`);
      assert.ok(re.test(plan), `improvement-plan-v2.8.md must mark Track ${i} as ✅ Shipped`);
    }
  });
});
