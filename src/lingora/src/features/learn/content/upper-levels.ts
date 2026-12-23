import type { Unit } from '../catalog';

import { upperCentral } from './upper-central';
import { upperNordic } from './upper-nordic';

// B2, C1 and C2 units for the large standard languages (from December 2026).
// One file per batch; every lesson id and the level exams (<course>-exam-B2,
// -C1, -C2) must exist in private.learn_entries.

export const upperUnits: Readonly<Partial<Record<string, Unit[]>>> = {
  ...upperNordic,
  ...upperCentral,
};
