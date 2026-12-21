const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');
const { interleave } = load('features/learn/interleave.ts');

test('rules take turns, due order is kept otherwise', () => {
  const ids = (cards) => cards.map(c => c.entryId + c.n).join(' ');
  const cards = [{ entryId: 'a', n: 1 }, { entryId: 'a', n: 2 }, { entryId: 'a', n: 3 }, { entryId: 'b', n: 1 }, { entryId: 'c', n: 1 }];
  assert.equal(ids(interleave(cards)), 'a1 b1 a2 c1 a3');
  assert.equal(ids(interleave([{ entryId: 'a', n: 1 }, { entryId: 'a', n: 2 }])), 'a1 a2');
  assert.deepEqual(interleave([]), []);
});
