/**
 * Which courses have their explanations translated into which app language.
 * Add a dictionary here (src/i18n/course/<language>.ts) to switch a course over.
 */
import { ru } from '../../i18n/course/ru';
import { uk } from '../../i18n/course/uk';
import { getUiLanguage } from '../../lib/i18n';
import type { CourseDictionary } from './course-localize';

const texts: Record<string, Partial<Record<string, CourseDictionary>>> = { de: { ru, uk } };

/** English course text → app language for one course (undefined: stays English). */
export function courseDictionary(courseId: string, language: string = getUiLanguage()): CourseDictionary | undefined {
  return texts[courseId]?.[language];
}

/** A cache key that changes with the app language, for data built from course texts. */
export const languageKey = (courseId: string) => `${courseId}:${getUiLanguage()}`;
