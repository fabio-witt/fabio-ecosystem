import type { Unit } from '../catalog';

import { amharicUpper } from './upper-am';
import { azerbaijaniUpper } from './upper-az';
import { bengaliUpper } from './upper-bn';
import { gujaratiUpper } from './upper-gu';
import { armenianUpper } from './upper-hy';
import { georgianUpper } from './upper-ka';
import { kazakhUpper } from './upper-kk';
import { kannadaUpper } from './upper-kn';
import { kyrgyzUpper } from './upper-ky';
import { malayalamUpper } from './upper-ml';
import { mongolianUpper } from './upper-mn';
import { marathiUpper } from './upper-mr';
import { malayUpper } from './upper-ms';
import { nepaliUpper } from './upper-ne';
import { punjabiUpper } from './upper-pa';
import { tamilUpper } from './upper-ta';
import { teluguUpper } from './upper-te';
import { tajikUpper } from './upper-tg';
import { thaiUpper } from './upper-th';
import { tagalogUpper } from './upper-tl';
import { urduUpper } from './upper-ur';
import { uzbekUpper } from './upper-uz';

// Batch 12: B2 to C2 for 22 languages of Asia and the Caucasus.
export const upperBatch12: Record<string, Unit[]> = {
  am: amharicUpper,
  az: azerbaijaniUpper,
  bn: bengaliUpper,
  gu: gujaratiUpper,
  hy: armenianUpper,
  ka: georgianUpper,
  kk: kazakhUpper,
  kn: kannadaUpper,
  ky: kyrgyzUpper,
  ml: malayalamUpper,
  mn: mongolianUpper,
  mr: marathiUpper,
  ms: malayUpper,
  ne: nepaliUpper,
  pa: punjabiUpper,
  ta: tamilUpper,
  te: teluguUpper,
  tg: tajikUpper,
  th: thaiUpper,
  tl: tagalogUpper,
  ur: urduUpper,
  uz: uzbekUpper,
};
