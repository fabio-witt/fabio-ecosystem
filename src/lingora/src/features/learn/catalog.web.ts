/**
 * The course catalog of the web app. Same exports as catalog.ts, but only the
 * index of all courses is part of the app; the content of a course is a file
 * of its own that is downloaded when the course is opened (useCourseContent
 * and CourseGate in course-gate.tsx). All course texts together are more than
 * 7 MB, one course is about 10 to 60 KB compressed.
 */
import { setWordLists } from '../vocabulary/word-lists.web';
import { getUiLanguage, onUiLanguageChange } from '../../lib/i18n';
import { entriesForUnit, lazyCourse, levelForUnit, type Course, type Unit } from './catalog-core';
import { setCourseLoader } from './course-content';
import { courseFiles, courseIndex, type CourseFile } from './course-data';
import { unitsFromIndex, type IndexCourse } from './course-index';
import { localizeCourse } from './course-localize';
import { courseDictionary } from './course-texts';

export * from './catalog-core';

const contents = new Map<string, Unit[]>();

function build(item: IndexCourse): Course {
  const english = lazyCourse(item as unknown as Course, () => contents.get(item.id) ?? unitsFromIndex(item));
  const language = getUiLanguage();
  const dictionary = courseDictionary(item.id, language);
  return dictionary ? lazyCourse(english, () => localizeCourse(english, dictionary, language).units) : english;
}

/** All courses, with explanations in the app language where translated (English otherwise). */
export const courses: Course[] = courseIndex.map(build);
// Same array, new content: every module keeps its reference and sees the new language.
onUiLanguageChange(() => { courses.splice(0, courses.length, ...courseIndex.map(build)); });

setCourseLoader(async (id) => {
  const file = courseFiles[id];
  const position = courseIndex.findIndex((item) => item.id === id);
  if (!file || position < 0) return;
  const data = await file();
  const { units, words } = (data.default ?? data) as CourseFile;
  setWordLists(id, words);
  contents.set(id, units);
  // A new object, so screens that remember results per course work them out again.
  courses[position] = build(courseIndex[position]);
});

let courseOfEntry: Map<string, number> | undefined;

export function findLesson(id: string) {
  courseOfEntry ??= new Map(courseIndex.flatMap(({ units }, position) => units.flatMap(([, , lessons, reading]) =>
    [...lessons.map(([entry]) => [entry, position] as const), ...(reading ? [[reading[0], position] as const] : [])])).reverse());
  const position = courseOfEntry.get(id);
  if (position === undefined) return undefined;
  const course = courses[position];
  for (const [index, unit] of course.units.entries()) {
    const entry = entriesForUnit(unit).find((item) => item.id === id);
    if (entry) return { entry, course, level: levelForUnit(course, index) };
  }
}
