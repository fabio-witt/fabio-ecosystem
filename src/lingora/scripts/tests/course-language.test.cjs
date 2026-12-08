// Course explanations in the app language (src/i18n/course/*.ts via course-localize.ts).
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { englishCourses } = load('features/learn/catalog.ts');
const { localizeCourse, localizePrompt } = load('features/learn/course-localize.ts');
const { ru } = load('i18n/course/ru.ts');

const german = englishCourses.find((course) => course.id === 'de');
const russian = localizeCourse(german, ru, 'ru');
const entries = (course) => course.units.flatMap((unit) => [...unit.lessons, ...(unit.reading ? [unit.reading] : [])]);

test('Russian keeps every answer of the German course unchanged', () => {
  const before = entries(german);
  const after = entries(russian);
  assert.equal(after.length, before.length);
  after.forEach((entry, index) => {
    const original = before[index];
    assert.equal(entry.id, original.id);
    assert.deepEqual((entry.examples ?? []).map(([text]) => text), (original.examples ?? []).map(([text]) => text), `${entry.id}: example sentences`);
    entry.ex.forEach((exercise, i) => {
      const source = original.ex[i];
      assert.equal(exercise.type, source.type);
      if (exercise.type === 'choice') {
        assert.equal(exercise.answer, source.answer, `${entry.id} #${i}: answer index`);
        assert.equal(exercise.options.length, source.options.length);
      }
      if (exercise.type === 'build') assert.equal(exercise.answer, source.answer, `${entry.id} #${i}: build answer`);
      if (exercise.audio) assert.equal(exercise.audio, source.audio, `${entry.id} #${i}: audio`);
      if (exercise.accept) assert.deepEqual(exercise.accept, source.accept, `${entry.id} #${i}: accepted answers`);
    });
  });
});

test('Russian explains the German course: rules, titles and questions are translated', () => {
  const lessons = russian.units.flatMap((unit) => unit.lessons).filter((lesson) => lesson.rule);
  const cyrillic = (text) => /[а-яё]/i.test(text);
  const share = (items) => items.filter(cyrillic).length / items.length;
  assert.ok(share(russian.units.map((unit) => unit.title)) > 0.95, 'unit titles');
  // Some titles are German on purpose ("der, die, das", "Am Telefon").
  assert.ok(share(lessons.map((lesson) => lesson.title)) > 0.8, 'lesson titles');
  assert.ok(share(lessons.map((lesson) => lesson.rule)) > 0.95, 'rules');
});

test('course translations keep gaps, arrows and paragraphs', () => {
  const count = (text, pattern) => (text.match(pattern) ?? []).length;
  for (const [english, translated] of Object.entries(ru)) {
    for (const pattern of [/_{3}/g, /→/g, /\n/g]) {
      assert.equal(count(translated, pattern), count(english, pattern), `${english.slice(0, 60)}: ${pattern}`);
    }
  }
});

test('question forms keep the target-language word and translate only the English part', () => {
  assert.equal(localizePrompt('What does “drei” mean?', ru, 'ru').text, 'Что значит «drei»?');
  assert.equal(localizePrompt('How do you say “five”?', ru, 'ru').text, 'Как сказать «пять»?');
  // Unknown text stays as it is.
  assert.equal(localizePrompt('Ich ___ Student.', ru, 'ru').text, 'Ich ___ Student.');
  // Other courses and English are untouched.
  assert.equal(localizeCourse(german, undefined, 'ru'), german);
  assert.equal(localizeCourse(german, ru, 'en'), german);
});

test('Ukrainian explains the German course with the same keys and keeps every answer', () => {
  const { uk } = load('i18n/course/uk.ts');
  assert.deepEqual(Object.keys(uk).sort(), Object.keys(ru).sort());
  const count = (text, pattern) => (text.match(pattern) ?? []).length;
  for (const [english, translated] of Object.entries(uk)) {
    for (const pattern of [/_{3}/g, /→/g, /\n/g]) {
      assert.equal(count(translated, pattern), count(english, pattern), `${english.slice(0, 60)}: ${pattern}`);
    }
  }
  const ukrainian = localizeCourse(german, uk, 'uk');
  const lessons = ukrainian.units.flatMap((unit) => unit.lessons).filter((lesson) => lesson.rule);
  // Ukrainian letters (і, ї, є, ґ) show it is not the Russian text.
  assert.ok(lessons.filter((lesson) => /[іїєґ]/i.test(lesson.rule)).length / lessons.length > 0.9, 'rules');
  entries(ukrainian).forEach((entry, index) => {
    const original = entries(german)[index];
    entry.ex.forEach((exercise, i) => {
      if (exercise.type === 'choice') assert.equal(exercise.answer, original.ex[i].answer);
      if (exercise.type === 'build') assert.equal(exercise.answer, original.ex[i].answer);
    });
  });
  assert.equal(localizePrompt('How do you say “five”?', uk, 'uk').text, 'Як сказати «п’ять»?');
});
