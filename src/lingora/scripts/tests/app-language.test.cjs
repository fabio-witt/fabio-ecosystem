// App languages (src/i18n/*.ts): Arabic and Ukrainian cover the same texts and keep every placeholder.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { uk } = load('i18n/uk.ts');
const { ar } = load('i18n/ar.ts');
const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(',');

test('Arabic translates every text that Ukrainian has', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(uk).sort());
});

test('Arabic keeps placeholders and line breaks', () => {
  for (const [english, arabic] of Object.entries(ar)) {
    assert.ok(arabic.trim(), `${english}: empty`);
    assert.equal(placeholders(arabic), placeholders(english), english);
    assert.equal((arabic.match(/\n/g) ?? []).length, (english.match(/\n/g) ?? []).length, english);
  }
});

test('Arabic texts are written in Arabic script', () => {
  const values = Object.values(ar);
  const arabic = values.filter((text) => /[؀-ۿ]/.test(text));
  assert.ok(arabic.length / values.length > 0.9);
  assert.equal(ar['Next lesson'], 'الدرس التالي');
});
