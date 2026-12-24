import type { Unit } from '../catalog';

import { catalanUpper } from './upper-ca';
import { welshUpper } from './upper-cy';
import { basqueUpper } from './upper-eu';
import { galicianUpper } from './upper-gl';

// Batch 7: Catalan, Galician, Basque and Welsh.
export const upperBatch7: Record<string, Unit[]> = {
  ca: catalanUpper,
  gl: galicianUpper,
  eu: basqueUpper,
  cy: welshUpper,
};
