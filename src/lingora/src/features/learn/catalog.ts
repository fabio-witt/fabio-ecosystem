import { advancedUnits } from './advanced-courses';
import { swissSubCourses } from './content/swiss-dialects';
import { asLanguageCourse } from './content/small-language-courses';
import { withLevelUnits } from './content/small-languages-levels';
import { storyQuestions } from './content/story-questions';
import { expansionUnits } from './content';
import { portugueseCourse } from './content/pt';
import { starterUnits } from './content/starter';
import { alphabetLessons } from './content/alphabets';
import { basicsUnits } from './content/basics';
import { advancedMoreA } from './content/advanced-more-1';
import { advancedMoreB } from './content/advanced-more-2';
import { b2Main } from './content/b2-main';
import { croatianCourse } from './content/sh';
import { indonesianCourse } from './content/id';
import { dutchCourse } from './content/nl';
import { norwegianCourse } from './content/no';
import { germanDialectsCourse, swissDialectsCourse } from './content/dialects';
import { basqueCourse, cornishCourse, lowGermanCourse, manxCourse, welshCourse } from './content/north-regional';
import { catalanCourse, corsicanCourse, neapolitanCourse, sardinianCourse } from './content/romance-regional';
import { varietyUnits } from './content/varieties';
import { vocabularyUnits } from './content/vocabulary-lessons';
import { czechCourse, ukrainianCourse } from './content/december-2026';
import { danishCourse, romanianCourse } from './content/december-2026-b';
import { finnishCourse, hungarianCourse, koreanCourse } from './content/december-2026-c';
import { bulgarianCourse, swahiliCourse, vietnameseCourse } from './content/december-2026-d';
import { estonianCourse, hebrewCourse, hindiCourse } from './content/december-2026-e';
import { icelandicCourse, tagalogCourse, thaiCourse } from './content/december-2026-f';
import { lithuanianCourse, persianCourse, slovenianCourse } from './content/december-2026-g';
import { albanianCourse, latvianCourse, urduCourse } from './content/december-2026-i';
import { bengaliCourse, macedonianCourse, malayCourse } from './content/december-2026-k';
import { armenianCourse, azerbaijaniCourse, georgianCourse } from './content/december-2026-l';
import { esperantoCourse, kazakhCourse, uzbekCourse } from './content/december-2026-m';
import { amharicCourse, kyrgyzCourse, mongolianCourse } from './content/december-2026-o';
import { nepaliCourse, tajikCourse, yorubaCourse } from './content/december-2026-p';
import { afrikaansCourse, galicianCourse, malteseCourse } from './content/december-2026-q';
import { belarusianCourse, luxembourgishCourse, zuluCourse } from './content/december-2026-r';
import { faroeseCourse, frisianCourse, hausaCourse } from './content/december-2026-s';
import { malagasyCourse, somaliCourse, xhosaCourse } from './content/december-2026-t';
import { cebuanoCourse, javaneseCourse, kinyarwandaCourse } from './content/december-2026-u';
import { igboCourse, sesothoCourse, shonaCourse } from './content/december-2026-v';
import { oromoCourse, setswanaCourse, wolofCourse } from './content/december-2026-w';
import { haitianCourse, lingalaCourse, samoanCourse } from './content/december-2026-x';
import { fijianCourse, tokPisinCourse, twiCourse } from './content/december-2026-y';
import { bambaraCourse, ilocanoCourse, tonganCourse } from './content/december-2026-z';
import { chichewaCourse, lugandaCourse, tetumCourse } from './content/december-2026-aa';
import { eweCourse, kirundiCourse, sundaneseCourse } from './content/december-2026-ab';
import { ladinoCourse, tatarCourse, tsongaCourse } from './content/december-2026-ac';
import { bashkirCourse, sepediCourse, turkmenCourse } from './content/december-2026-ad';
import { kurmanjiCourse, sicilianCourse, venetianCourse } from './content/december-2026-ae';
import { marathiCourse, punjabiCourse, tamilCourse } from './content/december-2026-af';
import { gujaratiCourse, kannadaCourse, teluguCourse } from './content/december-2026-ag';
import { hiligaynonCourse, malayalamCourse, swatiCourse } from './content/december-2026-ah';
import { burmeseCourse, khmerCourse, laoCourse } from './content/december-2026-ai';
import { assameseCourse, odiaCourse, sinhalaCourse } from './content/december-2026-aj';
import { bislamaCourse, papiamentoCourse, scotsCourse } from './content/december-2026-ak';
import { aymaraCourse, tahitianCourse, tokiPonaCourse } from './content/december-2026-al';
import { chamorroCourse, interlinguaCourse, plautdietschCourse } from './content/december-2026-am';
import { pashtoCourse, soraniCourse, uyghurCourse } from './content/december-2026-an';
import { hmongCourse, mauritianCourse, srananCourse } from './content/december-2026-bb';
import { kabuverdianuCourse, krioCourse, naijaCourse } from './content/december-2026-bd';
import { cantoneseCourse, romaniCourse, seselwaCourse } from './content/december-2026-bh';
import { hokkienCourse, patwaCourse, pidginHawaiiCourse } from './content/december-2026-bl';
import { crimeanTatarCourse, idoCourse, interslavicCourse } from './content/december-2026-bp';
import { grammarPlusUnits } from './content/grammar-plus';
import { upperUnits } from './content/upper-levels';
import { cultureUnits } from './content/culture-trips';
import { endangeredEuropeCourses } from './content/endangered-europe';
import { endangeredWorldCourses } from './content/endangered-world';
import { arabicCourse, chineseCourse } from './content/world-starters';
import { greekCourse, japaneseCourse, latinCourse, swedishCourse, turkishCourse } from './content/more-starters';
import { romanshCourse } from './content/romansh';
import { slovakCourse } from './content/slovak';
import { extraUnits } from './extra-units';
import data from './grammarfirst.json';
import { getUiLanguage, onUiLanguageChange, t } from '../../lib/i18n';
import { localizeCourse } from './course-localize';
import { courseDictionary } from './course-texts';

