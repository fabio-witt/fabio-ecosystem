import type { Course } from '../catalog';
import { make, type Spec } from './endangered-europe';
import { alpsLevels } from './levels-alps';
import { northLevels } from './levels-north';
import { worldLevels } from './levels-world';

// A2 and B1 for the languages that used to stop at A1 (Ladin, Walser,
// Franco-Provençal, Frisian, Kashubian, Silesian, Sami, Livonian, Nahuatl,
// Ainu, Cherokee, Cornish, Manx) and B1 for the German dialect overview.
// Teaching material for these languages is scarce, so every lesson names the
// variety it follows and keeps to forms that are well documented.

export type LevelLessons = { A2?: Spec[]; B1?: Spec[]; titles?: { A2?: string; B1?: string } };

export const levelLessons: Record<string, LevelLessons> = { ...alpsLevels, ...northLevels, ...worldLevels };

/** Appends the A2 and B1 units written here to a course. */
export function withLevelUnits(course: Course): Course {
  const extra = levelLessons[course.id];
  if (!extra) return course;
  const units = [...course.units];
  if (extra.A2?.length) units.push({ title: `Unit ${units.length + 1} · ${extra.titles?.A2 ?? `Getting around in ${course.name}`}`, level: 'A2', lessons: extra.A2.map(make) });
  if (extra.B1?.length) units.push({ title: `Unit ${units.length + 1} · ${extra.titles?.B1 ?? `Talking about life in ${course.name}`}`, level: 'B1', lessons: extra.B1.map(make) });
  return { ...course, units };
}

/** All lesson ids written here, for the server registration test. */
export const levelLessonIds = Object.values(levelLessons).flatMap((group) => [...(group.A2 ?? []), ...(group.B1 ?? [])]).map((spec) => spec[0]);
