import type { Unit } from '../catalog';

import { persianUpper } from './upper-fa';
import { hebrewUpper } from './upper-he';
import { hindiUpper } from './upper-hi';
import { vietnameseUpper } from './upper-vi';

// Batch 6: Hebrew, Persian, Hindi and Vietnamese.
export const upperBatch6: Record<string, Unit[]> = {
  he: hebrewUpper,
  fa: persianUpper,
  hi: hindiUpper,
  vi: vietnameseUpper,
};
