const test = require('node:test');
const assert = require('node:assert/strict');
const { load, migrationsText } = require('./load.cjs');

const { courses, cefrLevels, levelForUnit, entriesForUnit } = load('features/learn/catalog.ts');
const { examQuestions, courseLevels, examId, EXAM_QUESTIONS, wordStations, unitWordsFor } = load('features/learn/exams.ts');
const { buildQuestions, coursePairs, seededRandom } = load('features/game/quiz.ts');
const { recommendStarter } = load('features/onboarding/recommendation.ts');
const { sortThemesForGoal } = load('features/onboarding/goals.ts');

test('every reading story is in its course, at its level, with the answer in the text', () => {
  const { shelfStories } = load('features/learn/content/shelf-stories.ts');
  const sql = migrationsText();
  let count = 0;
  for (const [id, stories] of Object.entries(shelfStories)) {
    const course = courses.find((item) => item.id === id);
    for (const { level, reading } of stories) {
      count++;
      const index = course.units.findIndex((unit) => unit.reading?.id === reading.id);
      assert.ok(index >= 0, `${reading.id} is missing`);
      assert.equal(levelForUnit(course, index), level, `${reading.id}: level`);
      assert.ok(course.units[index].lessons.length, `${reading.id}: belongs to a unit with lessons`);
      assert.ok(sql.includes(`('${reading.id}', '${id}')`), `${reading.id} is not in a migration`);
      for (const exercise of reading.ex) {
        if (exercise.type === 'choice') assert.ok(reading.text.includes(exercise.explain.split(' = ')[0]), `${reading.id}: ${exercise.explain}`);
      }
    }
  }
  assert.ok(count >= 126);
});

test('the alphabet page ends with a short, fair quiz', () => {
  const { practiceSet } = load('features/learn/practice-set.ts');
  let lessons = 0;
  for (const course of courses) for (const lesson of course.units.flatMap((unit) => unit.lessons)) {
    if (!lesson.alphabet || lesson.ex.length) continue;
    lessons++;
    const quiz = practiceSet(lesson, { gentle: true, course });
    assert.ok(quiz.length >= 4 && quiz.length <= 6, `${lesson.id}: ${quiz.length} questions`);
    for (const { exercise } of quiz) {
      if (exercise.type === 'choice') {
        assert.equal(new Set(exercise.options).size, exercise.options.length, `${lesson.id}: ${exercise.prompt} has the same option twice`);
        assert.ok(exercise.options[exercise.answer], `${lesson.id}: ${exercise.prompt} has no answer`);
      } else {
        assert.equal(new Set(exercise.pairs.map(([word]) => word)).size, exercise.pairs.length);
        assert.equal(new Set(exercise.pairs.map(([, meaning]) => meaning)).size, exercise.pairs.length);
      }
    }
    assert.deepEqual(practiceSet(lesson, { gentle: true, course }), quiz, `${lesson.id}: the quiz must be the same every time`);
  }
  assert.ok(lessons >= 140);
});

test('questions about the meaning do not contain pronunciation notes', () => {
  const { bareMeaning } = load('features/learn/meaning.ts');
  assert.equal(bareMeaning('jamón', 'ham: j like a strong h', 'es-start1'), 'ham');
  assert.equal(bareMeaning('вода', 'vada: water', 'ru-start1'), 'water');
  assert.equal(bareMeaning('你好！', 'Mandarin: nǐ hǎo · Cantonese: nei5 hou2', 'zh4'), 'Mandarin: nǐ hǎo · Cantonese: nei5 hou2');
  assert.equal(bareMeaning('Let’s meet this arvo.', 'Australian: this afternoon', 'en-var1'), 'Australian: this afternoon');
});

test('every full course starts with an A1 alphabet lesson without exercises', () => {
  // Short starter and dialect courses begin directly with greetings.
  for (const course of courses.filter((item) => !item.starter)) {
    const first = course.units[0];
    assert.equal(levelForUnit(course, 0), 'A1', `${course.id}: first unit must be A1`);
    const lesson = first.lessons[0];
    assert.ok(lesson.alphabet?.length > 15, `${course.id}: first lesson must be the alphabet`);
    assert.equal(lesson.ex.length, 0, `${course.id}: the alphabet has no quiz`);
  }
});

test('units go from easy to hard (CEFR levels never go down)', () => {
  for (const course of courses) {
    let previous = 0;
    course.units.forEach((_, index) => {
      const level = cefrLevels.indexOf(levelForUnit(course, index));
      assert.ok(level >= previous, `${course.id} unit ${index + 1} goes back to an easier level`);
      previous = level;
    });
  }
});

test('lesson ids are unique across all courses', () => {
  const seen = new Set();
  for (const course of courses) for (const unit of course.units) for (const entry of entriesForUnit(unit)) {
    assert.ok(!seen.has(entry.id), `duplicate id ${entry.id}`);
    seen.add(entry.id);
  }
});

test('every level exam has enough questions and is registered on the server', () => {
  const sql = migrationsText();
  for (const course of courses) {
    for (const level of courseLevels(course)) {
      const questions = examQuestions(course, level, 42);
      assert.ok(questions.length >= 12, `${course.id} ${level}: only ${questions.length} exam questions`);
      assert.ok(questions.length <= EXAM_QUESTIONS);
      assert.ok(questions.every((q) => q.exercise.type !== 'writing'), 'writing tasks cannot be scored');
      assert.ok(sql.includes(`'${examId(course.id, level)}'`), `${examId(course.id, level)} missing in migrations`);
    }
  }
});

