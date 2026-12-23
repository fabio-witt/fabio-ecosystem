import type { Unit } from '../catalog';

import { danishUpper } from './upper-da';
import { dutchUpper } from './upper-nl';
import { norwegianUpper } from './upper-no';
import { swedishUpper } from './upper-sv';

// Batch 1: Dutch and the Scandinavian languages.
export const upperNordic: Record<string, Unit[]> = {
  nl: dutchUpper,
  sv: swedishUpper,
  no: norwegianUpper,
  da: danishUpper,
};
