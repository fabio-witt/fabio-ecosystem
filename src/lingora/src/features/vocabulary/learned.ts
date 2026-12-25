/**
 * Your own vocabulary: every word you met in a finished lesson or passed in a
 * word station is counted, per course. Milestones: 2000 words = basic
 * vocabulary, 4000 = intermediate vocabulary, beyond = specialist vocabulary.
 *
 * Words are recognised with the course glossary (theme lists and the
 * frequency list with translations), so every counted word has a meaning.
 */
import type { Course, Exercise, Lesson, Reading } from '@/features/learn/catalog';

import { languageKey } from '@/features/learn/course-texts';

import { vocabularyFor } from './catalog';

export const MILESTONES = [
  { words: 2000, name: 'Basic vocabulary', icon: '🌱' },
  { words: 4000, name: 'Intermediate vocabulary', icon: '🌳' },
  { words: Infinity, name: 'Specialist vocabulary', icon: '🏔️' },
] as const;

const glossaries = new Map<string, Map<string, string>>();

/** lower-case word → meaning for one course. */
export function courseGlossary(course: Course) {
  const cached = glossaries.get(languageKey(course.id));
  if (cached) return cached;
  const catalog = vocabularyFor(course);
  const glossary = new Map<string, string>();
  for (const [word, meaning] of [...catalog.categories.flatMap((topic) => topic.words), ...catalog.frequency.words]) {
    const key = word.toLowerCase().trim();
    if (meaning && meaning !== word && !key.includes(' ') && !glossary.has(key)) glossary.set(key, meaning);
  }
  glossaries.set(languageKey(course.id), glossary);
  return glossary;
}

/** Splits text into lower-case words (letters and apostrophes only). */
export function wordsOf(text: string) {
  return (text.toLowerCase().match(/[\p{L}'’]+/gu) ?? []).map((word) => word.replace(/^['’]+|['’]+$/g, '')).filter((word) => word.length > 1);
}

function exerciseText(exercise: Exercise): string[] {
  switch (exercise.type) {
    case 'choice': return [exercise.options[exercise.answer]];
    case 'build': return [exercise.answer];
    case 'type': return exercise.accept.slice(0, 1);
    case 'match': return exercise.pairs.map(([left]) => left);
    default: return [];
  }
}

/** The glossary words a lesson teaches, in the order they appear. */
export function lessonWords(entry: Lesson | Reading, course: Course): string[] {
  const glossary = courseGlossary(course);
  const texts = 'text' in entry ? [entry.text] : [...entry.examples.map(([text]) => text), ...entry.ex.flatMap(exerciseText)];
  const seen = new Set<string>();
  for (const word of texts.flatMap(wordsOf)) if (glossary.has(word)) seen.add(word);
  return [...seen];
}

/** Current milestone and progress towards the next one. */
export function milestoneOf(count: number) {
  const index = MILESTONES.findIndex((item) => count < item.words);
  const current = MILESTONES[index];
  const previous = index > 0 ? MILESTONES[index - 1].words : 0;
  const share = current.words === Infinity ? 1 : (count - previous) / (current.words - previous);
  return { ...current, index, previous, share };
}

export type VocabItem = { word: string; meaning?: string; example?: string; exampleMeaning?: string };

/** Languages that write nouns with a capital letter (casing is kept). */
const capitalNouns = new Set(['de', 'gsw']);

const lowerForms = new Map<string, Set<string>>();

/** Words the course writes in lower case somewhere (so 'Ich' at a sentence start is 'ich'). */
function lowerCaseWords(course: Course) {
  const cached = lowerForms.get(languageKey(course.id));
  if (cached) return cached;
  const seen = new Set<string>();
  for (const unit of course.units) {
    for (const entry of [...unit.lessons, ...(unit.reading ? [unit.reading] : [])]) {
      const texts = 'text' in entry ? [entry.text] : entry.examples.map(([text]) => text);
      for (const token of texts.join(' ').match(/[\p{L}'’]+/gu) ?? []) if (token[0] === token[0].toLowerCase()) seen.add(token.toLowerCase());
    }
  }
  lowerForms.set(languageKey(course.id), seen);
  return seen;
}

/**
 * Every word that appears in a lesson: the example sentences and the reading
 * text count completely, exercises only with known glossary words (their
 * options can be English). Names are skipped. A word without a dictionary
 * meaning keeps the sentence it came from as context.
 */
export function lessonVocabulary(entry: Lesson | Reading, course: Course): VocabItem[] {
  const glossary = courseGlossary(course);
  const keepCase = capitalNouns.has(course.id);
  const lowerInCourse = lowerCaseWords(course);
  const found = new Map<string, VocabItem>();
  const names = new Set<string>();
  const lowerSeen = new Set<string>();
  const sentences: [string, string | undefined][] = 'text' in entry
    ? (entry.text.match(/[^.!?…]+[.!?…]*/gu) ?? []).map((sentence) => [sentence.trim(), undefined])
    : entry.examples.map(([text, meaning]) => [text, meaning]);
  for (const [sentence, meaning] of sentences) {
    const tokens = sentence.match(/[\p{L}'’]+/gu) ?? [];
    tokens.forEach((raw, index) => {
      const token = raw.replace(/^['’]+|['’]+$/g, '');
      if (token.length < 2) return;
      const key = token.toLowerCase();
      const capital = token[0] !== token[0].toLowerCase();
      if (!capital) lowerSeen.add(key);
      else if (index > 0 && !keepCase && !glossary.has(key)) names.add(key);
      // A capitalised word that stays capitalised in the translation is a name (Madrid, Berlin, Maria).
      if (capital && !glossary.has(key) && meaning && new RegExp(`(^|[^\\p{L}])${token}([^\\p{L}]|$)`, 'u').test(meaning)) names.add(key);
      if (found.has(key)) return;
      const shown = !capital || (!keepCase) || (index === 0 && lowerInCourse.has(key)) ? key : token;
      found.set(key, { word: shown, meaning: glossary.get(key), example: sentence, exampleMeaning: meaning });
    });
  }
  if (!('text' in entry)) {
    for (const letter of entry.alphabet ?? []) {
      const key = letter.example.toLowerCase().trim();
      if (key.length > 1 && !key.includes(' ') && !found.has(key)) found.set(key, { word: keepCase ? letter.example.trim() : key, meaning: letter.meaning ?? glossary.get(key) });
    }
    for (const word of entry.ex.flatMap(exerciseText).flatMap(wordsOf)) {
      if (glossary.has(word) && !found.has(word)) found.set(word, { word, meaning: glossary.get(word) });
    }
  }
  return [...found.entries()].filter(([key]) => !names.has(key) || lowerSeen.has(key)).map(([, item]) => item);
}

/**
 * All words of the finished lessons of a course (in course order), plus the
 * words added on this device (word stations, earlier lessons).
 */
export function collectVocabulary(course: Course, done: (id: string) => boolean, stored: string[] = []): VocabItem[] {
  const glossary = courseGlossary(course);
  const all = new Map<string, VocabItem>();
  for (const unit of course.units) {
    for (const entry of [...unit.lessons, ...(unit.reading ? [unit.reading] : [])]) {
      if (!done(entry.id)) continue;
      for (const item of lessonVocabulary(entry, course)) {
        const key = item.word.toLowerCase();
        if (!all.has(key)) all.set(key, item);
      }
    }
  }
  for (const word of stored) {
    const key = word.toLowerCase();
    if (!all.has(key)) all.set(key, { word, meaning: glossary.get(key) });
  }
  return [...all.values()];
}
