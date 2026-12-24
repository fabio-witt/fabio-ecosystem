import type { Unit } from '../catalog';

import { esperantoUpper } from './upper-eo';
import { irishUpper } from './upper-ga';
import { icelandicUpper } from './upper-is';
import { latinUpper } from './upper-la';

// Batch 8: Irish, Esperanto, Latin and Icelandic.
export const upperBatch8: Record<string, Unit[]> = {
  ga: irishUpper,
  eo: esperantoUpper,
  la: latinUpper,
  is: icelandicUpper,
};
