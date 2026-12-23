#!/usr/bin/env node
/**
 * Money Superapp — Zero-Dependency Static Syntax & JSDoc @typedef Contract Gate
 * Verifies:
 *   1. All production JS files (js/**, scripts/**, sw.js) parse cleanly under Node.
 *   2. 100% of js/engines/*.js modules define JSDoc @typedef contracts.
 *   3. jsconfig.json is valid JSON covering engines, ui, and workers.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.isFile() && (entry.name.endsWith('.js') || entry.name.endsWith('.mjs'))) out.push(full);
  }
  return out;
}

const targets = [...walkJs(path.join(ROOT, 'js')), ...walkJs(path.join(ROOT, 'scripts')), path.join(ROOT, 'sw.js')];

for (const file of targets) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
}

const enginesDir = path.join(ROOT, 'js/engines');
const engineFiles = fs
  .readdirSync(enginesDir)
  .filter((f) => f.endsWith('.js'))
  .sort();
const missingTypedef = engineFiles.filter(
  (f) => !fs.readFileSync(path.join(enginesDir, f), 'utf8').includes('@typedef'),
);
if (missingTypedef.length > 0) {
  console.error(`Engines missing @typedef annotations: ${missingTypedef.join(', ')}`);
  process.exit(1);
}

const jsconfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'jsconfig.json'), 'utf8'));
for (const inc of ['js/engines/**/*', 'js/ui/**/*', 'js/workers/**/*']) {
  if (!Array.isArray(jsconfig.include) || !jsconfig.include.includes(inc)) {
    console.error(`jsconfig.json missing include pattern: ${inc}`);
    process.exit(1);
  }
}

console.log(
  `✓ Typecheck passed: ${targets.length} JS/MJS files parsed cleanly, ${engineFiles.length}/${engineFiles.length} engines have @typedef contracts.`,
);
