/**
 * The parts of the course catalog that need no course content: types, levels
 * and small helpers. catalog.ts (everything built in: phones, tests, scripts)
 * and catalog.web.ts (content downloaded per course) both build on it.
 */
import { t } from '../../lib/i18n';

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
export const courseLevels: readonly CefrLevel[] = ['A1', 'A1', 'A1', 'A2', 'A2', 'B1', 'B1'];
export const irishLevels: readonly CefrLevel[] = ['A1', 'A1', 'A2', 'A2', 'A1'];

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

/**
 * A course whose units are built on first use. Building every course (levels,
 * story questions, choice options for typing exercises, translation) took most
 * of the app's start-up time, while a learner usually opens one course.
 */
export function lazyCourse(course: Course, build: () => Unit[]): Course {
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
