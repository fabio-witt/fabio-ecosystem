const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { spanishVerbs, conjugate } = load('features/learn/verbs/es.ts');
const { learnedVerbs } = load('features/learn/verbs/index.ts');
const { courses } = load('features/learn/catalog.ts');

const form = (verb, tense, person) => conjugate(verb).tenses.find((item) => item.name === tense).rows[person][1];

test('the Spanish list has 200 different verbs with a meaning', () => {
  const names = spanishVerbs.verbs.map(([verb]) => verb);
  assert.equal(names.length, 200);
  assert.equal(new Set(names).size, 200);
  for (const [verb, meaning] of spanishVerbs.verbs) assert.ok(meaning, `${verb} has no meaning`);
});

test('Spanish conjugation: regular, stem-changing, spelling and irregular verbs', () => {
  const cases = [
    ['hablar', 'Presente', 4, 'habláis'], ['comer', 'Pretérito indefinido', 5, 'comieron'],
    ['vivir', 'Imperfecto de subjuntivo', 3, 'viviéramos'], ['pensar', 'Presente', 0, 'pienso'],
    ['dormir', 'Pretérito indefinido', 2, 'durmió'], ['pedir', 'Presente de subjuntivo', 3, 'pidamos'],
    ['buscar', 'Pretérito indefinido', 0, 'busqué'], ['empezar', 'Presente de subjuntivo', 0, 'empiece'],
    ['conocer', 'Presente', 0, 'conozco'], ['construir', 'Presente', 2, 'construye'],
    ['tener', 'Futuro', 0, 'tendré'], ['hacer', 'Pretérito indefinido', 2, 'hizo'],
    ['ir', 'Pretérito imperfecto', 3, 'íbamos'], ['ser', 'Presente de subjuntivo', 0, 'sea'],
    ['decir', 'Pretérito perfecto', 0, 'he dicho'], ['leer', 'Pretérito indefinido', 5, 'leyeron'],
    ['seguir', 'Presente', 0, 'sigo'], ['jugar', 'Presente', 0, 'juego'], ['enviar', 'Presente', 0, 'envío'],
    ['mantener', 'Pretérito indefinido', 0, 'mantuve'], ['oír', 'Presente de subjuntivo', 3, 'oigamos'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(form(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  assert.equal(conjugate('volver').extra.find(([label]) => label === 'Participio')[1], 'vuelto');
  assert.equal(conjugate('mantener').tenses.find((item) => item.name === 'Imperativo').rows[0][1], '¡mantén!');
});

test('every Spanish verb conjugates without empty forms', () => {
  for (const [verb] of spanishVerbs.verbs) {
    for (const tense of conjugate(verb).tenses) {
      for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
    }
  }
});

test('verbs met in finished lessons count as learned', () => {
  const spanish = courses.find((course) => course.id === 'es');
  const scores = Object.fromEntries(spanish.units.flatMap((unit) => unit.lessons).slice(0, 15).map((lesson) => [lesson.id, 100]));
  const learned = learnedVerbs(spanish, scores);
  assert.ok(learned.has('ser') || learned.has('estar') || learned.has('tener'), 'early lessons teach basic verbs');
  assert.equal(learnedVerbs(spanish, {}).size, 0);
});
