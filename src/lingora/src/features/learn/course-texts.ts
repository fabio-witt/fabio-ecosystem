/**
 * Which courses have their explanations translated into which app language.
 * Add a dictionary in src/i18n/course/<language>.ts and its loader in
 * courseLoaders (src/lib/i18n.ts) to switch a course over. Dictionaries load
 * together with the app language, so only the chosen language is downloaded.
 */
import { isCourseLoaded } from './course-content';
import { getUiLanguage, loadedCourseDictionary, textsVersion } from '../../lib/i18n';
import type { CourseDictionary } from './course-localize';

/** English course text → app language for one course (undefined: stays English). */
export function courseDictionary(courseId: string, language: string = getUiLanguage()): CourseDictionary | undefined {
  return loadedCourseDictionary(courseId, language);
}

/** A cache key that changes with the app language (and when its texts or the course content arrive), for data built from course texts. */
export const languageKey = (courseId: string) => `${courseId}:${getUiLanguage()}:${textsVersion()}:${isCourseLoaded(courseId) ? 1 : 0}`;
