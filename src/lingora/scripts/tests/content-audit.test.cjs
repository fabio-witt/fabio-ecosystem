// Runs the content audit: no lesson may have a broken answer index, an empty
// option or the right answer twice among its options.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

test('content audit finds no broken questions', () => {
  const script = path.join(__dirname, '../audit/content-audit.cjs');
  try {
    execFileSync(process.execPath, [script], { stdio: 'pipe' });
  } catch (error) {
    assert.fail(`content audit failed:\n${error.stdout}`);
  }
});
