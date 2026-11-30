/**
 * Plans a vocabulary training round. Each word gets the exercise that fits how
 * well it is known: new words are recognised (choose), known words are recalled
 * (type), well-known words are heard and typed. German nouns also get article
 * questions. Wrong words come back at the end of the same round.
 */
import { canType } from '@/features/learn/answer-check';
import type { ReviewSchedule } from '@/features/learn/practice-review';

import { germanNoun, withArticle } from './de-nouns';
import type { WordPair } from './pairs';

export type RoundKind = 'choose-meaning' | 'choose-word' | 'type-word' | 'listen-type' | 'listen-choose' | 'article';
export type Round = {
  pair: WordPair;
  kind: RoundKind;
  /** What counts as right (the first one is shown). */
  answers: string[];
  options: string[];
  /** A repeat of a word missed earlier in this round (not rated again). */
  retry?: boolean;
};

export const ROUND_WORDS = 10;

function shuffle<T>(items: T[], random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

const wordCount = (text: string) => text.trim().split(/\s+/).length;

/**
 * Wrong options that look like real candidates: same theme, similar length,
 * same number of words, and for German nouns other nouns.
 */
export function distractors(pair: WordPair, pool: WordPair[], pick: (p: WordPair) => string, courseId: string, count = 3) {
  const answer = pick(pair);
  const isNoun = !!germanNoun(courseId, pair.word);
  const seen = new Set([answer.toLowerCase()]);
  return pool
    .filter((item) => item.key !== pair.key)
    .map((item) => {
      const text = pick(item);
      const score = (item.topic && item.topic === pair.topic ? 3 : 0)
        - Math.abs(text.length - answer.length) / 4
        - Math.abs(wordCount(text) - wordCount(answer)) * 2
        + (isNoun === !!germanNoun(courseId, item.word) ? 2 : 0)
        + Math.random() * 2.5;
      return { text, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.text)
    .filter((text) => { const key = text.toLowerCase(); if (seen.has(key)) return false; seen.add(key); return true; })
    .slice(0, count);
}

function kindFor(pair: WordPair, schedule: ReviewSchedule | undefined, index: number, courseId: string,
  options: { listen: boolean; speak: boolean; type?: boolean }, nouns: { count: number }): RoundKind {
  if (options.listen) return 'listen-choose';
  const stage = schedule?.stage ?? -1;
  const typeable = canType(pair.word);
  // Every third known German noun (the first one included): which article?
  const noun = germanNoun(courseId, pair.word);
  if (stage >= 0 && noun && noun.gender !== 'pl' && nouns.count++ % 3 === 0) return 'article';
  if (stage < 0) return index % 2 === 0 ? 'choose-meaning' : 'choose-word';
  // Without typing (the default) known words are chosen, not typed: no keyboard on phones.
  if (stage === 0 || !typeable || !options.type) return index % 2 === 0 ? 'choose-word' : 'choose-meaning';
  if (stage >= 3 && options.speak && index % 2 === 0) return 'listen-type';
  return 'type-word';
}

export function makeRound(pair: WordPair, kind: RoundKind, pool: WordPair[], courseId: string): Round {
  const shown = (item: WordPair) => withArticle(courseId, item.word);
  switch (kind) {
    case 'choose-meaning':
    case 'listen-choose': {
      const answer = pair.meaning;
      return { pair, kind, answers: [answer], options: shuffle([answer, ...distractors(pair, pool, (p) => p.meaning, courseId)]) };
    }
    case 'choose-word': {
      const answer = shown(pair);
      return { pair, kind, answers: [answer], options: shuffle([answer, ...distractors(pair, pool, shown, courseId)]) };
    }
    case 'article': {
      const noun = germanNoun(courseId, pair.word)!;
      return { pair, kind, answers: [noun.article], options: ['der', 'die', 'das'] };
    }
    case 'type-word':
    case 'listen-type': {
      const answers = [shown(pair)];
      return { pair, kind, answers, options: [] };
    }
  }
}

export function buildRounds(pairs: WordPair[], schedule: Record<string, ReviewSchedule>, courseId: string, options: {
  listen: boolean; speak: boolean; newLeft: number; now?: number;
  /** Typing rounds (hard mode). Off by default. */
  type?: boolean;
}): Round[] {
  const now = options.now ?? Date.now();
  const due = shuffle(pairs.filter((pair) => schedule[pair.key] && schedule[pair.key].dueAt <= now))
    .sort((a, b) => schedule[a.key].dueAt - schedule[b.key].dueAt);
  const fresh = shuffle(pairs.filter((pair) => !schedule[pair.key])).slice(0, Math.max(0, options.newLeft));
  const rest = shuffle(pairs.filter((pair) => schedule[pair.key] && schedule[pair.key].dueAt > now))
    .sort((a, b) => schedule[a.key].dueAt - schedule[b.key].dueAt);
  // Due words first, but always a few new ones so the round feels fresh.
  const dueShare = due.slice(0, fresh.length ? ROUND_WORDS - Math.min(3, fresh.length) : ROUND_WORDS);
  const picked = [...dueShare, ...fresh, ...rest].slice(0, ROUND_WORDS);
  const nouns = { count: 0 };
  return shuffle(picked).map((pair, index) => makeRound(pair, kindFor(pair, schedule[pair.key], index, courseId, options, nouns), pairs, courseId));
}

/**
 * The repeat of a missed exercise at the end of the round. Typed words are typed
 * again (right after seeing the answer, that is what makes them stick); listening
 * becomes reading, so the repeat is about the word, not the audio.
 */
export function retryOf(round: Round, pool: WordPair[], courseId: string): Round {
  const kind: RoundKind = round.kind === 'listen-type' ? 'type-word'
    : round.kind === 'listen-choose' ? 'choose-meaning'
      : round.kind;
  return { ...makeRound(round.pair, kind, pool, courseId), retry: true };
}