test('exams are the same for the same seed and change between attempts', () => {
  const course = courses.find((item) => item.id === 'es');
  const a = examQuestions(course, 'A1', 7).map((q) => q.exercise.prompt).join('|');
  const b = examQuestions(course, 'A1', 7).map((q) => q.exercise.prompt).join('|');
  const c = examQuestions(course, 'A1', 8).map((q) => q.exercise.prompt).join('|');
  assert.equal(a, b);
  assert.notEqual(a, c);
});

test('word stations have enough translated words for the trainer', () => {
  for (const course of courses) {
    for (const [unit, topic] of wordStations(course)) {
      const translated = topic.words.filter(([word, meaning]) => meaning && meaning !== word);
      assert.ok(translated.length >= 4, `${course.id} unit ${unit}: station "${topic.title}" has too few words`);
    }
  }
});

test('quiz questions always contain the right answer exactly once', () => {
  for (const course of courses) {
    const pairs = coursePairs(course);
    if (pairs.length < 4) continue;
    for (const question of buildQuestions(pairs, 10, 3)) {
      assert.equal(question.options.filter((option) => option === question.answer).length, 1, `${course.id}: ${question.pair.word}`);
    }
  }
});

test('the seeded random generator is deterministic and stays between 0 and 1', () => {
  const a = seededRandom(5); const b = seededRandom(5);
  for (let i = 0; i < 100; i++) {
    const x = a();
    assert.equal(x, b());
    assert.ok(x >= 0 && x < 1);
  }
});

test('learning languages map to the right course', () => {
  assert.equal(recommendStarter({ name: 'Indonesian', language_code: 'id' }, 'A1')?.course.id, 'id');
  assert.equal(recommendStarter({ name: 'Swiss German' }, 'A1')?.course.id, 'gsw');
  assert.equal(recommendStarter({ name: 'Croatian', language_code: 'sh' }, 'A1')?.course.id, 'sh');
  assert.equal(recommendStarter({ name: 'Arabic', language_code: 'ar' }, 'A1')?.course.id, 'ar');
  assert.equal(recommendStarter({ name: 'Japanese', language_code: 'ja' }, 'A1')?.course.id, 'ja');
  assert.equal(recommendStarter({ name: 'Hindi', language_code: 'hi' }, 'A1')?.course.id, 'hi');
  assert.equal(recommendStarter({ name: 'Klingon', language_code: 'tlh' }, 'A1'), undefined);
});

test('a learning goal moves matching vocabulary themes to the front', () => {
  const themes = [{ title: 'Food' }, { title: 'Work and office' }, { title: 'Travel and transport' }];
  assert.equal(sortThemesForGoal(themes, 'Travel')[0].title, 'Travel and transport');
  assert.equal(sortThemesForGoal(themes, null)[0].title, 'Food');
});

test('FSRS spaces reviews further apart after each success and resets after a lapse', () => {
  const { fsrsReview } = load('features/learn/fsrs.ts');
  const day = 86_400_000;
  let now = 0;
  let card = fsrsReview(undefined, true, now);
  const intervals = [card.days];
  for (let i = 0; i < 5; i++) {
    now += card.days * day;
    card = fsrsReview(card, true, now);
    intervals.push(card.days);
  }
  for (let i = 1; i < intervals.length; i++) assert.ok(intervals[i] >= intervals[i - 1], `intervals shrink: ${intervals}`);
  assert.ok(intervals[intervals.length - 1] > 30, `long-term interval too short: ${intervals}`);
  const lapse = fsrsReview(card, false, now + card.days * day);
  assert.equal(lapse.days, 0);
  assert.ok(lapse.s < card.s);
});

test('FSRS remains stable through repeated incorrect answers and recovers after a success', () => {
  const { fsrsReview } = load('features/learn/fsrs.ts');
  const start = Date.UTC(2026, 11, 7, 9);
  let card = fsrsReview(undefined, false, start);
  for (let attempt = 1; attempt <= 20; attempt++) {
    card = fsrsReview(card, false, start + attempt * 5 * 60_000);
    assert.equal(card.days, 0);
    assert.ok(Number.isFinite(card.s) && card.s >= 0.1);
    assert.ok(card.d >= 1 && card.d <= 10);
  }
  const recovered = fsrsReview(card, true, start + 21 * 5 * 60_000);
  assert.ok(recovered.days >= 1);
  assert.ok(Number.isFinite(recovered.s));
});

test('FSRS uses elapsed time rather than calendar dates across time zones and DST', () => {
  const { fsrsReview } = load('features/learn/fsrs.ts');
  const card = fsrsReview(undefined, true, Date.parse('2026-03-28T10:00:00+01:00'));
  const afterDst = Date.parse('2026-03-29T10:00:00+02:00');
  const sameInstantUtc = Date.parse('2026-03-29T08:00:00Z');
  assert.equal(afterDst - card.last, 23 * 60 * 60_000);
  assert.deepEqual(fsrsReview(card, true, afterDst), fsrsReview(card, true, sameInstantUtc));
});

