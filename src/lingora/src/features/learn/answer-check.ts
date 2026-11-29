/**
 * Checks a typed answer like a patient teacher: small typos count, and when
 * something is wrong the learner hears what exactly (an accent, an ending,
 * the article, one word) instead of just "wrong".
 */
/** Typing only makes sense in the Latin alphabet (most people have no Cyrillic keyboard). */
export function canType(text: string) {
  return !/[Ͱ-ϿЀ-ӿ֐-ۿ぀-ヿ一-鿿]/.test(text);
}

export type Verdict = 'correct' | 'typo' | 'wrong';
export type Hint =
  | { kind: 'typo' }
  | { kind: 'accent' }
  | { kind: 'capital' }
  | { kind: 'missing-article'; article: string }
  | { kind: 'article'; expected: string; given: string }
  | { kind: 'ending'; expected: string; given: string }
  | { kind: 'word'; expected: string; given: string }
  | { kind: 'missing-word'; expected: string }
  | { kind: 'extra-word'; given: string }
  | { kind: 'order' };
export type CheckResult = { verdict: Verdict; expected: string; hint?: Hint };

const ARTICLES = new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'le', 'la', 'les', 'l', 'un', 'une', 'el', 'los', 'las', 'il', 'lo', 'gli', 'o', 'a', 'os', 'as', 'the', 'an']);

/** Lower case, single spaces, typographic quotes unified, end punctuation removed. */
export function normalizeAnswer(text: string) {
  return text
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .replace(/[“”„«»]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[\s.!?¡¿,;:…]+$/u, '')
    .replace(/^[¡¿]+/u, '')
    .toLowerCase();
}

/** Without accents and umlauts (ä → a, ß → ss), for "almost right" checks. */
function plain(text: string) {
  return text.replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function editDistance(a: string, b: string) {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    previous = current;
  }
  return previous[b.length];
}

/** How many typos a word of this length may have and still count. */
function allowedTypos(length: number) {
  return length >= 9 ? 2 : length >= 4 ? 1 : 0;
}

function words(text: string) {
  return text.split(' ').filter(Boolean);
}

function commonPrefix(a: string, b: string) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

/** Explains the first real difference between two sentences. */
function explain(expected: string, given: string): Hint | undefined {
  const want = words(expected);
  const got = words(given);
  if (want.length === got.length && [...want].sort().join(' ') === [...got].sort().join(' ')) return { kind: 'order' };
  if (got.length === want.length - 1 && ARTICLES.has(want[0]) && want.slice(1).join(' ') === got.join(' ')) {
    return { kind: 'missing-article', article: want[0] };
  }
  const length = Math.max(want.length, got.length);
  for (let i = 0; i < length; i++) {
    const w = want[i];
    const g = got[i];
    if (w === g) continue;
    if (w === undefined) return { kind: 'extra-word', given: g };
    if (g === undefined) return { kind: 'missing-word', expected: w };
    if (want.length > got.length && want[i + 1] === g) return { kind: 'missing-word', expected: w };
    if (got.length > want.length && got[i + 1] === w) return { kind: 'extra-word', given: g };
    if (ARTICLES.has(w) && ARTICLES.has(g)) return { kind: 'article', expected: w, given: g };
    const split = splitEnding(w, g);
    if (split) return { kind: 'ending', expected: split.expected || '–', given: split.given || '–' };
    const prefix = commonPrefix(w, g);
    if (prefix >= 3 && prefix >= Math.min(w.length, g.length) - 3) {
      return { kind: 'ending', expected: w.slice(prefix) || '–', given: g.slice(prefix) || '–' };
    }
    return { kind: 'word', expected: w, given: g };
  }
  return undefined;
}

/**
 * Compares a typed answer with the accepted answers. The first accepted
 * answer is the one shown to the learner.
 */
export function checkAnswer(given: string, accepted: string[], options: { caseMatters?: boolean } = {}): CheckResult {
  const expected = accepted[0] ?? '';
  const answer = normalizeAnswer(given);
  if (!answer) return { verdict: 'wrong', expected };
  const targets = accepted.map(normalizeAnswer);

  for (let i = 0; i < targets.length; i++) {
    if (answer !== targets[i]) continue;
    // German nouns: right word, but written in lower case.
    if (options.caseMatters && given.trim().replace(/[.!?]+$/, '') !== accepted[i].trim().replace(/[.!?]+$/, '')
      && given.trim().toLowerCase() === accepted[i].trim().toLowerCase()) {
      return { verdict: 'typo', expected: accepted[i], hint: { kind: 'capital' } };
    }
    return { verdict: 'correct', expected: accepted[i] };
  }

  for (let i = 0; i < targets.length; i++) {
    if (plain(answer) === plain(targets[i])) return { verdict: 'typo', expected: accepted[i], hint: { kind: 'accent' } };
  }

  // A missing article is not a typo: say which one.
  for (let i = 0; i < targets.length; i++) {
    const hint = explain(targets[i], answer);
    if (hint?.kind === 'missing-article' || hint?.kind === 'article') return { verdict: 'wrong', expected: accepted[i], hint };
  }

  for (let i = 0; i < targets.length; i++) {
    const target = targets[i];
    const distance = editDistance(plain(answer), plain(target));
    const budget = words(target).reduce((sum, word) => sum + allowedTypos(word.length), 0);
    if (distance <= Math.min(budget, 2) && words(answer).length === words(target).length) {
      const hint = explain(target, answer);
      // A wrong grammatical ending is a real mistake, not a typo.
      if (hint?.kind === 'ending' && distance > 0 && endsDiffer(accepted[i], given)) return { verdict: 'wrong', expected: accepted[i], hint };
      return { verdict: 'typo', expected: accepted[i], hint: { kind: 'typo' } };
    }
  }

  // Explain the difference to the closest accepted answer.
  let best = 0;
  let bestDistance = Infinity;
  targets.forEach((target, i) => {
    const distance = editDistance(answer, target);
    if (distance < bestDistance) { bestDistance = distance; best = i; }
  });
  return { verdict: 'wrong', expected: accepted[best], hint: explain(targets[best], answer) };
}

const ENDINGS = ['', 'e', 'en', 'em', 'er', 'es', 'n', 's', 'st', 't', 'te', 'ten', 'tet', 'est', 'et', 'a', 'o', 'as', 'os', 'is', 'ons', 'ez', 'ent', 'ais', 'ait', 'i', 'ia', 'io', 'ie'];

/** Same stem, different grammatical ending: meinem / meinen → { expected: 'em', given: 'en' }. */
function splitEnding(word: string, other: string) {
  let best: { expected: string; given: string; stem: number } | undefined;
  for (const a of ENDINGS) {
    if (!word.endsWith(a)) continue;
    const stem = word.slice(0, word.length - a.length);
    if (stem.length < 3 || !other.startsWith(stem)) continue;
    const b = other.slice(stem.length);
    if (a === b || !ENDINGS.includes(b)) continue;
    if (!best || stem.length > best.stem) best = { expected: a, given: b, stem: stem.length };
  }
  return best;
}

/**
 * True when a lower-case word (article, adjective, verb) has the wrong ending.
 * Capitalised words are left out: "Mutte" for "Mutter" is a typo, not grammar.
 */
function endsDiffer(target: string, answer: string) {
  const original = target.replace(/[.!?]+$/, '').split(/\s+/);
  const a = words(normalizeAnswer(answer));
  return words(normalizeAnswer(target)).some((word, i) => {
    const raw = original[i] ?? '';
    return raw === raw.toLowerCase() && !!a[i] && a[i] !== word && !!splitEnding(word, a[i]);
  });
}