type Pair = [string, string];
type Prompt = {
  prompt: string;
  explain?: string;
  /** Read aloud and hidden while answering (listening exercise). */
  audio?: string;
  /** Accepted typed answers, kept when a typing exercise became a choice (hard mode). */
  accept?: string[];
  /** A picture (emoji) shown big above the prompt, e.g. in “Which word is this?”. */
  picture?: string;
};

export type Exercise = Prompt & (
  | { type: 'choice'; options: string[]; answer: number }
  | { type: 'build'; answer: string; extra: string[] }
  | { type: 'type'; accept: string[] }
  | { type: 'match'; pairs: Pair[] }
  | { type: 'writing'; model: string; checklist: string[] }
);

type Entry = { id: string; title: string; ex: Exercise[] };
export type Lesson = Entry & {
  rule: string;
  structure: string;
  examples: [string, string?][];
  tip: string;
  more?: string;
  table?: { head: string[]; rows: string[][] };
  /** A lesson about the language's history or life today, not the language itself (not in exams). */
  culture?: boolean;
  /** Alphabet lesson: every letter with a sound hint and an example word. */
  alphabet?: { letter: string; sound: string; example: string; meaning?: string }[];
};
export type Reading = Entry & { text: string; tr?: string; listening?: true };

export function activityLabel(entry: Lesson | Reading) {
  if (!('text' in entry)) return t('Lesson');
  return entry.listening ? t('Listening') : t('Reading');
}
export type Unit = { title: string; lessons: Lesson[]; reading?: Reading; level?: CefrLevel };
export type CourseCategory = 'world' | 'regional' | 'revived' | 'dialect';
export type Course = {
  id: string;
  name: string;
  flag: string;
  units: Unit[];
  /** Group in the course picker (world languages when missing). */
  category?: CourseCategory;
  /** Dialect courses belong to a main course (e.g. Swiss German variants → gsw). */
  parent?: string;
  /** Flag artwork by key, for regions without an emoji flag (Catalonia, Basque Country, …). */
  flagId?: string;
  /** A short starter course that is still growing. */
  starter?: boolean;
};