test('monthly challenges count only days of the current month', () => {
  const { monthlyChallenges } = load('features/game/challenges.ts');
  const day = { lessons: 2, perfect: 1, words: 10, mistakes: 0, xp: 50, sprints: 0 };
  const list = monthlyChallenges({ '2026-11-01': day, '2026-11-02': day, '2026-10-31': day }, '2026-11');
  assert.equal(list.find((c) => c.id.endsWith('days15')).value, 2);
  assert.equal(list.find((c) => c.id.endsWith('xp1000')).value, 100);
});

test('auto reminders use the hour you learn most often', () => {
  const { usualLearningHour } = load('features/notifications/usual-hour.ts');
  assert.equal(usualLearningHour([7, 19, 19, 20, 19]), 19);
  assert.equal(usualLearningHour([]), 19);
});

test('player levels, divisions, chests, season tiers and crowns follow the rules', () => {
  const p = load('features/game/progression.ts');
  assert.equal(p.levelFromXp(0).level, 1);
  assert.equal(p.levelFromXp(49).level, 1);
  assert.equal(p.levelFromXp(50).level, 2);
  assert.equal(p.levelFromXp(2250).level, 10);
  assert.equal(p.divisionFor(0).id, 'bronze');
  assert.equal(p.divisionFor(650).id, 'sapphire');
  assert.equal(p.divisionFor(5000).next, undefined);
  const today = new Date(2026, 10, 18);
  assert.equal(p.dailyChestState(undefined, 0, today).day, 1);
  assert.equal(p.dailyChestState('2026-11-17', 3, today).day, 4);
  assert.equal(p.dailyChestState('2026-11-17', 7, today).day, 1, 'after day 7 the calendar starts again');
  assert.equal(p.dailyChestState('2026-11-15', 5, today).day, 1, 'a missed day resets');
  assert.ok(p.dailyChestState('2026-11-18', 2, today).claimedToday);
  assert.deepEqual([0, 1, 2, 4, 7, 10, 30].map(p.crownsFor), [0, 1, 2, 3, 4, 5, 5]);
  assert.equal(p.tierReward(5, false), 50);
  assert.equal(p.tierReward(3, true), 26);
  const season = p.currentSeason(new Date(2026, 10, 18));
  assert.ok(season.daysLeft > 0 && season.daysLeft <= 28);
});

test('free plan: A1 and repeats are free, 3 new lessons a day above A1, gems add up to 2 more', () => {
  const { lessonAccess, countFreeLesson, buyExtraLesson, lessonsLeft } = load('features/plus/limits.ts');
  const base = { completed: false, isPlus: false, enforced: true, today: '2026-11-18' };
  assert.equal(lessonAccess({ ...base, id: 'a', level: 'A1', freeDay: undefined }).reason, 'free-level');
  assert.equal(lessonAccess({ ...base, id: 'a', level: 'B1', freeDay: undefined, isPlus: true }).allowed, true);
  assert.equal(lessonAccess({ ...base, id: 'a', level: 'B1', freeDay: undefined, enforced: false }).allowed, true);
  let day;
  for (const id of ['x', 'y', 'z']) {
    assert.equal(lessonAccess({ ...base, id, level: 'A2', freeDay: day }).allowed, true);
    day = countFreeLesson(day, base.today, id);
  }
  assert.equal(lessonsLeft(day, base.today), 0);
  assert.equal(lessonAccess({ ...base, id: 'x', level: 'A2', freeDay: day }).reason, 'started');
  assert.equal(lessonAccess({ ...base, id: 'w', level: 'A2', freeDay: day, completed: true }).reason, 'repeat');
  const blocked = lessonAccess({ ...base, id: 'w', level: 'A2', freeDay: day });
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.canBuy, true);
  day = buyExtraLesson(day, base.today);
  assert.equal(lessonAccess({ ...base, id: 'w', level: 'A2', freeDay: day }).allowed, true);
  day = buyExtraLesson(countFreeLesson(day, base.today, 'w'), base.today);
  assert.equal(buyExtraLesson(day, base.today), null);
  // A new day resets everything.
  assert.equal(lessonsLeft(day, '2026-11-19'), 3);
});

test('lesson practice sets add exercises from the examples, easy first, keeping sources', () => {
  const { practiceSet } = load('features/learn/practice-set.ts');
  let grew = 0;
  for (const course of courses) {
    for (const unit of course.units) {
      for (const entry of entriesForUnit(unit)) {
        // Without hard mode nothing anywhere needs the keyboard.
        assert.ok(practiceSet(entry).every((item) => !item.produce && item.exercise.type !== 'writing' && item.exercise.type !== 'type'),
          `${entry.id}: tap-only without hard mode`);
        const set = practiceSet(entry, { typing: true });
        // Every original exercise is still there exactly once.
        const sources = set.filter((item) => item.source !== undefined).map((item) => item.source).sort((a, b) => a - b);
        assert.deepEqual(sources, entry.ex.map((_, index) => index), `${entry.id}: originals kept`);
        for (const item of set.filter((one) => one.generated)) {
          const ex = item.exercise;
          if (item.generated === 'alphabet') continue; // has a test of its own
          if (item.generated === 'judge') {
            assert.deepEqual(ex.options, ['✓ Right', '✗ Wrong'], `${entry.id}: judge options`);
            assert.ok(!ex.prompt.includes('___'), `${entry.id}: judge sentence is filled in`);
          } else if (ex.type === 'choice') {
            assert.ok(ex.audio && ex.options[ex.answer], `${entry.id}: listening answer`);
            assert.equal(new Set(ex.options).size, ex.options.length, `${entry.id}: listening options unique`);
          }
          if (ex.type === 'build') assert.ok(ex.extra.every((word) => !ex.answer.split(/\s+/).includes(word)), `${entry.id}: build extras`);
        }
        if (set.length > entry.ex.length) grew++;
        // Writing always stays last.
        const writing = set.findIndex((item) => item.exercise.type === 'writing');
        if (writing >= 0) assert.equal(set.slice(writing).every((item) => item.exercise.type === 'writing'), true);
      }
    }
  }
  assert.ok(grew > 300, `most lessons get extra practice (got ${grew})`);
});

