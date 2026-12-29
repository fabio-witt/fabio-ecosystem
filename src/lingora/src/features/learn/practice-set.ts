/**
 * The exercises of one lesson session.
 *
 * Every grammar lesson already has hand-written exercises. On top of that the
 * examples from the rule (sentence + translation) become three extra
 * exercises, so learners practise exactly the sentences they just read:
 *
 * - match: example sentences ↔ their meanings (warm-up)
 * - listen: hear a sentence and choose its meaning
 * - build: put a sentence together from its translation (hardest, last)
 *
 * Order goes from easy to hard: match → choice → listen → build → writing.
 * Pure and deterministic, so saved drafts and reviews keep their positions.
 */
import { asksAboutText, needsText } from './text-questions';
import { alphabetQuiz } from './alphabet-quiz';
import { canType } from './answer-check';
import type { Course, Exercise, Lesson, Reading } from './catalog';
import { bareMeaning } from './meaning';

export type PracticeItem = {
  exercise: Exercise;
  /** Position in the lesson's own exercises, for the mistake review. Generated items have none. */
  source?: number;
  generated?: 'match' | 'listen' | 'build' | 'dictation' | 'judge' | 'review' | 'alphabet';
  /** Type the answer instead of choosing it: the lesson ends with real production. */
  produce?: boolean;
  /** For mixed-in review questions: the earlier lesson they come from. */
  from?: string;
};

const MAX_TYPED = 2;

/** A gap exercise ("du ___ (können)") whose answer can be typed on a normal keyboard. */
function typeableGap(exercise: Exercise): exercise is Extract<Exercise, { type: 'choice' }> {
  return exercise.type === 'choice' && !exercise.audio && !!exercise.accept?.length
    && /_{2,}/.test(exercise.prompt) && exercise.options[exercise.answer].length <= 40 && canType(exercise.options[exercise.answer]);
}

/**
 * "Is this sentence right?" A gap sentence filled with either the right answer or
 * the most similar wrong one. Spotting mistakes is a skill of its own.
 */
export function judgeExercise(lesson: Lesson): PracticeItem | undefined {
  const gaps = lesson.ex.filter((exercise): exercise is Extract<Exercise, { type: 'choice' }> =>
    exercise.type === 'choice' && !exercise.audio && (exercise.prompt.match(/_{2,}/g) ?? []).length === 1
    && !exercise.prompt.includes('→') && exercise.options.length >= 2);
  if (!gaps.length) return undefined;
  const source = gaps[seedOf(lesson.id) % gaps.length];
  const right = source.options[source.answer];
  const wrongOptions = source.options.filter((_, index) => index !== source.answer);
  const showWrong = seedOf(lesson.id + 'judge') % 3 !== 0;
  const filled = showWrong ? wrongOptions[0] : right;
  const sentence = source.prompt.replace(/_{2,}/, filled);
  const correctSentence = source.prompt.replace(/_{2,}/, right);
  const explain = showWrong
    ? `✗ ${sentence}\n✓ ${correctSentence}${source.explain ? `\n${source.explain}` : ''}`
    : `✓ ${correctSentence}${source.explain ? `\n${source.explain}` : ''}`;
  return {
    generated: 'judge',
    exercise: { type: 'choice', prompt: `Right or wrong? ${sentence}`, options: ['✓ Right', '✗ Wrong'], answer: showWrong ? 1 : 0, explain },
  };
}

/**
 * One or two questions from the lessons just before this one, so earlier rules
 * stay fresh (mixed practice is remembered better than blocked practice).
 */
export function reviewItems(course: Course, entryId: string, count = 2): PracticeItem[] {
  const lessons = course.units.flatMap((unit) => unit.lessons);
  const index = lessons.findIndex((lesson) => lesson.id === entryId);
  if (index <= 0) return [];
  const items: PracticeItem[] = [];
  for (const previous of lessons.slice(Math.max(0, index - 4), index).reverse()) {
    if (needsText(previous)) continue;
    const candidates = previous.ex.filter((exercise) =>
      ((exercise.type === 'choice' && !exercise.audio) || exercise.type === 'build') && !asksAboutText(exercise));
    if (!candidates.length) continue;
    const exercise = candidates[seedOf(entryId + previous.id) % candidates.length];
    items.push({ generated: 'review', exercise, from: previous.title });
    if (items.length >= count) break;
  }
  return items;
}

const MAX_WORDS_BUILD = 9;

function seedOf(text: string) {
  let seed = 0;
  for (let index = 0; index < text.length; index++) seed = (seed * 31 + text.charCodeAt(index)) | 0;
  return Math.abs(seed);
}

