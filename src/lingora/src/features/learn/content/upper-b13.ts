import type { Unit } from '../catalog';

import { faroeseUpper } from './upper-fo';
import { frisianUpper } from './upper-fy';
import { hausaUpper } from './upper-ha';
import { haitianUpper } from './upper-ht';
import { kurmanjiUpper } from './upper-ku';
import { pashtoUpper } from './upper-ps';
import { tatarUpper } from './upper-tt';
import { yorubaUpper } from './upper-yo';
import { cantoneseUpper } from './upper-yue';
import { zuluUpper } from './upper-zu';

// Batch 13: B2 to C2 for ten more languages.
export const upperBatch13: Record<string, Unit[]> = {
  fo: faroeseUpper,
  fy: frisianUpper,
  ha: hausaUpper,
  ht: haitianUpper,
  ku: kurmanjiUpper,
  ps: pashtoUpper,
  tt: tatarUpper,
  yo: yorubaUpper,
  yue: cantoneseUpper,
  zu: zuluUpper,
};
