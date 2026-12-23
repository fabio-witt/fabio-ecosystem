import type { Unit } from '../catalog';

import { greekUpper } from './upper-el';
import { finnishUpper } from './upper-fi';
import { hungarianUpper } from './upper-hu';
import { turkishUpper } from './upper-tr';

// Batch 3: Greek, Turkish, Hungarian and Finnish.
export const upperBatch3: Record<string, Unit[]> = {
  el: greekUpper,
  tr: turkishUpper,
  hu: hungarianUpper,
  fi: finnishUpper,
};