test('word stations reach the upper levels too', () => {
  for (const course of courses.filter((item) => ['de', 'es', 'fr'].includes(item.id))) {
    const levels = new Set([...wordStations(course).keys()].map((index) => levelForUnit(course, index)));
    assert.ok(levels.has('B2') || levels.has('C1'), `${course.id}: stations above B1`);
  }
});

test('hard mode adds a dictation exercise that accepts the sentence with or without punctuation', () => {
  const { practiceSet } = load('features/learn/practice-set.ts');
  const lesson = courses.find((course) => course.id === 'es').units.flatMap((unit) => unit.lessons).find((item) => item.id === 'es5');
  const normal = practiceSet(lesson);
  const hard = practiceSet(lesson, { dictation: true });
  const dictation = hard.find((item) => item.generated === 'dictation');
  assert.equal(hard.length, normal.length + 1);
  assert.ok(dictation && dictation.exercise.type === 'type' && dictation.exercise.audio);
  assert.ok(dictation.exercise.accept.some((answer) => !/[.!?]$/.test(answer)));
});

test('lessons end with typed gap questions, a right-or-wrong question and review from earlier lessons', () => {
  const { practiceSet } = load('features/learn/practice-set.ts');
  const german = courses.find((course) => course.id === 'de');
  let produced = 0;
  let judged = 0;
  let reviewed = 0;
  for (const unit of german.units) {
    for (const entry of unit.lessons) {
      const easy = practiceSet(entry, { course: german });
      assert.ok(easy.every((item) => !item.produce && item.exercise.type !== 'writing' && item.exercise.type !== 'type'),
        `${entry.id}: without hard mode nothing is typed`);
      const set = practiceSet(entry, { course: german, typing: true });
      const typed = set.filter((item) => item.produce);
      assert.ok(typed.length <= 2, `${entry.id}: at most two typed questions`);
      for (const item of typed) assert.ok(item.exercise.accept?.length, `${entry.id}: typed questions have accepted answers`);
      if (typed.length) produced++;
      if (set.some((item) => item.generated === 'judge')) judged++;
      const review = set.filter((item) => item.generated === 'review');
      assert.ok(review.every((item) => item.from && item.source === undefined), `${entry.id}: review keeps its lesson title`);
      if (review.length) reviewed++;
      // Deterministic, so saved drafts keep their positions.
      assert.deepEqual(practiceSet(entry, { course: german, typing: true }).map((item) => item.exercise.prompt), set.map((item) => item.exercise.prompt));
    }
  }
  assert.ok(produced > 20 && judged > 20 && reviewed > 20, `typed ${produced}, judge ${judged}, review ${reviewed}`);
});

test('typed answers are checked kindly and explain the mistake', () => {
  const { checkAnswer } = load('features/learn/answer-check.ts');
  const verdict = (given, accept, options) => checkAnswer(given, accept, options);
  assert.equal(verdict('die Mutter', ['die Mutter']).verdict, 'correct');
  assert.equal(verdict('  Die mutter. ', ['die Mutter']).verdict, 'correct');
  assert.equal(verdict('die mutter', ['die Mutter'], { caseMatters: true }).hint.kind, 'capital');
  assert.equal(verdict('Mutter', ['die Mutter']).hint.kind, 'missing-article');
  assert.equal(verdict('der Mutter', ['die Mutter']).hint.kind, 'article');
  assert.equal(verdict('die Mutte', ['die Mutter']).verdict, 'typo');
  assert.equal(verdict('Strasse', ['Straße']).hint.kind, 'accent');
  const ending = verdict('Ich gebe meinen Bruder das Buch', ['Ich gebe meinem Bruder das Buch.']);
  assert.equal(ending.verdict, 'wrong');
  assert.deepEqual(ending.hint, { kind: 'ending', expected: 'em', given: 'en' });
  assert.equal(verdict('Ich gestern war im Kino', ['Ich war gestern im Kino.']).hint.kind, 'order');
  assert.equal(verdict('Ich war im Kino', ['Ich war gestern im Kino.']).hint.kind, 'missing-word');
  assert.equal(verdict('', ['ja']).verdict, 'wrong');
});

test('the four FSRS grades order the next intervals', () => {
  const { fsrsReview } = load('features/learn/fsrs.ts');
  const now = Date.UTC(2026, 10, 1);
  const card = { s: 5, d: 5, last: now - 5 * 86_400_000 };
  const days = [1, 2, 3, 4].map((grade) => fsrsReview(card, grade, now).days);
  assert.equal(days[0], 0);
  assert.ok(days[1] < days[2] && days[2] < days[3], `hard < good < easy: ${days}`);
  assert.deepEqual(fsrsReview(card, true, now), fsrsReview(card, 3, now));
});

