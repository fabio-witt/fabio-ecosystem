import type { CefrLevel, Course, Lesson, Reading, Unit } from './catalog-core';

/** [id, title, kind]: 1 = culture lesson, 2 = alphabet lesson. */
type IndexLesson = [string, string, (1 | 2)?];
/** [title, level, lessons, reading]: the reading's kind 1 = listening. */
type IndexUnit = [string, CefrLevel, IndexLesson[], [string, string, 1?]?];
export type IndexCourse = Omit<Course, 'units'> & { units: IndexUnit[] };

/** Everything the path, the course list and progress need, without the content. */
export function indexCourse(course: Course): IndexCourse {
  return {
    ...course,
    units: course.units.map((unit) => {
      const lessons = unit.lessons.map((lesson): IndexLesson =>
        lesson.alphabet ? [lesson.id, lesson.title, 2] : lesson.culture ? [lesson.id, lesson.title, 1] : [lesson.id, lesson.title]);
      if (!unit.level) throw new Error(`${course.id}: unit without a level`);
      if (!unit.reading) return [unit.title, unit.level, lessons];
      const { id, title, listening } = unit.reading;
      return [unit.title, unit.level, lessons, listening ? [id, title, 1] : [id, title]];
    }),
  };
}

/** Units as they look before the content arrives: titles and ids, nothing to read or answer. */
export function unitsFromIndex(course: IndexCourse): Unit[] {
  return course.units.map(([title, level, lessons, reading]): Unit => ({
    title,
    level,
    lessons: lessons.map(([id, name, kind]): Lesson => ({
      id, title: name, rule: '', structure: '', examples: [], tip: '', ex: [],
      ...(kind === 1 ? { culture: true } : {}),
      ...(kind === 2 ? { alphabet: [] } : {}),
    })),
    ...(reading ? { reading: { id: reading[0], title: reading[1], text: '', ex: [], ...(reading[2] ? { listening: true } : {}) } as Reading } : {}),
  }));
}
