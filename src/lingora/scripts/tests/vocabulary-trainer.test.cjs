const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const themes = require('../../src/features/vocabulary/themes.json');

function germanPairs() {
  const { trainerPairs } = load('features/vocabulary/pairs.ts');
  return trainerPairs('de', themes.de.map((topic, index) => ({ ...topic, id: `t${index}` })));
}

test('every German noun in the themes has an article', () => {
  const { germanNoun } = load('features/vocabulary/de-nouns.ts');
  const missing = germanPairs().filter((pair) => /^[A-ZÄÖÜ][^\s?!.]*$/.test(pair.word) && !germanNoun('de', pair.word));
  assert.deepEqual(missing.map((pair) => pair.word), []);
  assert.equal(germanNoun('de', 'Mutter').article, 'die');
  assert.equal(germanNoun('de', 'Mutter').plural, 'Mütter');
  assert.equal(germanNoun('es', 'Mutter'), undefined);
});

test('new words are chosen, known words are typed only with typing on, wrong words come back', () => {
  const { buildRounds, retryOf, ROUND_WORDS } = load('features/vocabulary/trainer-rounds.ts');
  const pairs = germanPairs();
  const now = Date.UTC(2026, 10, 1);
  const fresh = buildRounds(pairs, {}, 'de', { listen: false, speak: false, newLeft: 15, now });
  assert.equal(fresh.length, ROUND_WORDS);
  assert.ok(fresh.every((round) => round.kind === 'choose-meaning' || round.kind === 'choose-word'));
  for (const round of fresh) {
    assert.equal(new Set(round.options.map((o) => o.toLowerCase())).size, round.options.length, 'options unique');
    assert.ok(round.options.includes(round.answers[0]), 'answer offered');
  }
  // Nouns are shown with their article when the word is the answer.
  const noun = fresh.find((round) => round.kind === 'choose-word' && /^(der|die|das) /.test(round.answers[0]));
  if (noun) assert.ok(noun.options.every((o) => o.length > 0));

  const known = Object.fromEntries(pairs.map((pair) => [pair.key, { stage: 2, dueAt: now - 1000 }]));
  // Default: no keyboard – known words are chosen, not typed.
  const tapOnly = buildRounds(pairs, known, 'de', { listen: false, speak: false, newLeft: 0, now });
  assert.ok(tapOnly.every((round) => round.kind !== 'type-word' && round.kind !== 'listen-type'), 'no typing by default');
  const typed = buildRounds(pairs, known, 'de', { listen: false, speak: false, type: true, newLeft: 0, now });
  assert.ok(typed.some((round) => round.kind === 'type-word'), 'known words are typed with typing on');
  assert.ok(typed.some((round) => round.kind === 'article'), 'nouns get der/die/das questions');
  const article = typed.find((round) => round.kind === 'article');
  assert.deepEqual(article.options, ['der', 'die', 'das']);

  const repeat = retryOf(typed.find((round) => round.kind === 'type-word'), pairs, 'de');
  assert.equal(repeat.retry, true);
  assert.equal(repeat.kind, 'type-word');
});

test('the daily limit caps new words', () => {
  const { buildRounds } = load('features/vocabulary/trainer-rounds.ts');
  const pairs = germanPairs();
  const rounds = buildRounds(pairs, {}, 'de', { listen: false, speak: false, newLeft: 3, now: Date.UTC(2026, 10, 1) });
  assert.equal(rounds.length, 3);
});
