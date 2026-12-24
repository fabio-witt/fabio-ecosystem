import type { Unit } from '../catalog';

import { indonesianUpper } from './upper-id';
import { croatianUpper } from './upper-sh';

// Batch 10: C1 and C2 for Croatian and Indonesian (their B2 units already existed).
export const upperBatch10: Record<string, Unit[]> = {
  sh: croatianUpper,
  id: indonesianUpper,
};