const regionalCourses = new Set(['ga']);

// Learners should not have to type: every 'type' exercise becomes a multiple
// choice question. Wrong options must be plausible, so they are the answers
// that look most like the correct one (same number of words, similar
// spelling), taken from the same lesson first, then the unit, then the course.
function editDistance(a: string, b: string) {
  let previous = new Uint16Array(b.length + 1);
  let current = new Uint16Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) previous[j] = j;
  for (let i = 1; i <= a.length; i++) {
    current[0] = i;
    const charA = a.charCodeAt(i - 1);
    for (let j = 1; j <= b.length; j++) {
      const substitute = previous[j - 1] + (charA === b.charCodeAt(j - 1) ? 0 : 1);
      const remove = previous[j] + 1;
      const insert = current[j - 1] + 1;
      current[j] = substitute < remove ? (substitute < insert ? substitute : insert) : (remove < insert ? remove : insert);
    }
    [previous, current] = [current, previous];
  }
  return previous[b.length];
}

const wordCount = (text: string) => text.trim().split(/\s+/).length;
const endsSentence = (text: string) => /[.!?…]$/.test(text.trim());

/** Everything about a text that resemblance() compares, worked out once per text. */
type Profile = { text: string; lower: string; words: number; sentence: boolean; capital: boolean };
const profiles = new Map<string, Profile>();
function profileOf(text: string): Profile {
  let profile = profiles.get(text);
  if (!profile) {
    profile = { text, lower: text.toLowerCase(), words: wordCount(text), sentence: endsSentence(text), capital: text.charAt(0) !== text.charAt(0).toLowerCase() };
    profiles.set(text, profile);
  }
  return profile;
}

/**
 * 0 … 1: how much a wrong option resembles the right answer. `distance` is
 * the edit distance, or a lower bound for it (then the result is an upper
 * bound for the score). The order of the sums matters for equal scores.
 */
function resemblanceOf(a: Profile, b: Profile, distance: number) {
  let score = 1 - distance / Math.max(a.lower.length, b.lower.length, 1);
  // Other forms of the same word (lerne, lernst, lernt) share the beginning.
  let shared = 0;
  while (shared < a.lower.length && shared < b.lower.length && a.lower[shared] === b.lower[shared]) shared++;
  score += 0.2 * Math.min(shared, 4) / 4;
  if (a.words !== b.words) score -= 0.5;
  if (a.sentence !== b.sentence) score -= 0.3;
  if (Math.max(a.lower.length, b.lower.length) > 2 * Math.min(a.lower.length, b.lower.length) + 2) score -= 0.3;
  // "Les" next to "le" gives the answer away: options should look alike.
  if (a.capital !== b.capital) score -= 0.4;
  return score;
}

/**
 * Single target-language words from a lesson's pattern and table body,
 * e.g. "me / te / le / nos" → me, te, le, nos. Words from the English
 * translations (and the table header) are left out.
 */
