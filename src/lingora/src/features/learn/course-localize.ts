/**
 * Course content in the app language. Lessons are written with English
 * explanations; src/i18n/course/<language>.ts maps those English texts
 * (rules, tips, titles, example meanings, exercise questions and hints) to the
 * app language. Anything without an entry stays English, the sentences of the
 * language being learned are never touched.
 *
 * Pure logic (no React Native) so it can be tested in Node.
 */
import type { Course, Exercise, Lesson, Reading, Unit } from './catalog';

export type CourseDictionary = Record<string, string>;
type Language = 'ru' | 'de' | 'es' | 'uk';

/** Prompt patterns whose quoted or trailing part is English: only that part is looked up. */
const PROMPT_FORMS: { pattern: RegExp; render: Record<Language, (part: string) => string>; translatePart: boolean }[] = [
  {
    pattern: /^How do you say [“"]([^“”"]+)[”"]\?$/,
    translatePart: true,
    render: { ru: (x) => `Как сказать «${x}»?`, de: (x) => `Wie sagt man «${x}»?`, es: (x) => `¿Cómo se dice «${x}»?`, uk: (x) => `Як сказати «${x}»?` },
  },
  {
    pattern: /^What does [“"]([^“”"]+)[”"] mean\?$/,
    translatePart: false,
    render: { ru: (x) => `Что значит «${x}»?`, de: (x) => `Was bedeutet «${x}»?`, es: (x) => `¿Qué significa «${x}»?`, uk: (x) => `Що означає «${x}»?` },
  },
  {
    pattern: /^Build: [“"]?(.+?)[”"]?$/,
    translatePart: true,
    render: { ru: (x) => `Составь: ${x}`, de: (x) => `Bilde: ${x}`, es: (x) => `Construye: ${x}`, uk: (x) => `Склади: ${x}` },
  },
  {
    pattern: /^Translate: [“"]?(.+?)[”"]?$/,
    translatePart: true,
    render: { ru: (x) => `Переведи: ${x}`, de: (x) => `Übersetze: ${x}`, es: (x) => `Traduce: ${x}`, uk: (x) => `Переклади: ${x}` },
  },
  {
    pattern: /^Write: [“"]?(.+?)[”"]?$/,
    translatePart: true,
    render: { ru: (x) => `Напиши: ${x}`, de: (x) => `Schreibe: ${x}`, es: (x) => `Escribe: ${x}`, uk: (x) => `Напиши: ${x}` },
  },
  {
    pattern: /^Listen: (.+)$/,
    translatePart: true,
    render: { ru: (x) => `Послушай: ${x}`, de: (x) => `Hör zu: ${x}`, es: (x) => `Escucha: ${x}`, uk: (x) => `Послухай: ${x}` },
  },
];

/** The English parts of a prompt that need a dictionary entry (used by the translation tools). */
export function promptParts(prompt: string): string[] {
  for (const form of PROMPT_FORMS) {
    const match = form.pattern.exec(prompt);
    if (match) return form.translatePart ? [match[1]] : [];
  }
  return [prompt];
}

export function localizePrompt(prompt: string, dictionary: CourseDictionary, language: Language): { text: string; translated: boolean } {
  for (const form of PROMPT_FORMS) {
    const match = form.pattern.exec(prompt);
    if (!match) continue;
    if (form.translatePart) {
      const part = dictionary[match[1]];
      return part ? { text: form.render[language](part), translated: true } : { text: prompt, translated: false };
    }
    return { text: form.render[language](match[1]), translated: true };
  }
  const whole = dictionary[prompt];
  return whole ? { text: whole, translated: true } : { text: prompt, translated: false };
}

/** Options and match answers are translated only as a whole set, so a target-language word
 * that happens to look like an English one ("Hotel", "Name") is never swapped on its own. */
function allKnown(items: string[], dictionary: CourseDictionary) {
  return items.length > 0 && items.every((item) => dictionary[item] !== undefined);
}

function localizeExercise(exercise: Exercise, dictionary: CourseDictionary, language: Language): Exercise {
  const tr = (text: string | undefined) => (text ? dictionary[text] ?? text : text);
  const prompt = localizePrompt(exercise.prompt, dictionary, language);
  const base = { ...exercise, prompt: prompt.text, explain: tr(exercise.explain) };
  if (exercise.type === 'choice' && prompt.translated && !PROMPT_FORMS[0].pattern.test(exercise.prompt) && allKnown(exercise.options, dictionary)) {
    return { ...base, options: exercise.options.map((option) => dictionary[option]) } as Exercise;
  }
  if (exercise.type === 'match') {
    const rights = exercise.pairs.map(([, right]) => right);
    const translateRights = allKnown(rights, dictionary);
    // Left items are target-language words; only a hint in brackets ("sie (she)") is translated.
    const left = (item: string) => (item.includes('(') ? dictionary[item] ?? item : item);
    return { ...base, pairs: exercise.pairs.map(([l, r]) => [left(l), translateRights ? dictionary[r] : r]) } as Exercise;
  }
  return base as Exercise;
}

function localizeEntry<T extends Lesson | Reading>(entry: T, dictionary: CourseDictionary, language: Language): T {
  const tr = (text: string | undefined) => (text ? dictionary[text] ?? text : text);
  const ex = entry.ex.map((exercise) => localizeExercise(exercise, dictionary, language));
  if ('text' in entry) return { ...entry, title: tr(entry.title)!, tr: tr(entry.tr), ex } as T;
  const lesson = entry as Lesson;
  return {
    ...lesson,
    title: tr(lesson.title)!,
    rule: tr(lesson.rule)!,
    structure: tr(lesson.structure)!,
    tip: tr(lesson.tip)!,
    more: tr(lesson.more),
    examples: lesson.examples.map(([text, meaning]) => [text, tr(meaning)]),
    table: lesson.table && { head: lesson.table.head.map((cell) => tr(cell)!), rows: lesson.table.rows.map((row) => row.map((cell) => tr(cell)!)) },
    alphabet: lesson.alphabet?.map((letter) => ({ ...letter, sound: tr(letter.sound)!, meaning: tr(letter.meaning) })),
    ex,
  } as unknown as T;
}

/** The course with its explanations in the app language (unchanged without a dictionary). */
export function localizeCourse(course: Course, dictionary: CourseDictionary | undefined, language: string): Course {
  if (!dictionary || (language !== 'ru' && language !== 'de' && language !== 'es' && language !== 'uk')) return course;
  const tr = (text: string) => dictionary[text] ?? text;
  return {
    ...course,
    units: course.units.map((unit): Unit => ({
      ...unit,
      title: tr(unit.title),
      lessons: unit.lessons.map((lesson) => localizeEntry(lesson, dictionary, language)),
      reading: unit.reading && localizeEntry(unit.reading, dictionary, language),
    })),
  };
}
