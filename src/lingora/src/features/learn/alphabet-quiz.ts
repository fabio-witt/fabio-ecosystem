/**
 * A short, easy quiz after the alphabet page, made from the letters table.
 *
 * The alphabet is the first lesson of most courses. It used to be a page to
 * read without any exercise, and most people who left after one lesson left
 * right there: nothing to do, nothing achieved. Now it ends with five easy
 * questions about letters and words the learner has just seen.
 *
 * Pure and deterministic, so saved drafts keep their positions.
 */
import type { Exercise, Lesson } from './catalog';

type Letter = NonNullable<Lesson['alphabet']>[number];

const LETTERS = 3;
/** Without example words to ask about (English for beginners), all questions are about letters. */
const LETTERS_ONLY = 5;
const MIN_LETTERS = 4;

function seedOf(text: string) {
  let seed = 0;
  for (let index = 0; index < text.length; index++) seed = (seed * 31 + text.charCodeAt(index)) | 0;
  return Math.abs(seed);
}

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}+/gu, '').toLocaleLowerCase();
/** English teaches the names of the letters: “name "jee"” → “jee”. */
const letterName = (sound: string) => /^\p{L}+ ["“„«](.+)["”“»]$/u.exec(sound)?.[1];
/** The first letters of a sound description: "ny as in “canyon”" → "ny". */
const core = (sound: string) => plain(letterName(sound) ?? sound).split(/[\s,(/]/)[0];

/** Letters that do not sound the way an English reader expects teach the most. */
function surprising({ letter, sound }: Letter) {
  const sign = plain(letter);
  return !/^[a-z]+$/.test(sign) || letter.toLocaleLowerCase() !== sign || (sign.length === 1 && core(sound)[0] !== sign);
}

/** "k (always qu)" would give the letter q away. */
function givesAway({ letter, sound }: Letter) {
  const sign = plain(letter);
  const note = /\((.*)\)/.exec(plain(sound))?.[1] ?? '';
  return note.includes(sign) || plain(sound).split(/[^\p{L}]+/u).slice(1).includes(sign);
}

/** Cyrillic letters that look Latin but sound different: the classic trap, so they come first. */
const LOOKALIKE = /^[внрсух]$/;
const rank = (item: Letter) => (givesAway(item) ? 3 : LOOKALIKE.test(plain(item.letter)) ? 0 : surprising(item) ? 1 : 2);

const usable = ({ letter, sound }: Letter) => !!letter && !!sound && sound.length <= 48;

/** Places `answer` among the wrong options, always at the same position for the same text. */
function choice(prompt: string, right: string, wrong: string[], explain: string): Exercise {
  const answer = seedOf(prompt) % (wrong.length + 1);
  const options = [...wrong];
  options.splice(answer, 0, right);
  return { type: 'choice', prompt, options, answer, explain };
}

const line = ({ letter, sound, example, meaning }: Letter) => `${letter} = ${sound} · ${example}${meaning ? ` = ${meaning}` : ''}`;

export function alphabetQuiz(lesson: Lesson): Exercise[] {
  const letters = (lesson.alphabet ?? []).filter(usable);
  if (letters.length < MIN_LETTERS) return [];
  const shuffled = [...letters].sort((a, b) => seedOf(a.letter + lesson.id) - seedOf(b.letter + lesson.id));
  const ordered = shuffled.map((item, position) => ({ item, position }))
    .sort((a, b) => rank(a.item) - rank(b.item) || a.position - b.position).map(({ item }) => item);

  // Letters with clearly different sounds.
  const wanted = letters.some(({ meaning }) => meaning) ? LETTERS : LETTERS_ONLY;
  const asked: Letter[] = [];
  for (const item of ordered) {
    if (asked.length < wanted && !asked.some((other) => core(other.sound) === core(item.sound))) asked.push(item);
  }
  const sounds = asked.flatMap((item, question) => {
    const wrong: string[] = [];
    const taken = new Set([core(item.sound)]);
    // Other wrong answers for every question, so the last one cannot be guessed from the first two.
    const start = question * 3;
    for (const other of [...ordered.slice(start), ...ordered.slice(0, start)]) {
      if (wrong.length === 2) break;
      // The same letter shape with a different mark would be a trap, not a beginner question.
      if (taken.has(core(other.sound)) || plain(other.letter) === plain(item.letter)) continue;
      taken.add(core(other.sound));
      wrong.push(letterName(other.sound) ?? other.sound);
    }
    return wrong.length === 2 ? [choice(
      letterName(item.sound) ? `What is the letter “${item.letter}” called?` : `How does “${item.letter}” sound?`,
      letterName(item.sound) ?? item.sound, wrong, line(item))] : [];
  });

  // The example words of the letters just asked, then more words of the table.
  const words: [string, string][] = [];
  for (const { example, meaning } of [...asked, ...ordered]) {
    if (words.length === 4) break;
    if (!example || !meaning || example.length > 24 || meaning.length > 28 || plain(example) === plain(meaning)) continue;
    if (words.some(([word, other]) => word === example || plain(other) === plain(meaning))) continue;
    words.push([example, meaning]);
  }
  const match: Exercise[] = words.length >= 3
    ? [{ type: 'match', prompt: 'Match each word with its meaning.', pairs: words }] : [];
  const word: Exercise[] = [];
  if (words.length === 4) {
    const [asking, ...others] = [words[seedOf(lesson.id) % words.length], ...words].filter((item, index, list) => list.indexOf(item) === index);
    word.push(choice(`What does “${asking[0]}” mean?`, asking[1], others.slice(0, 2).map(([, meaning]) => meaning), `${asking[0]} = ${asking[1]}`));
  }
  return [...sounds.slice(0, 2), ...match, ...sounds.slice(2), ...word];
}
