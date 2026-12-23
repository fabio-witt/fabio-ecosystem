import type { Unit } from '../catalog';

import { czechUpper } from './upper-cs';
import { romanianUpper } from './upper-ro';
import { slovakUpper } from './upper-sk';
import { ukrainianUpper } from './upper-uk';

// Batch 2: Czech, Slovak (C2 only), Ukrainian and Romanian.
export const upperCentral: Record<string, Unit[]> = {
  cs: czechUpper,
  sk: slovakUpper,
  uk: ukrainianUpper,
  ro: romanianUpper,
};
