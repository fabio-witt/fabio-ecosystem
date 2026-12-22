import type { CefrLevel, Lesson } from '../catalog';
import { decemberUnits } from './december-2026';
import { decemberUnitsH } from './december-2026-h';

import { englishGrammarUnits } from './grammar-en';
import { spanishGrammarUnits } from './grammar-es';
import { zurichGermanUnits } from './grammar-gsw';
import { frenchGrammarUnits } from './grammar-fr';
import { indonesianGrammarUnits } from './grammar-id';
import { italianGrammarUnits } from './grammar-it';
import { polishGrammarUnits } from './grammar-pl';
import { portugueseGrammarUnits } from './grammar-pt';
import { russianGrammarUnits } from './grammar-ru';
import { listeningCourses, listeningUnits } from './listening';
import { businessCourses, businessUnits } from './business';
import { storyCourses, storyUnits } from './stories';
import { croatianGrammarUnits } from './grammar-sh';
import { irishB1Units } from './irish-b1';

// Grammar units added so that the big courses reach 100 lessons.
type Unit = { title: string; level: CefrLevel; lessons: Lesson[] };

const grammarOnly: Readonly<Partial<Record<string, Unit[]>>> = {
  en: englishGrammarUnits,
  es: spanishGrammarUnits,
  fr: frenchGrammarUnits,
  gsw: zurichGermanUnits,
  ga: irishB1Units,
  id: indonesianGrammarUnits,
  it: italianGrammarUnits,
  pl: polishGrammarUnits,
  pt: portugueseGrammarUnits,
  ru: russianGrammarUnits,
  sh: croatianGrammarUnits,
};

/** Grammar units plus the listening dialogues and work-language lessons of each course. */
export const grammarPlusUnits: Readonly<Partial<Record<string, Unit[]>>> = Object.fromEntries(
  [...new Set([...Object.keys(grammarOnly), ...listeningCourses, ...businessCourses, ...storyCourses, ...Object.keys(decemberUnits), ...Object.keys(decemberUnitsH)])]
    .map((id) => [id, [...(grammarOnly[id] ?? []), ...((decemberUnits[id] ?? []) as Unit[]), ...((decemberUnitsH[id] ?? []) as Unit[]), ...listeningUnits(id), ...businessUnits(id), ...storyUnits(id)]]),
);
