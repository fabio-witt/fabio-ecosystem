import { entriesForUnit, type Course, type Lesson } from '../catalog';

import { spanishVerbs } from './es';
import { frenchVerbs } from './fr';
import { italianVerbs } from './it';
import { portugueseVerbs } from './pt';
import type { VerbBook } from './types';

export type { VerbBook, VerbTables, VerbTense } from './types';

/** Courses with a verb list (more languages follow). */
const books: Record<string, VerbBook> = { es: spanishVerbs, fr: frenchVerbs, it: italianVerbs, pt: portugueseVerbs };

export function verbBookFor(courseId?: string): VerbBook | undefined {
  return courseId ? books[courseId] : undefined;
}

const words = (text: string) => text.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);

/** Every form of every verb → its infinitive (the more frequent verb wins). */
const indexes = new Map<string, Map<string, string>>();
function formIndex(courseId: string, book: VerbBook) {
  const cached = indexes.get(courseId);
  if (cached) return cached;
  const index = new Map<string, string>();
  const skip = new Set(book.ambiguous ?? []);
  for (const [verb] of book.verbs) {
    const tables = book.conjugate(verb);
    const forms = [verb, ...tables.extra.map(([, value]) => value), ...tables.tenses.flatMap((tense) => tense.rows.map(([, form]) => form))];
    for (const form of forms) {
      for (const word of words(form)) {
        if (word.length > 1 && !skip.has(word) && !index.has(word) && word !== 'no') index.set(word, verb);
      }
    }
  }
  // Auxiliary forms alone (he, ha, había) only count for the auxiliary itself.
  indexes.set(courseId, index);
  return index;
}

/**
 * The verbs someone has met on the path: every verb with a form in a lesson
 * they finished (its examples, pattern and tables).
 */
export function learnedVerbs(course: Course, scores?: Record<string, number>): Set<string> {
  const book = verbBookFor(course.id);
  const learned = new Set<string>();
  if (!book || !scores) return learned;
  const index = formIndex(course.id, book);
  for (const unit of course.units) {
    for (const entry of entriesForUnit(unit)) {
      if (scores[entry.id] === undefined || !('rule' in entry)) continue;
      const lesson = entry as Lesson;
      const text = [
        lesson.structure,
        ...lesson.examples.map(([example]) => example),
        ...(lesson.table?.rows.flat() ?? []),
      ].join(' ');
      for (const word of words(text)) {
        const verb = index.get(word);
        if (verb) learned.add(verb);
      }
    }
  }
  return learned;
}
