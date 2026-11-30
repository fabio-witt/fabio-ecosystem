import type { CefrLevel, Lesson } from '../catalog';

import { englishGrammarUnits } from './grammar-en';
import { spanishGrammarUnits } from './grammar-es';
import { frenchGrammarUnits } from './grammar-fr';
import { indonesianGrammarUnits } from './grammar-id';
import { italianGrammarUnits } from './grammar-it';
import { polishGrammarUnits } from './grammar-pl';
import { portugueseGrammarUnits } from './grammar-pt';
import { russianGrammarUnits } from './grammar-ru';
import { croatianGrammarUnits } from './grammar-sh';

// Grammar units added so that the big courses reach 100 lessons.
type Unit = { title: string; level: CefrLevel; lessons: Lesson[] };

export const grammarPlusUnits: Readonly<Partial<Record<string, Unit[]>>> = {
  en: englishGrammarUnits,
  es: spanishGrammarUnits,
  fr: frenchGrammarUnits,
  id: indonesianGrammarUnits,
  it: italianGrammarUnits,
  pl: polishGrammarUnits,
  pt: portugueseGrammarUnits,
  ru: russianGrammarUnits,
  sh: croatianGrammarUnits,
};