test('every course has a category, a language map and valid dialect parents', () => {
  const { languageAreas } = load('features/learn/language-areas.ts');
  const shapes = require('../../src/features/learn/language-shapes.json');
  const ids = new Set(courses.map((course) => course.id));
  for (const course of courses) {
    assert.ok(['world', 'regional', 'revived', 'dialect'].includes(course.category), `${course.id}: category`);
    const area = languageAreas[course.id];
    assert.ok(area, `${course.id}: map area`);
    const [west, south, east, north] = area.view;
    assert.ok(west < east && south < north, `${course.id}: map frame`);
    const own = shapes[course.id];
    assert.ok(own && (own.o || own.m || own.p), `${course.id}: map outlines (run scripts/maps/build-language-maps.cjs)`);
    if (area.main?.length) assert.ok(own.m, `${course.id}: main countries drawn`);
    // Partly speaking countries: coloured whole, or only their regions (provinces or circles).
    if (area.partial?.length && !area.main?.length) assert.ok(own.p || own.r || area.regions?.length, `${course.id}: partial countries drawn`);
    if (course.category === 'dialect') assert.ok(course.parent && ids.has(course.parent), `${course.id}: parent course`);
  }
  for (const id of ['ca', 'eu', 'nl', 'nap', 'ar', 'zh', 'sc', 'co', 'nds', 'kw', 'gv', 'cy', 'de-dia', 'gsw-dia']) assert.ok(ids.has(id), `${id}: course exists`);
});

test('every original course teaches its dialects and varieties', () => {
  for (const id of ['de', 'en', 'es', 'fr', 'ru', 'pl', 'gsw', 'it', 'ga', 'pt', 'sh', 'id']) {
    const course = courses.find((item) => item.id === id);
    const lessons = course.units.flatMap((unit) => unit.lessons);
    assert.ok(lessons.some((lesson) => lesson.id === `${id}-var1`), `${id}: variety lesson`);
  }
  const catalan = courses.find((course) => course.id === 'ca').units.flatMap((unit) => unit.lessons);
  assert.ok(catalan.some((lesson) => /Mallorquí/.test(lesson.title) && /Valencià/.test(lesson.title)), 'Catalan compares Mallorquí and Valencià');
});

test('the big courses have at least 100 lessons', () => {
  for (const id of ['de', 'en', 'es', 'fr', 'it', 'ru', 'pl']) {
    const course = courses.find((item) => item.id === id);
    const lessons = course.units.flatMap((unit) => unit.lessons).filter((lesson) => !lesson.alphabet);
    assert.ok(lessons.length >= 100, `${id}: ${lessons.length} lessons`);
  }
  for (const id of ['la', 'rm', 'ja', 'tr', 'el', 'sv']) assert.ok(courses.some((course) => course.id === id), `${id}: course exists`);
});

test('sentences shown word by word run in the direction of their language', () => {
  const { wordRow } = load('lib/word-row.ts');
  for (const text of ['أريد أن أشرب شيئًا.', '«مرحبا»', 'אני רוצה', 'می‌خواهم', 'میں جاتا ہوں']) assert.equal(wordRow(text).direction, 'rtl', text);
  for (const text of ['¿Qué tal?', 'Wie geht’s?', '今日は', '3 cafés', 'Привет']) assert.equal(wordRow(text).direction, 'ltr', text);
});

