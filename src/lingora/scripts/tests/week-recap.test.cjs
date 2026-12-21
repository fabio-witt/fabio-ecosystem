const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');
const { weekRecap } = load('features/learn/week-recap-logic.ts');

test('week recap counts the last 7 days only', () => {
  const now = Date.parse('2026-12-21T12:00:00Z');
  const rows = [
    { entry_id: 'de1', correct: true, created_at: '2026-12-21T10:00:00Z' },
    { entry_id: 'de1', correct: false, created_at: '2026-12-20T10:00:00Z' },
    { entry_id: 'de2', correct: true, created_at: '2026-12-15T10:00:00Z' },
    { entry_id: 'de3', correct: true, created_at: '2026-12-10T10:00:00Z' },
  ];
  assert.deepEqual(weekRecap(rows, now), { answers: 3, correctPercent: 67, days: 3, rules: 2 });
  assert.deepEqual(weekRecap([], now), { answers: 0, correctPercent: 0, days: 0, rules: 0 });
});
