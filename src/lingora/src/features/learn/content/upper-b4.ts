import type { Unit } from '../catalog';

import { bulgarianUpper } from './upper-bg';
import { estonianUpper } from './upper-et';
import { lithuanianUpper } from './upper-lt';
import { latvianUpper } from './upper-lv';

// Batch 4: Estonian, Latvian, Lithuanian and Bulgarian.
export const upperBatch4: Record<string, Unit[]> = {
  et: estonianUpper,
  lv: latvianUpper,
  lt: lithuanianUpper,
  bg: bulgarianUpper,
};
