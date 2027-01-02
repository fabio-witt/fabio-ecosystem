import { extraThemes } from '../../vocabulary/extra-themes';
import { romanizations } from '../../vocabulary/romanizations';
import themeData from '../../vocabulary/themes.json';
import { withArticle } from '../../vocabulary/de-nouns';
import { pictureFor } from './word-pictures';

import type { CefrLevel, Exercise, Lesson } from '../catalog';

// Vocabulary lessons on the learning path, built from the reviewed word themes
// (src/features/vocabulary). One lesson per theme: the words, example
// sentences from the theme, matching, recognition and recall in both
// directions. Ids are stable as long as the theme order stays the same, and
// every id must exist in private.learn_entries (see *_vocabulary_lessons.sql).

type Theme = { title: string; words: string[][]; examples: { text: string; translation?: string; reading?: string }[] };
type VocabUnit = { title: string; level: CefrLevel; lessons: Lesson[] };

const themes = themeData as Partial<Record<string, Theme[]>>;

/** The first ten base themes are A1, the next ten A2; added themes by topic. */
const extraLevels: Record<string, CefrLevel> = {
  // Courses without base themes start with these.
  'First words': 'A1', 'Numbers and quantities': 'A1', 'Family and people': 'A1', Home: 'A1', Food: 'A1',
  'Time and calendar': 'A1', 'Everyday verbs': 'A1', 'Body and health': 'A1', 'Travel and transport': 'A1', 'Clothing and shopping': 'A1',
  'Money and shopping': 'A2', Money: 'A2', Emergencies: 'A2', 'Emergencies and safety': 'A2',
  Celebrations: 'A2', 'Celebrations and holidays': 'A2', Media: 'B1', 'Media and news': 'B1',
  Environment: 'B1', 'Environment and climate': 'B1',
};

