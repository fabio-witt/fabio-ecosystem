/**
 * Which words of an example sentence belong to the pattern of the rule.
 * Plain logic (no React), so the tests can run it over every course.
 */

export type SpotTask = { words: string[]; hits: number[]; meaning?: string };

/** "¿Cómo" → "cómo": a word without the punctuation around it. */
export const bareWord = (word: string) => word.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}\p{M}']+$/gu, '');

/** Only the part in the learned language: "Está completo. = It's full." → "Está completo." */
export function structureWords(structure: string) {
  const learned = structure.split(/\s+[|·]\s+/).map((item) => item.split(/\s[=→]\s/)[0]).join(' ');
  return new Set(learned.split(/[^\p{L}\p{M}']+/u).map((word) => word.toLowerCase()).filter((word) => word.length > 1));
}

/**
 * The sentence for "find the words of the pattern": short, with one to three
 * words of the pattern and at least one other word. Null when no example fits.
 */
export function spotTask(lesson: { structure?: string; examples: readonly (readonly [string, string?] | readonly string[])[] }): SpotTask | null {
  if (!lesson.structure) return null;
  const pattern = structureWords(lesson.structure);
  let best: SpotTask | null = null;
  for (const [sentence, meaning] of lesson.examples) {
    if (!sentence || /…|\.\.\.|\/|=|→/.test(sentence)) continue;
    const words = sentence.trim().split(/\s+/);
    if (words.length < 3 || words.length > 11) continue;
    const hits = words.flatMap((word, index) => pattern.has(bareWord(word)) ? [index] : []);
    const others = words.filter((word, index) => !hits.includes(index) && bareWord(word)).length;
    if (!hits.length || hits.length > 3 || !others) continue;
    // Sentences with more words around the pattern make the better task.
    if (!best || others > best.words.length - best.hits.length) best = { words, hits, meaning };
  }
  return best;
}

/** Splits "Me ___ Pablo." around its only gap; null for none, several, or right-to-left text. */
export function gapParts(prompt: string): [string, string] | null {
  const parts = prompt.split(/_{2,}/);
  if (parts.length !== 2 || /\n/.test(prompt) || /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(prompt)) return null;
  return [parts[0], parts[1]];
}