test('words of other scripts show how they sound, and every theme has an example sentence', () => {
  const { wordLists } = load('features/vocabulary/word-lists.ts');
  const { wordTables } = load('features/vocabulary/word-tables.ts');
  const { themeExamples, exampleMeanings } = load('features/vocabulary/theme-examples.ts');
  const { bareMeaning } = load('features/learn/meaning.ts');
  for (const [id, lists] of Object.entries(wordTables)) {
    const readings = wordLists(id).readings ?? {};
    for (const [key, list] of Object.entries(lists)) {
      // The courses added last (January 2027, second batch) have words only.
      const example = themeExamples[id]?.[key];
      assert.ok(example?.[0] || !themeExamples[id], `${id} ${key}: no example sentence`);
      assert.ok(exampleMeanings[key], key);
      const words = list.split('|').filter((entry) => entry !== '-').map((entry) => entry.split('=')[0]);
      for (const word of example ? [...words, example[0]] : words) {
        if (/\p{Script=Latin}/u.test(word)) continue;
        const reading = word === example?.[0] ? example[1] : readings[word];
        assert.ok(reading, `${id}: ${word} has no reading`);
        assert.ok(/^[\p{Script=Latin}\p{M}\s\d.,;:!?'’ʿʾ()-]+$/u.test(reading), `${id}: ${word} → ${reading}`);
        // Questions show the meaning only.
        assert.equal(bareMeaning(word, `${reading}: meaning`, `${id}-wx1`), 'meaning', `${id}: ${word}`);
      }
    }
  }
  const korean = courses.find((course) => course.id === 'ko').units.flatMap((unit) => unit.lessons).find((lesson) => lesson.title === 'Words: Food');
  assert.match(korean.structure, /빵 \(ppang\) = bread/);
});

test('every word list is complete, without doubles, and becomes a lesson', () => {
  const { wordTables } = load('features/vocabulary/word-tables.ts');
  let lessons = 0;
  for (const [id, lists] of Object.entries(wordTables)) {
    const course = courses.find((item) => item.id === id);
    const words = course.units.flatMap((unit) => unit.lessons).filter((lesson) => /-wx\d+$/.test(lesson.id));
    assert.ok(words.length >= Object.keys(lists).length, `${id}: ${words.length} lessons`);
    for (const [key, list] of Object.entries(lists)) {
      lessons++;
      const entries = list.split('|');
      assert.equal(entries.length, 20, `${id} ${key}`);
      const targets = entries.filter((entry) => entry !== '-').map((entry) => entry.split('=')[0].toLowerCase());
      assert.equal(new Set(targets).size, targets.length, `${id} ${key}: a word twice`);
      assert.ok(targets.every((target) => target && target === target.trim()), `${id} ${key}: empty word`);
    }
  }
  assert.ok(lessons >= 375);
});

test('vocabulary lessons come from the word themes and are well formed', () => {
  for (const id of ['de', 'en', 'es', 'fr', 'it', 'ru']) {
    const course = courses.find((item) => item.id === id);
    const words = course.units.flatMap((unit) => unit.lessons).filter((lesson) => /-wx?\d+$/.test(lesson.id));
    assert.ok(words.length >= 20, `${id}: ${words.length} vocabulary lessons`);
    for (const lesson of words) {
      assert.ok(lesson.ex.length >= 4, `${lesson.id}: enough exercises`);
      for (const exercise of lesson.ex) {
        if (exercise.type === 'choice') assert.equal(new Set(exercise.options).size, exercise.options.length, `${lesson.id}: unique options`);
        if (exercise.type === 'match') assert.ok(exercise.pairs.length >= 2, `${lesson.id}: match pairs`);
      }
    }
  }
  // English learners see German meanings, German nouns with their article.
  const english = courses.find((item) => item.id === 'en').units.flatMap((unit) => unit.lessons).find((lesson) => lesson.id === 'en-w3');
  assert.ok(english.ex.some((exercise) => exercise.type === 'match' && exercise.pairs.some(([, meaning]) => /^(der|die|das) /.test(meaning))));
});

test('course content uses relative imports (the web build cannot resolve @/)', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const dir = path.join(__dirname, '../../src/features/learn/content');
  const files = [...fs.readdirSync(dir).map((name) => path.join(dir, name)), path.join(dir, '../catalog.ts'), path.join(dir, '../extra-units.ts')];
  for (const file of files) assert.ok(!/from '@\//.test(fs.readFileSync(file, 'utf8')), `${path.basename(file)} imports with @/`);
});

test('every course has drawn flag artwork (no emoji fallback)', () => {
  const art = load('components/flag-art.ts');
  const country = (emoji) => {
    const letters = [...(emoji || '').trim()].map((char) => char.codePointAt(0));
    return letters.length === 2 && letters.every((code) => code >= 0x1f1e6 && code <= 0x1f1ff)
      ? letters.map((code) => String.fromCharCode(code - 0x1f1e6 + 97)).join('') : null;
  };
  for (const course of courses) {
    const alias = art.languageAliases[course.id];
    const xml = art.languageFlags[course.id] ?? (alias ? art.regionFlags[alias] ?? art.countryFlags[alias] : undefined)
      ?? (course.flagId ? art.regionFlags[course.flagId] ?? art.countryFlags[course.flagId] : undefined)
      ?? art.countryFlags[country(course.flag)];
    assert.ok(xml && xml.startsWith('<svg'), `${course.id} has no flag artwork`);
  }
});

test('lessons get extra examples from their own exercises', () => {
  const { extraExamples } = load('features/learn/lesson-guide.ts');
  let total = 0; let extra = 0;
  for (const course of courses) for (const unit of course.units) for (const lesson of unit.lessons) {
    if (lesson.alphabet) continue;
    total++;
    for (const [sentence, meaning] of extraExamples(lesson)) {
      assert.ok(sentence && meaning && sentence !== meaning, `${lesson.id}: bad extra example`);
      // "Med vennlig hilsen = letter closing": a label is not a translation.
      assert.ok(!/letter (?:closing|opening)|southern dialect|\b(?:aorist|transgressive|accusative|suffix|synonym|word for)\b/i.test(meaning), `${lesson.id}: "${sentence}" is explained with a label: ${meaning}`);
      extra++;
    }
  }
  assert.ok(extra / total > 2.5, 'lessons should get several extra examples');
});

test('final exams never ask about stories, readings or listening texts', () => {
  const { examQuestions, courseLevels, needsText, asksAboutText } = load('features/learn/exams.ts');
  const entries = new Map();
  for (const course of courses) for (const unit of course.units) for (const entry of entriesForUnit(unit)) entries.set(entry.id, entry);
  for (const course of courses) for (const level of courseLevels(course)) {
    for (const question of examQuestions(course, level, 7)) {
      const entry = entries.get(question.lessonId);
      assert.ok(entry && !needsText(entry), `${course.id} ${level}: question from story/reading ${question.lessonId}`);
      assert.ok(!asksAboutText(question.exercise), `${course.id} ${level}: "${question.exercise.prompt}" needs a text`);
    }
  }
});

test('every course has a culture reward banner, and culture lessons stay out of exams', () => {
  const { bannerCourses } = load('features/game/wardrobe.ts');
  for (const course of courses) assert.ok(bannerCourses.includes(course.id), `${course.id} has no banner reward`);
  for (const id of bannerCourses) assert.ok(courses.some((course) => course.id === id), `banner for unknown course ${id}`);
  const { examQuestions, courseLevels } = load('features/learn/exams.ts');
  for (const course of courses.filter((item) => item.units.some((unit) => unit.lessons.some((lesson) => lesson.culture)))) {
    const culture = new Set(course.units.flatMap((unit) => unit.lessons.filter((lesson) => lesson.culture).map((lesson) => lesson.id)));
    for (const level of courseLevels(course)) for (const question of examQuestions(course, level, 3)) {
      assert.ok(!culture.has(question.lessonId), `${course.id}: exam asks about the culture lesson ${question.lessonId}`);
    }
  }
});

test('small-language courses are mostly about the language itself', () => {
  for (const course of courses.filter((item) => item.units.some((unit) => unit.lessons.some((lesson) => lesson.culture)))) {
    const lessons = course.units.flatMap((unit) => unit.lessons);
    const culture = lessons.filter((lesson) => lesson.culture).length;
    assert.ok(culture <= 2 && lessons.length - culture >= 3, `${course.id}: ${culture} culture lessons of ${lessons.length}`);
  }
});

test('static pages show the current number of courses', () => {
  const fs = require('node:fs');
  const { update, pages } = require('../update-course-count.cjs');
  const stale = pages(require('node:path').resolve(__dirname, '../../../..'))
    .filter((file) => { const text = fs.readFileSync(file, 'utf8'); return update(text) !== text; });
  assert.deepEqual(stale, [], 'run: node scripts/update-course-count.cjs');
});

test('Grammar DNA: rules are new, due, shaky or solid, and the weak spot is the rule with most open mistakes', () => {
  const { grammarDna, ruleSignal, HELD_STAGE } = load('features/learn/grammar-dna.ts');
  const now = Date.parse('2026-12-08T10:00:00Z');
  const later = now + 86_400_000;
  assert.equal(ruleSignal(undefined, [], now).state, 'new');
  assert.equal(ruleSignal(100, [], now).state, 'solid');
  assert.equal(ruleSignal(80, [], now).state, 'shaky', 'under three stars is not solid yet');
  assert.equal(ruleSignal(100, [{ entryId: 'a', dueAt: later, stage: 0 }], now).state, 'shaky', 'an open mistake keeps a rule shaky');
  assert.equal(ruleSignal(100, [{ entryId: 'a', dueAt: later, stage: HELD_STAGE }], now).state, 'solid', 'a held mistake counts as overcome');
  assert.equal(ruleSignal(100, [{ entryId: 'a', dueAt: now - 1, stage: HELD_STAGE }], now).state, 'due');
  assert.equal(ruleSignal(undefined, [{ entryId: 'a', dueAt: later, stage: 0 }], now).state, 'shaky', 'a mistake without a score is practised');

  const dna = grammarDna(['a', 'b', 'c', 'd'], { a: 100, b: 60, c: 100 }, [
    { entryId: 'b', dueAt: now - 1, stage: 0 },
    { entryId: 'b', dueAt: later, stage: 1 },
    { entryId: 'c', dueAt: later, stage: 3 },
    { entryId: 'x', dueAt: now - 1, stage: 0 },
  ], now);
  assert.deepEqual(dna.counts, { new: 1, due: 1, shaky: 0, solid: 2 });
  assert.equal(dna.practised, 3);
  assert.equal(dna.enoughData, true);
  assert.equal(dna.overcome, 1);
  assert.deepEqual(dna.focus, { id: 'b', open: 2, due: 1 });
  assert.equal(grammarDna(['a'], {}, [], now).enoughData, false, 'little data is said honestly');
});

test('the answer log keeps answers private: own rows only, no answer text', () => {
  const sql = migrationsText();
  assert.match(sql, /create table if not exists public\.learn_answers/);
  assert.match(sql, /learn_answers_insert_own[\s\S]*user_id = \(select auth\.uid\(\)\)/);
  assert.match(sql, /revoke all on public\.learn_answers from anon/);
  const block = sql.slice(sql.indexOf('create table if not exists public.learn_answers'));
  assert.doesNotMatch(block.slice(0, block.indexOf(');')), /answer_text|given/);
});

test('review forecast counts today (with overdue), tomorrow, 7 and 30 days', () => {
  const { reviewForecast } = load('features/learn/grammar-dna.ts');
  const now = new Date(2026, 11, 8, 15, 0).getTime();
  const at = (days, hour = 10) => new Date(2026, 11, 8 + days, hour, 0).getTime();
  const forecast = reviewForecast([at(-3), at(0, 23), at(1), at(1, 22), at(5), at(20), at(40)], now);
  assert.deepEqual(forecast, { today: 2, tomorrow: 2, week: 5, month: 6 });
});

test('app links to the public grammar library use the same addresses as the generated pages', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const { libraryPath } = load('features/learn/public-library-path.ts');
  const repo = path.resolve(__dirname, '../../../..');
  for (const course of courses) {
    const target = libraryPath(course);
    assert.ok(fs.existsSync(path.join(repo, target, 'index.html')), `${course.id}: ${target} has no page`);
  }
});

test('decision trees: every step leads somewhere, every answer has an example, every tree has its page', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const trees = require('../seo/decision-trees.cjs');
  const repo = path.resolve(__dirname, '../../../..');
  for (const [key, tree] of Object.entries(trees)) {
    assert.ok(fs.existsSync(path.join(repo, 'grammar', `${key}.html`)), `${key}: no page`);
    assert.ok(tree.nodes[tree.start], `${key}: start missing`);
    const reached = new Set([tree.start]);
    for (const [id, node] of Object.entries(tree.nodes)) {
      if (node.answer) { assert.ok(node.why && node.ex, `${key}/${id}: answer without reason or example`); continue; }
      assert.ok(node.q && node.options.length >= 2, `${key}/${id}: question needs two options`);
      for (const option of node.options) { assert.ok(tree.nodes[option.go], `${key}/${id}: ${option.go} missing`); reached.add(option.go); }
    }
    assert.equal(reached.size, Object.keys(tree.nodes).length, `${key}: unreachable steps`);
  }
});

