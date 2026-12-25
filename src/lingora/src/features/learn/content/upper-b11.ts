import type { Unit } from '../catalog';

import { afrikaansUpper } from './upper-af';
import { luxembourgishUpper } from './upper-lb';
import { malteseUpper } from './upper-mt';
import { swahiliUpper } from './upper-sw';

// Batch 11: Afrikaans, Swahili, Luxembourgish, Maltese (B2 to C2).
export const upperBatch11: Record<string, Unit[]> = {
  af: afrikaansUpper,
  sw: swahiliUpper,
  lb: luxembourgishUpper,
  mt: malteseUpper,
};
