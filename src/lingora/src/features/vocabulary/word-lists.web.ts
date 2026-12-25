import type { WordLists } from './word-lists';

const lists = new Map<string, WordLists>();
const empty: WordLists = { themes: [], frequent: [] };

/** Called by catalog.web.ts when the file of a course arrives. */
export function setWordLists(courseId: string, words: WordLists) {
  lists.set(courseId, words);
}

export function wordLists(courseId: string): WordLists {
  return lists.get(courseId) ?? empty;
}
