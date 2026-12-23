import type { Unit } from '../catalog';

import { arabicUpper } from './upper-ar';
import { japaneseUpper } from './upper-ja';
import { koreanUpper } from './upper-ko';
import { chineseUpper } from './upper-zh';

// Batch 5: Japanese, Chinese, Korean and Arabic.
export const upperBatch5: Record<string, Unit[]> = {
  ja: japaneseUpper,
  zh: chineseUpper,
  ko: koreanUpper,
  ar: arabicUpper,
};