test('the words before a lesson change from lesson to lesson within a unit', () => {
  const course = courses.find((item) => item.id === 'de');
  const first = unitWordsFor(course, 1, 0).map(([word]) => word).join();
  const second = unitWordsFor(course, 1, 1).map(([word]) => word).join();
  assert.equal(unitWordsFor(course, 1, 0).length, 6);
  assert.notEqual(first, second);
});

test('build exercises have several words and no distractor from the answer (upper levels)', () => {
  const words = (text) => text.replace(/[.,!?;:]/g, '').split(/\s+/);
  for (const course of courses) for (const unit of course.units) for (const lesson of unit.lessons) {
    if (!/-(?:b2|c1|c2)-\d+$/.test(lesson.id)) continue;
    for (const ex of lesson.ex) if (ex.type === 'build') {
      assert.ok(words(ex.answer).length > 1, `${lesson.id}: one-word build`);
      assert.ok(ex.extra.every((word) => !words(ex.answer).includes(word)), `${lesson.id}: distractor is part of the answer`);
    }
  }
});

test('web course data: the index matches the courses and survives the round trip', () => {
  const { indexCourse, unitsFromIndex } = load('features/learn/course-index.ts');
  for (const course of courses) {
    const units = unitsFromIndex(JSON.parse(JSON.stringify(indexCourse(course))));
    const shape = (list) => list.map((unit) => [unit.title, unit.level, entriesForUnit(unit).map((entry) => [entry.id, entry.title, 'text' in entry, !!entry.listening, !!entry.culture, !!entry.alphabet])]);
    assert.deepEqual(shape(units), shape(course.units), course.id);
    // Saved mistakes are compared as JSON text: the downloaded exercises must be written the same way.
    assert.equal(JSON.stringify(JSON.parse(JSON.stringify(course.units))), JSON.stringify(course.units), course.id);
  }
});