function seed(text: string) {
  let value = 0;
  for (let i = 0; i < text.length; i++) value = (value * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(value);
}

/** Up to `count` other entries from the same theme, picked deterministically. */
function others<T>(items: T[], skip: number, count: number, salt: string) {
  return items
    .map((item, index) => ({ item, index, order: seed(`${salt}${index}`) }))
    .filter(({ index }) => index !== skip)
    .sort((a, b) => a.order - b.order)
    .slice(0, count)
    .map(({ item }) => item);
}

function firstOptions(answer: string, pool: string[]) {
  const seen = new Set([answer.toLowerCase()]);
  const options = [answer];
  for (const option of pool) {
    if (seen.has(option.toLowerCase())) continue;
    seen.add(option.toLowerCase());
    options.push(option);
    if (options.length === 4) break;
  }
  return options;
}

/** The answer and three others; words of a similar length when the answer would stand out. */
function uniqueOptions(answer: string, pool: string[]) {
  const options = firstOptions(answer, pool);
  const longest = Math.max(...options.slice(1).map((option) => option.length));
  return answer.length > longest * 1.5 ? firstOptions(answer, [...pool].sort((x, y) => y.length - x.length)) : options;
}

function themeLesson(courseId: string, id: string, theme: Theme): Lesson | undefined {
  const pairs = theme.words
    .filter((word): word is [string, string] => !!word[0] && !!word[1] && word[0] !== word[1])
    .map(([word, meaning]) => [withArticle(courseId, word), meaning] as [string, string])
    .filter(([word, meaning]) => word.length <= 40 && meaning.length <= 50);
  if (pairs.length < 8) return undefined;

  const examples = theme.examples
    .filter((example) => example.translation && example.text.split(/\s+/).length <= 18)
    .slice(0, 2)
    .map(({ text, translation, reading }) => [text, reading ? `${reading}: ${translation}` : translation!] as [string, string]);
  // Other scripts: how a word sounds. In examples it stands before the meaning
  // (“ppang: bread”), which bareMeaning() takes off again for questions.
  const readings = romanizations[courseId] ?? {};
  const spoken = (word: string) => (readings[word] ? `${word} (${readings[word]})` : word);
  const shown: [string, string][] = examples.length >= 2 ? examples : [...examples, ...pairs.slice(0, 3 - examples.length)
    .map(([word, meaning]) => [word, readings[word] ? `${readings[word]}: ${meaning}` : meaning] as [string, string])];

  const ex: Exercise[] = [
    { type: 'match', prompt: 'Match the words', pairs: pairs.slice(0, 4) },
  ];
  // Picture questions: up to two words a picture shows without doubt.
  // English words are the target in the English course, the meaning elsewhere.
  const english = (word: string, meaning: string) => courseId === 'en' ? word : meaning;
  pairs.map((pair, index) => ({ pair, index, picture: pictureFor(english(...pair)) }))
    .filter((item) => item.picture)
    .slice(0, 2)
    .forEach(({ pair: [word], index, picture }) => {
      const options = uniqueOptions(word, others(pairs.filter(([w, m]) => !pictureFor(english(w, m)) || pictureFor(english(w, m)) !== picture).map(([w]) => w), index, 20, id + picture));
      if (options.length >= 3) ex.push({ type: 'choice', prompt: 'Which word is this?', picture, options, answer: 0, explain: `${picture} = ${spoken(word)}` });
    });
  ex.push({ type: 'match', prompt: 'Match the words', pairs: pairs.slice(4, 8) });
  // Recognition: word → meaning; recall: meaning → word.
  for (const index of [8, 10, 12].filter((i) => i < pairs.length)) {
    const [word, meaning] = pairs[index];
    const options = uniqueOptions(meaning, others(pairs.map(([, m]) => m), index, 20, id + word));
    if (options.length >= 3) ex.push({ type: 'choice', prompt: `What does “${word}” mean?`, options, answer: 0, explain: `${spoken(word)} = ${meaning}` });
  }
  for (const index of [9, 11, 13].filter((i) => i < pairs.length)) {
    const [word, meaning] = pairs[index];
    const options = uniqueOptions(word, others(pairs.map(([w]) => w), index, 20, id + meaning));
    if (options.length >= 3) ex.push({ type: 'choice', prompt: `How do you say “${meaning}”?`, options, answer: 0, explain: `${meaning} = ${spoken(word)}` });
  }
  if (pairs.length >= 16) ex.push({ type: 'match', prompt: 'Match the words', pairs: pairs.slice(14, 18) });

  const title = theme.title === 'Home' ? 'At home' : theme.title;
  return {
    id,
    title: `Words: ${title}`,
    rule: `${pairs.length} useful words and expressions for “${title}”. Read them, listen to them, then practise until they feel familiar. Words you find hard can be saved with ☆ and come back in the vocabulary trainer.`,
    structure: pairs.slice(0, 10).map(([word, meaning]) => `${spoken(word)} = ${meaning}`).join(' · '),
    examples: shown,
    tip: courseId === 'de'
      ? 'Learn every noun with its article: der (blue), die (red), das (green). The colour helps you remember it.'
      : 'Say each word out loud once. Words you have spoken are easier to remember than words you have only read.',
    ex,
  };
}

/**
 * English themes only list English words (the app explains in English), so the
 * English course uses the German themes the other way round: English word →
 * German meaning, with the German article.
 */
function reversedGerman(list: Theme[] | undefined): Theme[] {
  return (list ?? []).map((theme) => ({
    ...theme,
    words: theme.words.filter(([word, meaning]) => word && meaning).map(([word, meaning]) => [meaning, withArticle('de', word)]),
    examples: theme.examples.filter((example) => example.translation)
      .map((example) => ({ text: example.translation!, translation: example.text })),
  }));
}

function baseThemes(courseId: string) {
  return courseId === 'en' ? reversedGerman(themes.de) : themes[courseId] ?? [];
}

function addedThemes(courseId: string): Theme[] {
  return courseId === 'en' ? reversedGerman(extraThemes.de as Theme[] | undefined) : (extraThemes[courseId] ?? []) as Theme[];
}

/** Vocabulary units for a course: up to five theme lessons per unit, grouped by level. */
export function vocabularyUnits(courseId: string): VocabUnit[] {
  const base = baseThemes(courseId);
  const seenTitles = new Set(base.map((theme) => theme.title.toLowerCase()));
  const items: { level: CefrLevel; lesson: Lesson }[] = [];
  base.forEach((theme, index) => {
    const lesson = themeLesson(courseId, `${courseId}-w${index + 1}`, theme);
    if (lesson) items.push({ level: index < 10 ? 'A1' : 'A2', lesson });
  });
  addedThemes(courseId).forEach((theme, index) => {
    if (seenTitles.has(theme.title.toLowerCase())) return;
    const lesson = themeLesson(courseId, `${courseId}-wx${index + 1}`, theme);
    if (lesson) items.push({ level: extraLevels[theme.title] ?? 'A2', lesson });
  });
  const units: VocabUnit[] = [];
  for (const level of ['A1', 'A2', 'B1'] as CefrLevel[]) {
    const lessons = items.filter((item) => item.level === level).map((item) => item.lesson);
    for (let i = 0; i < lessons.length; i += 5) {
      units.push({ title: `Vocabulary ${Math.floor(i / 5) + 1}`, level, lessons: lessons.slice(i, i + 5) });
    }
  }
  return units;
}
