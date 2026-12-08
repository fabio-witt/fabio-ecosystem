/** Address of the public grammar library page for a course (pure, testable). */
import type { Course } from './catalog';

const slug = (text: string) => text.toLowerCase().replace(/ß/g, 'ss').normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/[ðđ]/g, 'd').replace(/ł/g, 'l').replace(/ı/g, 'i')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export function libraryPath(course?: Course) {
  if (!course) return '/grammar/';
  const rules = course.units.flatMap((unit) => unit.lessons)
    .filter((lesson) => lesson.rule && (lesson.examples ?? []).length > 0 && !lesson.culture);
  return rules.length >= 3 ? `/grammar/${slug(course.name)}/` : '/grammar/';
}
