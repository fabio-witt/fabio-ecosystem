import { entriesForUnit, type Course, type Lesson } from '../catalog';

import { arabicVerbs } from './ar';
import { catalanVerbs } from './ca';
import { spanishVerbs } from './es';
import { germanVerbs } from './de';
import { greekVerbs } from './el';
import { swissGermanVerbs } from './gsw';
import { croatianVerbs } from './hr';
import { englishVerbs } from './en';
import { frenchVerbs } from './fr';
import { italianVerbs } from './it';
import { japaneseVerbs } from './ja';
import { latinVerbs } from './la';
import { dutchVerbs } from './nl';
import { norwegianVerbs } from './no';
import { polishVerbs } from './pl';
import { portugueseVerbs } from './pt';
import { russianVerbs } from './ru';
import { swedishVerbs } from './sv';
import { turkishVerbs } from './tr';
import { slovakVerbs } from './sk';
import { yiddishVerbs } from './yi';
import { romanshVerbs } from './rm';
import { welshVerbs } from './cy';
import { irishVerbs } from './ga';
import type { VerbBook } from './types';

export type { VerbBook, VerbTables, VerbTense } from './types';

/** Courses with a verb list (more languages follow). */
const books: Record<string, VerbBook> = {
  ca: catalanVerbs, sv: swedishVerbs, tr: turkishVerbs, ru: russianVerbs, pl: polishVerbs, ja: japaneseVerbs, el: greekVerbs, ar: arabicVerbs, de: germanVerbs, en: englishVerbs, nl: dutchVerbs, es: spanishVerbs, fr: frenchVerbs, it: italianVerbs, pt: portugueseVerbs,
  no: norwegianVerbs, sh: croatianVerbs, la: latinVerbs, gsw: swissGermanVerbs,
  sk: slovakVerbs, yi: yiddishVerbs, rm: romanshVerbs, cy: welshVerbs, ga: irishVerbs };

export function verbBookFor(courseId?: string): VerbBook | undefined {
  return courseId ? books[courseId] : undefined;
}

/** Arabic is often written without vowel marks: compare words without them (and with one alif). */
const bare = (text: string) => text.replace(/[\u064B-\u0652\u0670]/g, '').replace(/[أإآ]/g, 'ا');
const words = (text: string) => bare(text.toLowerCase()).split(/[^\p{L}]+/u).filter(Boolean);

/** Every form of every verb → its infinitive (the more frequent verb wins). */
const indexes = new Map<string, Map<string, string>>();
function formIndex(courseId: string, book: VerbBook) {
  const cached = indexes.get(courseId);
  if (cached) return cached;
  const index = new Map<string, string>();
  const skip = new Set(book.ambiguous ?? []);
  const seen = new Map<string, number>();
  const perVerb = book.verbs.map(([verb]) => {
    const tables = book.conjugate(verb);
    const forms = [verb, ...tables.extra.map(([, value]) => value), ...tables.tenses.flatMap((tense) => tense.rows.map(([, form]) => form))];
    const own = new Set(forms.flatMap(words).filter((word) => word.length > 1 && !skip.has(word)));
    own.forEach((word) => seen.set(word, (seen.get(word) ?? 0) + 1));
    return [verb, own] as const;
  });
  // Words in nearly every table are pronouns and particles (ich, que, che, para): they say nothing.
  const everywhere = book.verbs.length * 0.6;
  for (const [verb, own] of perVerb) {
    for (const word of own) if ((seen.get(word) ?? 0) < everywhere && !index.has(word)) index.set(word, verb);
  }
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
      if (book.matchInside) {
        // No spaces (Japanese): look for every known form of three or more characters inside the text.
        for (const [form, verb] of index) if (form.length >= 3 && text.includes(form)) learned.add(verb);
        continue;
      }
      for (const word of words(text)) {
        const verb = index.get(word);
        if (verb) learned.add(verb);
      }
    }
  }
  return learned;
}