function patternWordsOf(lesson: Lesson) {
  const english = new Set(lesson.examples.flatMap(([, meaning]) => (meaning ?? '').toLowerCase().split(/[^\p{L}']+/u)));
  for (const word of ['singular', 'plural', 'verb', 'noun', 'infinitive', 'or', 'and', 'the', 'a', 'to', 'of']) english.add(word);
  const sources = [lesson.structure, ...(lesson.table?.rows.flat() ?? [])];
  const words = sources.flatMap((text) => (text ?? '').split(/[\s/,;:()+·=→…–-]+/))
    .map((word) => word.replace(/^[^\p{L}]+|[^\p{L}']+$/gu, ''))
    .filter((word) => word.length > 0 && !english.has(word.toLowerCase()));
  return [...new Set(words)];
}

function answersOf(entries: (Lesson | Reading)[]) {
  // Alphabet lessons hold letters and sound hints, not words: they make poor options.
  return entries.filter((entry) => !('alphabet' in entry && entry.alphabet)).flatMap((entry) => entry.ex.flatMap((exercise) =>
    exercise.type === 'type' ? [exercise.accept[0]] : exercise.type === 'choice' ? exercise.options : []));
}

function withoutTyping(course: Course): Course {
  const courseAnswers = answersOf(course.units.flatMap(entriesForUnit));
  const convert = (lessonAnswers: string[], unitAnswers: string[], patternWords: string[] = []) => (exercise: Exercise): Exercise => {
    if (exercise.type !== 'type') return exercise;
    const correct = exercise.accept[0];
    const normalized = new Set(exercise.accept.map(normalizedAnswer));
    const seen = new Set<string>();
    const ranked: { text: string; score: number }[] = [];
    // Only the best three are kept, so the (slow) edit distance is skipped for
    // candidates that cannot reach them: the distance is at least the
    // difference in length, which gives an upper bound for the score.
    const best: number[] = [];
    const target = profileOf(correct);
    const add = (pool: string[], bonus: number) => {
      for (const text of pool) {
        const key = normalizedAnswer(text);
        if (normalized.has(key) || seen.has(key)) continue;
        seen.add(key);
        const candidate = profileOf(text);
        const bound = resemblanceOf(target, candidate, Math.abs(target.lower.length - candidate.lower.length)) + bonus;
        if (best.length === 3 && bound + 1e-9 < best[2]) continue;
        const score = resemblanceOf(target, candidate, editDistance(target.lower, candidate.lower)) + bonus;
        ranked.push({ text, score });
        if (best.length < 3 || score > best[2]) {
          best.push(score);
          best.sort((x, y) => y - x);
          if (best.length > 3) best.pop();
        }
      }
    };
    // Forms from the lesson's own pattern and table (le → les, me, te) and
    // answers from the same lesson are the most instructive wrong answers.
    if (wordCount(correct) === 1) add(patternWords, 0.45);
    add(lessonAnswers, 0.25);
    add(unitAnswers, 0.1);
    add(courseAnswers, 0);
    const distractors = ranked.sort((x, y) => y.score - x.score || x.text.localeCompare(y.text)).slice(0, 3).map(({ text }) => text);
    if (distractors.length === 0) return exercise;
    const options = [...distractors];
    let seed = 0;
    for (let index = 0; index < exercise.prompt.length; index++) seed = (seed * 31 + exercise.prompt.charCodeAt(index)) | 0;
    const answer = Math.abs(seed) % (options.length + 1);
    options.splice(answer, 0, correct);
    // "Type: ich ___" is now a choice, so the instruction to type goes.
    return { type: 'choice', prompt: exercise.prompt.replace(/^(Type|Write)( the answer)?:\s*/i, ''), explain: exercise.explain, options, answer, accept: exercise.accept };
  };
  return {
    ...course,
    units: course.units.map((unit) => {
      const unitAnswers = answersOf(entriesForUnit(unit));
      const fix = (entry: Lesson | Reading) => entry.ex.map(convert(answersOf([entry]), unitAnswers, 'text' in entry ? [] : patternWordsOf(entry)));
      return {
        ...unit,
        lessons: unit.lessons.map((lesson) => ({ ...lesson, ex: fix(lesson) })),
        reading: unit.reading ? { ...unit.reading, ex: fix(unit.reading) } : unit.reading,
      };
    }),
  };
}

export function entriesForUnit(unit: Unit): (Lesson | Reading)[] {
  return unit.reading ? [...unit.lessons, unit.reading] : unit.lessons;
}

export const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type CefrLevel = typeof cefrLevels[number];

export const cefrNames: Record<CefrLevel, string> = {
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  B2: 'Upper intermediate',
  C1: 'Advanced',
  C2: 'Proficient',
};

// Teaching levels for the imported unit sequence, matched to what the units
// really teach: units 1–3 are beginner grammar (to be, to have, articles,
// present tense), 4–5 elementary (cases or pronouns, first past tense),
// 6–7 intermediate (subordinate clauses, conditional, passive).
// Irish unit 5 (numbers, question words) is beginner material and therefore
// comes right after the first two units.
const courseLevels: readonly CefrLevel[] = ['A1', 'A1', 'A1', 'A2', 'A2', 'B1', 'B1'];
const irishLevels: readonly CefrLevel[] = ['A1', 'A1', 'A2', 'A2', 'A1'];

// Lessons that sat too late (or too early) in the imported sequence.
// Ids stay the same, so saved progress is not affected.
const lessonMoves: Readonly<Record<string, { id: string; unit: number; at: number }[]>> = {
  // "haben" belongs next to "sein", before the accusative and modal verbs.
  de: [{ id: 'de7', unit: 0, at: 1 }],
  // Numbers, the time and question words are first-week material;
  // the perfect tense fits with the other past lesson.
  gsw: [
    { id: 'gsw24', unit: 1, at: 2 }, { id: 'gsw25', unit: 1, at: 3 }, { id: 'gsw26', unit: 1, at: 4 },
    { id: 'gsw6', unit: 4, at: 3 },
  ],
};

function reorderLessons(course: Course): Course {
  const moves = lessonMoves[course.id];
  if (!moves) return course;
  const units = course.units.map((unit) => ({ ...unit, lessons: [...unit.lessons] }));
  for (const move of moves) {
    const from = units.find((unit) => unit.lessons.some((lesson) => lesson.id === move.id));
    if (!from) throw new Error(`Lesson to move not found: ${move.id}`);
    const [lesson] = from.lessons.splice(from.lessons.findIndex((item) => item.id === move.id), 1);
    units[move.unit].lessons.splice(move.at, 0, lesson);
  }
  return { ...course, units };
}

export function levelForUnit(course: Course, index: number) {
  const level = course.units[index].level ?? (course.id === 'ga' ? irishLevels : courseLevels)[index];
  if (!level) throw new Error(`Missing course level for ${course.id}, unit ${index + 1}`);
  return level;
}

export type CourseEntry = Lesson | Reading;

export function courseSections(course: Course, grammarOnly: boolean) {
  const byLevel = new Map<CefrLevel, CourseEntry[]>();
  course.units.forEach((unit, index) => {
    const level = levelForUnit(course, index);
    const entries = grammarOnly ? unit.lessons : entriesForUnit(unit);
    const existing = byLevel.get(level);
    if (existing) existing.push(...entries);
    else byLevel.set(level, [...entries]);
  });
  return cefrLevels.map((level) => ({ key: level, level, data: byLevel.get(level) ?? [] }));
}

export function findLesson(id: string) {
  for (const course of courses) {
    for (const [index, unit] of course.units.entries()) {
      const entry = entriesForUnit(unit).find((item) => item.id === id);
      if (entry) return { entry, course, level: levelForUnit(course, index) };
    }
  }
}

/** normalizeAnswer() with a cache, for the many repeats while building the courses. */
const normalizedAnswers = new Map<string, string>();
function normalizedAnswer(answer: string) {
  let value = normalizedAnswers.get(answer);
  if (value === undefined) {
    value = normalizeAnswer(answer);
    normalizedAnswers.set(answer, value);
  }
  return value;
}

export function normalizeAnswer(answer: string) {
  return answer.normalize('NFC').trim().toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.!?…]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function shuffled<T>(items: T[]) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

// Units from all sources, each with an explicit level, ordered A1 → C2 so the
// learning path follows the CEFR levels. Sorting is stable within a level.
function withLevels(original: Course): Course {
  const course = reorderLessons(original);
  const base = course.units.map((unit, index) => ({
    ...unit,
    level: unit.level ?? (course.id === 'ga' ? irishLevels : courseLevels)[index],
  }));
  const units = [
    // Easy first steps (sounds, greetings) always come first.
    // The very first lesson of every course is its alphabet.
    ...(starterUnits[course.id] ?? []).map((unit, index) => (index === 0 && alphabetLessons[course.id]
      ? { ...unit, lessons: [alphabetLessons[course.id], ...unit.lessons] } : unit)),
    ...base,
    ...(basicsUnits[course.id] ?? []),
    ...(extraUnits[course.id] ?? []),
    ...(expansionUnits[course.id] ?? []),
    ...(advancedUnits[course.id] ?? []),
    ...(advancedMoreA[course.id] ?? []),
    ...(advancedMoreB[course.id] ?? []),
    ...(b2Main[course.id] ?? []),
    ...(upperUnits[course.id] ?? []),
    ...(varietyUnits[course.id] ?? []),
    ...vocabularyUnits(course.id),
    ...(grammarPlusUnits[course.id] ?? []),
    ...cultureUnits(course.id, [...base, ...(grammarPlusUnits[course.id] ?? [])].some((unit) => unit.level === 'A2') ? 'A2' : 'A1'),
  ].map((unit, order) => ({ unit, order }))
    .sort((a, b) => cefrLevels.indexOf(a.unit.level!) - cefrLevels.indexOf(b.unit.level!) || a.order - b.order)
    // "Unit 3 · Everyday grammar" → "Everyday grammar": the path shows the
    // level as a badge and numbers would be out of order after sorting.
    .map(({ unit }) => ({ ...unit, title: unit.title.replace(/^(Unit \d+|[ABC][12]) · /, '') }));
  return { ...course, units };
}

// Order inside each picker group: world languages, regional, revived, dialects.
const allCourses: Course[] = [
  ...(data as Course[]), portugueseCourse, croatianCourse, indonesianCourse,
  dutchCourse, norwegianCourse, arabicCourse, chineseCourse, japaneseCourse, turkishCourse, greekCourse, swedishCourse, slovakCourse, czechCourse, ukrainianCourse, danishCourse, romanianCourse, koreanCourse, finnishCourse, hungarianCourse, vietnameseCourse, bulgarianCourse, swahiliCourse, hebrewCourse, hindiCourse, estonianCourse, thaiCourse, tagalogCourse, icelandicCourse, persianCourse, lithuanianCourse, slovenianCourse, latvianCourse, albanianCourse, urduCourse, macedonianCourse, malayCourse, bengaliCourse, georgianCourse, armenianCourse, azerbaijaniCourse, kazakhCourse, uzbekCourse, esperantoCourse, mongolianCourse, amharicCourse, kyrgyzCourse, tajikCourse, nepaliCourse, yorubaCourse, galicianCourse, malteseCourse, afrikaansCourse, luxembourgishCourse, zuluCourse, belarusianCourse, frisianCourse, faroeseCourse, hausaCourse, somaliCourse, xhosaCourse, malagasyCourse, javaneseCourse, cebuanoCourse, kinyarwandaCourse, igboCourse, sesothoCourse, shonaCourse, oromoCourse, setswanaCourse, wolofCourse, haitianCourse, samoanCourse, lingalaCourse, twiCourse, tokPisinCourse, fijianCourse, ilocanoCourse, bambaraCourse, tonganCourse, chichewaCourse, lugandaCourse, tetumCourse, sundaneseCourse, kirundiCourse, eweCourse, tatarCourse, tsongaCourse, ladinoCourse, turkmenCourse, bashkirCourse, sepediCourse, kurmanjiCourse, sicilianCourse, venetianCourse, marathiCourse, punjabiCourse, tamilCourse, gujaratiCourse, teluguCourse, kannadaCourse, malayalamCourse, hiligaynonCourse, swatiCourse, laoCourse, khmerCourse, burmeseCourse, sinhalaCourse, odiaCourse, assameseCourse, papiamentoCourse, bislamaCourse, scotsCourse, tokiPonaCourse, tahitianCourse, aymaraCourse, interlinguaCourse, chamorroCourse, plautdietschCourse, soraniCourse, pashtoCourse, uyghurCourse, hmongCourse, srananCourse, mauritianCourse, naijaCourse, krioCourse, kabuverdianuCourse, cantoneseCourse, romaniCourse, seselwaCourse, patwaCourse, pidginHawaiiCourse, hokkienCourse, idoCourse, interslavicCourse, crimeanTatarCourse,
  catalanCourse, basqueCourse, welshCourse, romanshCourse, lowGermanCourse, neapolitanCourse, sardinianCourse, corsicanCourse,
  latinCourse, withLevelUnits(cornishCourse), withLevelUnits(manxCourse),
  ...[...endangeredEuropeCourses, ...endangeredWorldCourses].map((course) => withLevelUnits(asLanguageCourse(course))),
  withLevelUnits(germanDialectsCourse), swissDialectsCourse, ...swissSubCourses,
];

/** Stories ask about what happens first: extra content questions go in front. */
function withStoryQuestions(course: Course): Course {
  const extend = <T extends Lesson | Reading>(entry: T): T =>
    storyQuestions[entry.id] ? { ...entry, ex: [...storyQuestions[entry.id], ...entry.ex] } : entry;
  return {
    ...course,
    units: course.units.map((unit) => ({ ...unit, lessons: unit.lessons.map(extend), reading: unit.reading ? extend(unit.reading) : unit.reading })),
  };
}

/** Swiss German: one course for all of German-speaking Switzerland, taught in the
 * Zurich variety (there is no standard Swiss German); Bern, Valais, Grisons and
 * Walser German are its sub-courses. */
const asSwissGerman = (course: Course): Course => course.id === 'gsw' ? { ...course, name: 'Swiss German', category: 'world' } : course;

/** The courses as written (English explanations), e.g. for the public grammar pages. */
/**
 * A course whose units are built on first use. Building every course (levels,
 * story questions, choice options for typing exercises, translation) took most
 * of the app's start-up time, while a learner usually opens one course.
 */
function lazyCourse(course: Course, build: () => Unit[]): Course {
  const lazy = {} as Course;
  for (const key of Object.keys(course) as (keyof Course)[]) {
    if (key !== 'units') Object.defineProperty(lazy, key, { value: course[key], enumerable: true, writable: true, configurable: true });
  }
  let units: Unit[] | undefined;
  Object.defineProperty(lazy, 'units', {
    get: () => (units ??= build()),
    set: (value: Unit[]) => { units = value; },
    enumerable: true,
    configurable: true,
  });
  return lazy;
}

export const englishCourses: Course[] = allCourses
  .map(asSwissGerman)
  .map((course) => ({ ...course, category: course.category ?? (regionalCourses.has(course.id) ? 'regional' : 'world') }))
  .map((course) => lazyCourse(course, () => withoutTyping(withLevels(withStoryQuestions(course))).units));

const inAppLanguage = (language: string) => englishCourses.map((course) => {
  const dictionary = courseDictionary(course.id, language);
  if (!dictionary) return course;
  return lazyCourse(course, () => localizeCourse(course, dictionary, language).units);
});

/** All courses, with explanations in the app language where translated (English otherwise). */
export const courses: Course[] = inAppLanguage(getUiLanguage());
// Same array, new content: every module keeps its reference and sees the new language.
onUiLanguageChange(() => { courses.splice(0, courses.length, ...inAppLanguage(getUiLanguage())); });

/** Native plus second-language speakers in millions (rounded), to order world languages. */
export const speakersMillions: Record<string, number> = {
  en: 1500, zh: 1200, es: 560, ar: 420, fr: 310, pt: 265, ru: 255, id: 200, de: 135, ja: 125, tr: 90,
  it: 68, pl: 40, nl: 25, sh: 18, el: 13, sv: 13, sk: 7, no: 5, gsw: 5, yi: 0.6,
};

/** Languages with very little teaching material whose courses stop below B1
 * on purpose; the course card says so. Empty since December 2026: every
 * course now reaches at least B1 (content/small-languages-levels.ts). */
export const limitedLevelCourses = new Set<string>();

/** World-language courses that are still small (under 20 lessons) are shown as “coming soon”. */
export function comingSoon(course: Course) {
  return (course.category ?? 'world') === 'world' && course.units.flatMap(entriesForUnit).length < 20;
}
