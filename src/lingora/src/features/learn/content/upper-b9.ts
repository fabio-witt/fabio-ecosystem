import type { Unit } from '../catalog';

import { belarusianUpper } from './upper-be';
import { macedonianUpper } from './upper-mk';
import { slovenianUpper } from './upper-sl';
import { albanianUpper } from './upper-sq';

// Batch 9: Slovenian, Macedonian, Albanian and Belarusian.
export const upperBatch9: Record<string, Unit[]> = {
  sl: slovenianUpper,
  mk: macedonianUpper,
  sq: albanianUpper,
  be: belarusianUpper,
};