// Word tiles without punctuation: "libros." would give the answer away.
const words = (text: string) => text.trim().split(/\s+/).map((word) => word.replace(/[.,!?;:…¿¡"“”«»]+/g, '')).filter(Boolean);
const clean = (text: string) => text.trim();

/** Examples that have a real translation and are short enough to practise. */
function usableExamples(lesson: Lesson) {
  return lesson.examples
    .filter((example): example is [string, string] => !!example[1] && clean(example[1]) !== clean(example[0]))
    .map(([text, meaning]) => [clean(text), clean(bareMeaning(text, meaning, lesson.id))] as [string, string])
    .filter(([text]) => text.length <= 80 && !/[_…]{2,}/.test(text))
    .filter(([text], index, list) => list.findIndex(([other]) => other === text) === index);
}

export function generatedExercises(lesson: Lesson, dictation = false): PracticeItem[] {
  const examples = usableExamples(lesson);
  const explain = lesson.structure || undefined;
  const items: PracticeItem[] = [];
  if (examples.length >= 3) {
    const pairs = examples.slice(0, 4).filter(([text, meaning]) => text.length <= 48 && meaning.length <= 48);
    const distinctMeanings = new Set(pairs.map(([, meaning]) => meaning.toLowerCase()));
    if (pairs.length >= 3 && distinctMeanings.size === pairs.length) {
      items.push({ generated: 'match', exercise: { type: 'match', prompt: pairs.every(([text]) => !/\s/.test(text)) ? 'Match each word with its meaning.' : 'Match each sentence with its meaning.', pairs } });
    }
    const [heard, meaning] = examples[0];
    const others = [...new Set(examples.slice(1).map(([, other]) => other))].filter((other) => other !== meaning).slice(0, 3);
    if (others.length >= 2) {
      const options = [...others];
      const answer = seedOf(heard) % (options.length + 1);
      options.splice(answer, 0, meaning);
      items.push({ generated: 'listen', exercise: { type: 'choice', prompt: 'Listen and choose the meaning.', audio: heard, options, answer, explain } });
    }
  }
  const buildable = examples.filter(([text]) => words(text).length >= 3 && words(text).length <= MAX_WORDS_BUILD);
  const target = buildable[buildable.length - 1];
  if (target) {
    const [text, meaning] = target;
    const inAnswer = new Set(words(text).map((word) => word.toLowerCase()));
    const extra = [...new Set(examples.flatMap(([other]) => words(other)))]
      .filter((word) => !inAnswer.has(word.toLowerCase()))
      .sort((a, b) => seedOf(a + text) - seedOf(b + text))
      .slice(0, 2);
    items.push({ generated: 'build', exercise: { type: 'build', prompt: `Translate: ${meaning}`, answer: words(text).join(' '), extra, explain } });
  }
  // Hard mode with audio: write down a sentence you hear (dictation).
  if (dictation) {
    const heard = examples.find(([text]) => words(text).length >= 3 && text.length <= 60);
    if (heard) {
      const plain = words(heard[0]).join(' ');
      items.push({ generated: 'dictation', exercise: { type: 'type', prompt: 'Listen and write what you hear.', audio: heard[0], accept: [heard[0], plain], explain: heard[1] } });
    }
  }
  return items;
}

const difficulty = (item: PracticeItem) => {
  if (item.generated === 'match') return 0;
  if (item.generated === 'judge') return 2.2;
  if (item.produce) return 3.5;
  if (item.generated === 'review') return 3.8;
  if (item.exercise.type === 'writing') return 5;
  if (item.generated === 'build') return 4;
  if (item.generated === 'dictation') return 4.5;
  if (item.generated === 'listen') return 2.5;
  return item.exercise.type === 'match' ? 1 : item.exercise.type === 'choice' ? 2 : 3;
};

/**
 * All exercises for a session, easy first: recognise → judge → produce → build →
 * review of earlier lessons → writing. Readings and workshops keep their own order.
 * Pure and deterministic, so saved drafts keep their positions.
 */
/** Exercises in the very first lessons: easy ones only, so beginners are not put off. */
const GENTLE_MAX = 6;

export function practiceSet(entry: Lesson | Reading, options: { dictation?: boolean; gentle?: boolean; course?: Course; typing?: boolean } = {}): PracticeItem[] {
  // The alphabet page ends with a short quiz about its own letters.
  if ('alphabet' in entry && entry.alphabet && !entry.ex.length) {
    return alphabetQuiz(entry).map((exercise) => ({ exercise, generated: 'alphabet' as const }));
  }
  // Without hard mode nothing needs the keyboard (it gets in the way on phones and
  // tablets): free writing and typed answers are left out. `source` keeps the original index.
  const own: PracticeItem[] = entry.ex.map((exercise, source) => ({ exercise, source }))
    .filter((item) => options.typing || (item.exercise.type !== 'writing' && item.exercise.type !== 'type'));
  if ('text' in entry || ('alphabet' in entry && entry.alphabet) || own.some((item) => item.exercise.type === 'writing')) return own;
  // The last gap questions of the lesson are typed, not chosen (only when typing is on).
  const gaps = own.filter((item) => typeableGap(item.exercise));
  if (options.typing && !options.gentle) for (const item of gaps.slice(-MAX_TYPED)) item.produce = true;
  const extra = generatedExercises(entry, options.dictation && !options.gentle)
    .filter((item) => !options.gentle || (item.generated !== 'build' && item.generated !== 'dictation'))
    .slice(0, options.gentle ? Math.max(0, GENTLE_MAX - own.length) : undefined);
  const judge = options.gentle ? null : judgeExercise(entry);
  const review = options.course && !options.gentle ? reviewItems(options.course, entry.id) : [];
  const sorted = [...own, ...extra, ...(judge ? [judge] : []), ...review]
    .map((item, position) => ({ item, position }))
    .sort((a, b) => difficulty(a.item) - difficulty(b.item) || a.position - b.position)
    .map(({ item }) => item);
  return sorted;
}
