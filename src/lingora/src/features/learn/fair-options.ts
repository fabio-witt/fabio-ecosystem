import { entriesForUnit, type Course, type Exercise, type Lesson, type Reading } from './catalog-core';

/**
 * "“pleso” is … a mountain lake / a hut / a peak": the only long option is
 * the right one. For questions about a meaning, the wrong options are then
 * replaced with meanings of about the same length from other questions of the
 * course. Questions of another kind stay as written.
 */
type Choice = Extract<Exercise, { type: 'choice' }>;
type Kind = 'means' | 'is' | 'say';

function kindOf(prompt: string): Kind | undefined {
  if (/^[“"„«][^”"“»]+[”"“»](?: \([^)]*\))?,? (?:here |can |usually |literally )*(?:means?|asks?) ?…$/u.test(prompt) || /^What does [“"][^”"]+[”"] mean\?$/u.test(prompt)) return 'means';
  if (/^[“"„«][^”"“»]+[”"“»] is ?…$/u.test(prompt)) return 'is';
  if (/^How do you say [“"][^”"]+[”"]\?$/u.test(prompt)) return 'say';
  return undefined;
}

const wrongOptions = (exercise: Choice) => exercise.options.filter((_, index) => index !== exercise.answer);

/** The right answer is clearly longer than every other option. */
export function standsOut(exercise: Choice) {
  const right = exercise.options[exercise.answer].length;
  return right >= 14 && right >= 1.8 * Math.max(...wrongOptions(exercise).map((option) => option.length));
}

const small = new Set(['a', 'an', 'the', 'to', 'of', 'in', 'on', 'it', 'is', 'and', 'or', 'i', 'you', 'be', 'for', 'at', 'not', 'no']);
const wordsOf = (text: string) => (text.toLowerCase().match(/[\p{L}\p{M}]+/gu) ?? []).filter((word) => !small.has(word));
/** to …, a …, I …, a question, or anything else: wrong options have the same form. */
const formOf = (text: string) => [/^to /.test(text), /^(?:an?|the) /.test(text), /^(?:I|we|you|he|she|it|they|my) /i.test(text), text.endsWith('?'),
  /[.!]$/.test(text), text[0] !== text[0].toLowerCase()].map(Number).join('');

export function withFairOptions(course: Course): Course {
  const pools: Record<Kind, string[]> = { means: [], is: [], say: [] };
  for (const entry of course.units.flatMap(entriesForUnit)) {
    if ('alphabet' in entry && entry.alphabet) continue;
    for (const exercise of entry.ex) {
      const kind = exercise.type === 'choice' ? kindOf(exercise.prompt) : undefined;
      if (kind) pools[kind].push((exercise as Choice).options[(exercise as Choice).answer]);
    }
  }
  const fix = (exercise: Exercise): Exercise => {
    if (exercise.type !== 'choice' || exercise.accept || !standsOut(exercise)) return exercise;
    const kind = kindOf(exercise.prompt);
    if (!kind) return exercise;
    const right = exercise.options[exercise.answer];
    const wrong = wrongOptions(exercise);
    const used = new Set([right, ...wrong].flatMap(wordsOf));
    const quoted = new Set(wordsOf(exercise.prompt));
    const picked: string[] = [];
    const candidates = [...new Set(pools[kind])]
      .filter((text) => !text.startsWith('(') && formOf(text) === formOf(right) && text.length >= right.length * 0.65 && text.length <= right.length * 1.5)
      .map((text) => ({ text, distance: Math.abs(text.length - right.length) }))
      .sort((a, b) => a.distance - b.distance || (a.text < b.text ? -1 : 1));
    for (const { text } of candidates) {
      const words = wordsOf(text);
      // Nothing that shares a word with the answer: it could be right as well.
      if (words.some((word) => used.has(word) || quoted.has(word))) continue;
      picked.push(text);
      words.forEach((word) => used.add(word));
      if (picked.length === 2) break;
    }
    if (!picked.length) return exercise;
    const rest = [...picked, ...wrong].slice(0, wrong.length);
    const options = [...rest.slice(0, exercise.answer), right, ...rest.slice(exercise.answer)];
    return { ...exercise, options };
  };
  const entry = <T extends Lesson | Reading>(item: T): T => ({ ...item, ex: item.ex.map(fix) });
  return {
    ...course,
    units: course.units.map((unit) => ({ ...unit, lessons: unit.lessons.map(entry), reading: unit.reading ? entry(unit.reading) : unit.reading })),
  };
}
