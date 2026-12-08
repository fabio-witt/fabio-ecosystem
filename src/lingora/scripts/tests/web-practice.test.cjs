const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./load.cjs');
const { readWebPracticeXp, webPracticeGems, WEB_PRACTICE_MAX_GEMS } = load('features/game/web-practice.ts');

test('practice XP from the website are read safely', () => {
  assert.equal(readWebPracticeXp(JSON.stringify({ xp: 240, best: {}, streak: 2 })), 240);
  assert.equal(readWebPracticeXp(null), 0);
  assert.equal(readWebPracticeXp('not json'), 0);
  assert.equal(readWebPracticeXp(JSON.stringify({ xp: -5 })), 0);
  assert.equal(readWebPracticeXp(JSON.stringify({ xp: 'lots' })), 0);
});

test('practice XP become gems once, capped per claim', () => {
  assert.deepEqual(webPracticeGems(240), { gems: 24, claimedXp: 240 });
  assert.deepEqual(webPracticeGems(240, 240), { gems: 0, claimedXp: 240 });
  assert.deepEqual(webPracticeGems(300, 240), { gems: 6, claimedXp: 300 });
  assert.equal(webPracticeGems(5000).gems, WEB_PRACTICE_MAX_GEMS);
  // Cleared browser data never takes gems back or resets the claim.
  assert.deepEqual(webPracticeGems(0, 240), { gems: 0, claimedXp: 240 });
});