test('the right answer does not stand out by its length (B2 to C2, meaning questions)', () => {
  const { standsOut } = load('features/learn/fair-options.ts');
  const found = courses.flatMap((course) => course.units.flatMap((unit) => unit.lessons)
    .filter((lesson) => /-(?:b2|c1|c2)-\d+$/.test(lesson.id))
    .flatMap((lesson) => lesson.ex.filter((ex) => ex.type === 'choice' && !ex.accept && standsOut(ex)).map((ex) => `${lesson.id}: ${ex.prompt}`)));
  assert.deepEqual(found, []);
});

test('the right answer rarely stands out by its length (all levels)', () => {
  const { standsOut } = load('features/learn/fair-options.ts');
  const found = new Set(courses.flatMap((course) => course.units.flatMap(entriesForUnit)
    .flatMap((entry) => entry.ex.filter((ex) => ex.type === 'choice' && !ex.accept && standsOut(ex)).map((ex) => `${entry.id}: ${ex.prompt}`))));
  // Grammar terms and picture words that are fine as they are; new questions need balanced options.
  assert.ok(found.size <= 24, `${found.size}: ${[...found].join('; ')}`);
});

test('find-the-pattern game: every task has words to find and words that do not belong', () => {
  const { spotTask, structureWords, bareWord, gapParts } = load('features/learn/rule-words.ts');
  const { courses } = load('features/learn/catalog.ts');
  let tasks = 0;
  for (const course of courses) for (const unit of course.units) for (const lesson of unit.lessons) {
    const task = lesson.examples?.length ? spotTask(lesson) : null;
    if (!task) continue;
    tasks += 1;
    const pattern = structureWords(lesson.structure);
    assert.ok(task.hits.length >= 1 && task.hits.length <= 3, lesson.id);
    task.words.forEach((word, index) => assert.equal(task.hits.includes(index), pattern.has(bareWord(word)), `${lesson.id}: ${word}`));
  }
  assert.ok(tasks > 4000, `only ${tasks} lessons have the game`);
  assert.deepEqual(gapParts('Me ___ Pablo.'), ['Me ', ' Pablo.']);
  assert.equal(gapParts('___ und ___'), null);
  assert.equal(gapParts('Nothing to fill'), null);
});
