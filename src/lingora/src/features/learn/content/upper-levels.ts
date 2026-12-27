import type { Unit } from '../catalog';

import { upperBatch3 } from './upper-b3';
import { upperBatch4 } from './upper-b4';
import { upperBatch5 } from './upper-b5';
import { upperBatch6 } from './upper-b6';
import { upperBatch7 } from './upper-b7';
import { upperBatch8 } from './upper-b8';
import { upperBatch9 } from './upper-b9';
import { upperBatch10 } from './upper-b10';
import { upperBatch11 } from './upper-b11';
import { upperBatch12 } from './upper-b12';
import { upperBatch13 } from './upper-b13';
import { upperCentral } from './upper-central';
import { upperNordic } from './upper-nordic';

// B2, C1 and C2 units for the large standard languages (from December 2026).
// One file per batch; every lesson id and the level exams (<course>-exam-B2,
// -C1, -C2) must exist in private.learn_entries.

export const upperUnits: Readonly<Partial<Record<string, Unit[]>>> = {
  ...upperNordic,
  ...upperCentral,
  ...upperBatch3,
  ...upperBatch4,
  ...upperBatch5,
  ...upperBatch6,
  ...upperBatch7,
  ...upperBatch8,
  ...upperBatch9,
  ...upperBatch10,
  ...upperBatch11,
  ...upperBatch12,
  ...upperBatch13,
};
