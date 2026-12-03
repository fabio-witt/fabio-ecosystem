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

test('French conjugation: -er spelling changes, finir, irregular verbs and être verbs', () => {
  const { frenchVerbs, conjugate: fr } = load('features/learn/verbs/fr.ts');
  assert.equal(new Set(frenchVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => fr(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['parler', 'Présent', 0, 'je parle'], ['finir', 'Présent', 3, 'nous finissons'], ['commencer', 'Présent', 3, 'nous commençons'],
    ['manger', 'Imparfait', 0, 'je mangeais'], ['appeler', 'Futur simple', 0, 'j’appellerai'], ['acheter', 'Présent', 0, 'j’achète'],
    ['préférer', 'Présent', 5, 'ils préfèrent'], ['envoyer', 'Futur simple', 0, 'j’enverrai'], ['être', 'Subjonctif présent', 0, 'que je sois'],
    ['aller', 'Passé composé', 0, 'je suis allé(e)'], ['faire', 'Présent', 4, 'vous faites'], ['venir', 'Passé simple', 2, 'il vint'],
    ['prendre', 'Présent', 5, 'ils prennent'], ['conduire', 'Passé composé', 0, 'j’ai conduit'], ['craindre', 'Présent', 3, 'nous craignons'],
    ['ouvrir', 'Passé composé', 2, 'il a ouvert'], ['vouloir', 'Subjonctif présent', 3, 'que nous voulions'], ['devenir', 'Futur simple', 0, 'je deviendrai'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [verb] of frenchVerbs.verbs) {
    for (const tense of fr(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('Italian conjugation: spelling rules, -isc-, strong past and essere verbs', () => {
  const { italianVerbs, conjugate: it } = load('features/learn/verbs/it.ts');
  assert.equal(new Set(italianVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => it(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['parlare', 'Presente', 3, 'parliamo'], ['cercare', 'Futuro semplice', 0, 'cercherò'], ['pagare', 'Presente', 1, 'paghi'],
    ['mangiare', 'Futuro semplice', 0, 'mangerò'], ['finire', 'Presente', 0, 'finisco'], ['prendere', 'Passato remoto', 0, 'presi'],
    ['fare', 'Passato remoto', 1, 'facesti'], ['tradurre', 'Presente', 0, 'traduco'], ['andare', 'Passato prossimo', 0, 'sono andato/a'],
    ['essere', 'Congiuntivo imperfetto', 0, 'che fossi'], ['venire', 'Futuro semplice', 0, 'verrò'], ['leggere', 'Presente', 1, 'leggi'],
    ['aprire', 'Passato prossimo', 0, 'ho aperto'], ['dovere', 'Congiuntivo presente', 0, 'che debba'], ['proporre', 'Presente', 0, 'propongo'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [verb] of italianVerbs.verbs) {
    for (const tense of it(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('Portuguese conjugation: spelling, stem changes, irregular verbs and the future subjunctive', () => {
  const { portugueseVerbs, conjugate: pt } = load('features/learn/verbs/pt.ts');
  assert.equal(new Set(portugueseVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => pt(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['falar', 'Pretérito perfeito', 3, 'falámos'], ['ficar', 'Pretérito perfeito', 0, 'fiquei'], ['começar', 'Presente do conjuntivo', 0, 'que comece'],
    ['conhecer', 'Presente', 0, 'conheço'], ['seguir', 'Presente', 0, 'sigo'], ['dormir', 'Presente', 0, 'durmo'], ['subir', 'Presente', 2, 'sobe'],
    ['construir', 'Presente', 2, 'constrói'], ['sair', 'Pretérito perfeito', 0, 'saí'], ['fazer', 'Futuro do conjuntivo', 0, 'quando fizer'],
    ['ser', 'Imperfeito do conjuntivo', 3, 'se fôssemos'], ['comer', 'Imperfeito do conjuntivo', 3, 'se comêssemos'], ['pôr', 'Presente', 2, 'põe'],
    ['ter', 'Presente', 4, 'têm'], ['vir', 'Pretérito perfeito', 2, 'veio'], ['escrever', 'Mais-que-perfeito', 0, 'tinha escrito'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [verb] of portugueseVerbs.verbs) {
    for (const tense of pt(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('German conjugation: weak, strong, mixed, separable and reflexive verbs', () => {
  const { germanVerbs, conjugate: de } = load('features/learn/verbs/de.ts');
  assert.equal(new Set(germanVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => de(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['machen', 'Präteritum', 0, 'ich machte'], ['arbeiten', 'Präsens', 1, 'du arbeitest'], ['geben', 'Präsens', 2, 'er gibt'],
    ['fahren', 'Perfekt', 0, 'ich bin gefahren'], ['anfangen', 'Präsens', 0, 'ich fange an'], ['anfangen', 'Perfekt', 0, 'ich habe angefangen'],
    ['sich freuen', 'Präsens', 1, 'du freust dich'], ['wandern', 'Präsens', 0, 'ich wandere'], ['halten', 'Präsens', 1, 'du hältst'],
    ['einladen', 'Präsens', 1, 'du lädst ein'], ['studieren', 'Perfekt', 0, 'ich habe studiert'], ['verstehen', 'Perfekt', 0, 'ich habe verstanden'],
    ['denken', 'Präteritum', 0, 'ich dachte'], ['kommen', 'Konjunktiv II', 0, 'ich käme'], ['sein', 'Konjunktiv I', 2, 'er sei'],
    ['rechnen', 'Präsens', 2, 'er rechnet'], ['lesen', 'Imperativ', 0, 'lies!'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [verb] of germanVerbs.verbs) {
    for (const tense of de(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('English and Dutch conjugation', () => {
  const { englishVerbs, conjugate: en } = load('features/learn/verbs/en.ts');
  const { dutchVerbs, conjugate: nl } = load('features/learn/verbs/nl.ts');
  for (const book of [englishVerbs, dutchVerbs]) assert.equal(new Set(book.verbs.map(([verb]) => verb)).size, 200);
  const get = (fn, verb, tense, person) => fn(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    [en, 'stop', 'Past simple', 0, 'I stopped'], [en, 'try', 'Present simple', 2, 'he tries'], [en, 'go', 'Present perfect', 2, 'he has gone'],
    [en, 'make', 'Present continuous', 0, 'I am making'], [en, 'be', 'Past simple', 1, 'you were'],
    [nl, 'maken', 'Verleden tijd', 0, 'ik maakte'], [nl, 'wonen', 'Voltooid tegenwoordige tijd', 0, 'ik heb gewoond'], [nl, 'leven', 'Verleden tijd', 0, 'ik leefde'],
    [nl, 'gaan', 'Tegenwoordige tijd', 1, 'jij gaat'], [nl, 'opbellen', 'Tegenwoordige tijd', 0, 'ik bel op'], [nl, 'opbellen', 'Voltooid tegenwoordige tijd', 0, 'ik heb opgebeld'],
    [nl, 'studeren', 'Tegenwoordige tijd', 0, 'ik studeer'], [nl, 'zeggen', 'Tegenwoordige tijd', 0, 'ik zeg'], [nl, 'komen', 'Voltooid tegenwoordige tijd', 2, 'hij is gekomen'],
  ];
  for (const [fn, verb, tense, person, expected] of cases) assert.equal(get(fn, verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [book, fn] of [[englishVerbs, en], [dutchVerbs, nl]]) {
    for (const [verb] of book.verbs) for (const tense of fn(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('Catalan and Swedish conjugation', () => {
  const { catalanVerbs, conjugate: ca } = load('features/learn/verbs/ca.ts');
  const { swedishVerbs, conjugate: sv } = load('features/learn/verbs/sv.ts');
  for (const book of [catalanVerbs, swedishVerbs]) assert.equal(new Set(book.verbs.map(([verb]) => verb)).size, 200);
  const get = (fn, verb, tense, person) => fn(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    [ca, 'parlar', 'Passat perifràstic', 0, 'vaig parlar'], [ca, 'servir', 'Present', 0, 'serveixo'], [ca, 'dormir', 'Present', 2, 'dorm'],
    [ca, 'tenir', 'Present de subjuntiu', 0, 'que tingui'], [ca, 'fer', 'Imperfet', 3, 'fèiem'], [ca, 'menjar', 'Present', 3, 'mengem'],
    [ca, 'tocar', 'Present de subjuntiu', 0, 'que toqui'], [ca, 'construir', 'Present', 3, 'construïm'], [ca, 'aprendre', 'Present', 2, 'aprèn'],
    [ca, 'llevar-se', 'Present', 0, 'em llevo'], [ca, 'obrir', 'Present', 1, 'obres'],
    [sv, 'tala', 'Preteritum', 0, 'talade'], [sv, 'köpa', 'Perfekt', 0, 'har köpt'], [sv, 'bo', 'Preteritum', 0, 'bodde'],
    [sv, 'skriva', 'Perfekt', 0, 'har skrivit'], [sv, 'använda', 'Perfekt', 0, 'har använt'], [sv, 'ställa', 'Preteritum', 0, 'ställde'],
  ];
  for (const [fn, verb, tense, person, expected] of cases) assert.equal(get(fn, verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [book, fn] of [[catalanVerbs, ca], [swedishVerbs, sv]]) {
    for (const [verb] of book.verbs) for (const tense of fn(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('Turkish conjugation follows vowel harmony and the aorist exceptions', () => {
  const { turkishVerbs, conjugate: tr } = load('features/learn/verbs/tr.ts');
  assert.equal(new Set(turkishVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => tr(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['gelmek', 'Şimdiki zaman', 0, 'geliyorum'], ['okumak', 'Şimdiki zaman', 3, 'okuyoruz'], ['gitmek', 'Şimdiki zaman', 0, 'gidiyorum'],
    ['yapmak', 'Görülen geçmiş zaman', 0, 'yaptım'], ['gelmek', 'Geniş zaman', 2, 'gelir'], ['yapmak', 'Geniş zaman', 2, 'yapar'],
    ['almak', 'Geniş zaman', 2, 'alır'], ['gelmek', 'Gelecek zaman', 0, 'geleceğim'], ['yemek', 'Şimdiki zaman', 0, 'yiyorum'],
    ['yemek', 'Gelecek zaman', 0, 'yiyeceğim'], ['görmek', 'Duyulan geçmiş zaman', 2, 'görmüş'], ['yardım etmek', 'Şimdiki zaman', 0, 'yardım ediyorum'],
    ['gelmek', 'Geniş zaman (olumsuz)', 0, 'gelmem'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
});

test('Russian verbs come in aspect pairs with all forms', () => {
  const { russianVerbs, conjugate: ru } = load('features/learn/verbs/ru.ts');
  assert.equal(new Set(russianVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => ru(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['говорить', 'Настоящее время', 2, 'говорит'], ['сказать', 'Будущее время', 0, 'скажу'], ['идти', 'Прошедшее время', 1, 'шла'],
    ['учиться', 'Настоящее время', 4, 'учитесь'], ['читать', 'Будущее время', 0, 'буду читать'], ['хотеть', 'Настоящее время', 3, 'хотим'],
    ['вернуться', 'Повелительное наклонение', 1, 'вернитесь!'], ['дать', 'Будущее время', 2, 'даст'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [verb] of russianVerbs.verbs) for (const tense of ru(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
});

test('Polish verbs come in aspect pairs with gendered past forms', () => {
  const { polishVerbs, conjugate: pl } = load('features/learn/verbs/pl.ts');
  assert.equal(new Set(polishVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => pl(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['czytać', 'Czas teraźniejszy', 2, 'czyta'], ['mieć', 'Czas przeszły', 5, 'mieli / miały'], ['iść', 'Czas przeszły', 2, 'szedł / szła / szło'],
    ['uczyć się', 'Czas teraźniejszy', 3, 'uczymy się'], ['wziąć', 'Czas przyszły prosty', 0, 'wezmę'], ['być', 'Czas teraźniejszy', 2, 'jest'],
    ['czytać', 'Czas przyszły złożony', 0, 'będę czytać'], ['zacząć', 'Tryb rozkazujący', 2, 'zacznijcie!'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [verb] of polishVerbs.verbs) for (const tense of pl(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
});

test('Japanese verbs: godan, ichidan and irregular forms', () => {
  const { japaneseVerbs, conjugate: ja } = load('features/learn/verbs/ja.ts');
  assert.equal(new Set(japaneseVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, row) => ja(verb).tenses.find((item) => item.name === tense).rows[row][1];
  assert.equal(get('いく', 'Past', 2), 'いった (itta)');
  assert.equal(get('たべる', 'Present (non-past)', 0), 'たべます (tabemasu)');
  assert.equal(get('する', 'Potential', 0), 'できる (dekiru)');
  assert.equal(get('よむ', '-te form', 0), 'よんで (yonde)');
  assert.equal(get('まつ', 'Present (non-past)', 0), 'まちます (machimasu)');
  assert.equal(get('くる', 'Present (non-past)', 3), 'こない (konai)');
});

test('Greek verbs: moving stress, aorist and dependent forms', () => {
  const { greekVerbs, conjugate: el } = load('features/learn/verbs/el.ts');
  assert.equal(new Set(greekVerbs.verbs.map(([verb]) => verb)).size, 200);
  const get = (verb, tense, person) => el(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    ['γράφω', 'Αόριστος', 3, 'γράψαμε'], ['γράφω', 'Παρατατικός', 0, 'έγραφα'], ['αγαπάω', 'Αόριστος', 3, 'αγαπήσαμε'],
    ['μπορώ', 'Ενεστώτας', 1, 'μπορείς'], ['έρχομαι', 'Ενεστώτας', 3, 'ερχόμαστε'], ['λέω', 'Μέλλοντας στιγμιαίος', 0, 'θα πω'],
    ['τρώω', 'Παρατατικός', 3, 'τρώγαμε'], ['σκέφτομαι', 'Αόριστος', 3, 'σκεφτήκαμε'], ['βλέπω', 'Παρακείμενος', 0, 'έχω δει'],
  ];
  for (const [verb, tense, person, expected] of cases) assert.equal(get(verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [verb] of greekVerbs.verbs) for (const tense of el(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
});

test('Arabic verbs: sound, hollow, defective, doubled and derived forms', () => {
  const { arabicVerbs, conjugate: ar } = load('features/learn/verbs/ar.ts');
  assert.equal(new Set(arabicVerbs.verbs.map(([verb]) => verb)).size, 200);
  const form = (verb, tense, person) => ar(verb).tenses.find((item) => item.name.startsWith(tense)).rows[person][1].split(' (')[0];
  assert.equal(form('كَتَبَ', 'الماضي', 0), 'كَتَبْتُ');
  assert.equal(form('قالَ', 'الماضي', 0), 'قُلْتُ');
  assert.equal(form('قالَ', 'النفي في الماضي', 3), 'لَمْ يَقُلْ');
  assert.equal(form('مَشَى', 'المضارع (', 7), 'يَمْشُونَ');
  assert.equal(form('أَكَلَ', 'الأمر', 0), 'كُلْ');
  assert.equal(form('كَتَبَ', 'الأمر', 0), 'اُكْتُبْ');
  for (const [verb] of arabicVerbs.verbs) for (const tense of ar(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
});

test('Norwegian, Croatian, Latin and Swiss German conjugation', () => {
  const { norwegianVerbs, conjugate: no } = load('features/learn/verbs/no.ts');
  const { croatianVerbs, conjugate: hr } = load('features/learn/verbs/hr.ts');
  const { latinVerbs, conjugate: la } = load('features/learn/verbs/la.ts');
  const { swissGermanVerbs, conjugate: gsw } = load('features/learn/verbs/gsw.ts');
  const books = [[norwegianVerbs, no], [croatianVerbs, hr], [latinVerbs, la], [swissGermanVerbs, gsw]];
  for (const [book] of books) assert.equal(new Set(book.verbs.map(([verb]) => verb)).size, 200);
  const get = (fn, verb, tense, person) => fn(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    [no, 'snakke', 'Preteritum', 0, 'snakket'], [no, 'lese', 'Perfektum', 0, 'har lest'], [no, 'bo', 'Preteritum', 0, 'bodde'],
    [no, 'kjenne', 'Preteritum', 0, 'kjente'], [no, 'skrive', 'Perfektum', 0, 'har skrevet'], [no, 'åpne', 'Imperativ', 0, 'Åpne!'],
    [hr, 'raditi', 'Prezent', 0, 'radim'], [hr, 'pisati', 'Prezent', 5, 'pišu'], [hr, 'živjeti', 'Perfekt', 0, 'živio / živjela sam'],
    [hr, 'reći', 'Imperativ', 0, 'kaži!'], [hr, 'raditi', 'Futur I.', 0, 'radit ću'], [hr, 'zvati se', 'Prezent', 0, 'zovem se'],
    [la, 'amo', 'Coniunctivus praesentis', 0, 'amem'], [la, 'capio', 'Praesens', 5, 'capiunt'], [la, 'rego', 'Futurum I', 1, 'reges'],
    [la, 'loquor', 'Praesens', 0, 'loquor'], [la, 'hortor', 'Perfectum', 3, 'hortati sumus'], [la, 'sum', 'Futurum I', 5, 'erunt'],
    [la, 'possum', 'Praesens', 1, 'potes'], [la, 'fero', 'Praesens', 2, 'fert'],
    [gsw, 'mache', 'Präsens', 3, 'mached'], [gsw, 'gaa', 'Perfekt', 0, 'bi gange'], [gsw, 'aafange', 'Präsens', 0, 'fange aa'],
    [gsw, 'choo', 'Konjunktiv II', 0, 'chäm'],
  ];
  for (const [fn, verb, tense, person, expected] of cases) assert.equal(get(fn, verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [book, fn] of books) {
    for (const [verb] of book.verbs) for (const tense of fn(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('Slovak and Yiddish conjugation', () => {
  const { slovakVerbs, conjugate: sk } = load('features/learn/verbs/sk.ts');
  const { yiddishVerbs, conjugate: yi } = load('features/learn/verbs/yi.ts');
  const books = [[slovakVerbs, sk], [yiddishVerbs, yi]];
  for (const [book] of books) assert.equal(new Set(book.verbs.map(([verb]) => verb)).size, 200);
  const get = (fn, verb, tense, person) => fn(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    [sk, 'robiť', 'Prítomný čas', 0, 'robím'], [sk, 'robiť', 'Prítomný čas', 5, 'robia'], [sk, 'robiť', 'Budúci čas', 0, 'budem robiť'],
    [yi, 'redn', 'Present', 2, 'redt'], [yi, 'esn', 'Past', 0, 'hob gegesn'], [yi, 'kumen', 'Past', 0, 'bin gekumen'],
    [yi, 'onheybn', 'Present', 0, 'heyb on'], [yi, 'zikh lernen', 'Present', 0, 'lern zikh'], [yi, 'zayn', 'Future', 0, 'vel zayn'],
  ];
  for (const [fn, verb, tense, person, expected] of cases) assert.equal(get(fn, verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [book, fn] of books) {
    for (const [verb] of book.verbs) for (const tense of fn(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});

test('Romansh, Welsh and Irish conjugation', () => {
  const { romanshVerbs, conjugate: rm } = load('features/learn/verbs/rm.ts');
  const { welshVerbs, conjugate: cy } = load('features/learn/verbs/cy.ts');
  const { irishVerbs, conjugate: ga } = load('features/learn/verbs/ga.ts');
  const books = [[romanshVerbs, rm], [welshVerbs, cy], [irishVerbs, ga]];
  for (const [book] of books) assert.equal(new Set(book.verbs.map(([verb]) => verb)).size, 200);
  const get = (fn, verb, tense, person) => fn(verb).tenses.find((item) => item.name === tense).rows[person][1];
  const cases = [
    [rm, 'lavurar', 'Preschent', 3, 'lavurain'], [rm, 'vender', 'Preschent', 3, 'vendain'], [rm, 'partir', 'Preschent', 3, 'partin'],
    [rm, 'lavurar', 'Imperfect', 0, 'lavurava'], [rm, 'lavurar', 'Cundiziunal', 0, 'lavurass'], [rm, 'lavurar', 'Conjunctiv', 2, 'lavuria'],
    [rm, 'esser', 'Preschent', 5, 'èn'], [rm, 'ir', 'Preschent', 0, 'vom'], [rm, 'lavurar', 'Imperativ', 1, 'lavurai!'],
    [cy, 'mynd', 'Presennol', 0, 'dw i’n mynd'], [cy, 'mynd', 'Gorffennol cryno', 0, 'es i'], [cy, 'prynu', 'Gorffennol cryno', 0, 'prynes i'],
    [cy, 'gweld', 'Gorffennol gyda gwneud', 0, 'wnes i weld'], [cy, 'mynd', 'Dyfodol', 0, 'bydda i’n mynd'], [cy, 'eistedd', 'Gorchmynnol', 1, 'eisteddwch!'],
    [ga, 'ól', 'Aimsir láithreach', 0, 'ólaim'], [ga, 'bris', 'Aimsir láithreach', 2, 'briseann sé / sí'], [ga, 'ól', 'Aimsir chaite', 0, "d'ól mé"],
    [ga, 'fan', 'Aimsir chaite', 2, "d'fhan sé / sí"], [ga, 'cuir', 'Aimsir fháistineach', 2, 'cuirfidh sé / sí'], [ga, 'dún', 'Aimsir fháistineach', 5, 'dúnfaidh siad'],
    [ga, 'ceannaigh', 'Aimsir láithreach', 0, 'ceannaím'], [ga, 'bí', 'Aimsir fháistineach', 0, 'beidh mé'], [ga, 'ith', 'Ag + ainm briathartha', 0, 'tá mé ag ithe'],
  ];
  for (const [fn, verb, tense, person, expected] of cases) assert.equal(get(fn, verb, tense, person), expected, `${verb} ${tense} ${person}`);
  for (const [book, fn] of books) {
    for (const [verb] of book.verbs) for (const tense of fn(verb).tenses) for (const [, value] of tense.rows) assert.ok(value && !value.includes('undefined'), `${verb} ${tense.name}`);
  }
});
