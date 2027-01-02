import { extraThemes } from './extra-themes';
import frequencyData from './frequency.json';
import { romanizations } from './romanizations';
import themeData from './themes.json';

export type RawTheme = { title: string; words: string[][]; examples: { text: string; translation?: string; focus: number; review: number; reading?: string }[] };
/** `readings`: how words of another script sound (word → romanization). */
export type WordLists = { themes: RawTheme[]; frequent: string[]; readings?: Readonly<Record<string, string>> };

const themes = themeData as Partial<Record<string, RawTheme[]>>;
const frequencies: Partial<Record<string, string[]>> = frequencyData;

/** Theme lists and frequent words of a course (on the web they arrive with the course: word-lists.web.ts). */
export function wordLists(courseId: string): WordLists {
  return {
    themes: [...(themes[courseId] ?? []), ...((extraThemes as Partial<Record<string, RawTheme[]>>)[courseId] ?? [])],
    frequent: frequencies[courseId] ?? [],
    readings: romanizations[courseId],
  };
}
