import type { Course, Lesson } from '../catalog';
import { make, type Spec } from './endangered-europe';
import { europeLanguageLessons } from './small-languages-europe';
import { europeLanguageLessons2 } from './small-languages-europe2';
import { worldLanguageLessons } from './small-languages-world';
import { moreLanguageLessons, moreLanguageOrder } from './small-languages-more';
import { moreLanguageLessons2, moreLanguageOrder2 } from './small-languages-more2';

// The small-language courses teach the language itself: greetings, "to be",
// nouns, numbers, questions and everyday sentences come first. Only two short
// lessons about the language's history and life today stay, at the end, and
// they are not part of the final exam (Lesson.culture).

const written: Record<string, Spec[]> = Object.fromEntries(
  [...new Set([europeLanguageLessons, europeLanguageLessons2, worldLanguageLessons, moreLanguageLessons, moreLanguageLessons2].flatMap(Object.keys))]
    .map((id) => [id, [europeLanguageLessons, europeLanguageLessons2, worldLanguageLessons, moreLanguageLessons, moreLanguageLessons2].flatMap((group) => group[id] ?? [])]),
);

/** Language lessons per unit once a course has grown beyond two units. */
const UNIT_SIZE = 6;
/** Language lessons that count as A1; the next six are A2, later ones B1. */
const A1_LESSONS = 12;

/** Per course: the language lessons in order, then the two culture lessons. */
const plan: Record<string, { language: string[]; culture: string[] }> = {
  lld: { language: ['lld1', 'lld-g1', 'lld-g2', 'lld-g3', 'lld-g4'], culture: ['lld2', 'lld5'] },
  fur: { language: ['fur1', 'fur-g1', 'fur2', 'fur3', 'fur-g2', 'fur-g3'], culture: ['fur4', 'fur5'] },
  wae: { language: ['wae-g1', 'wae-g2', 'wae-g3'], culture: ['wae1', 'wae5'] },
  frp: { language: ['frp1', 'frp-g1', 'frp-g2', 'frp-g3'], culture: ['frp2', 'frp5'] },
  als: { language: ['als1', 'als2', 'als-g1', 'als-g2', 'als-g3'], culture: ['als4', 'als5'] },
  frr: { language: ['frr-g1', 'frr-g2', 'frr-g3'], culture: ['frr1', 'frr5'] },
  hsb: { language: ['hsb1', 'hsb3', 'hsb-g1', 'hsb-g2', 'hsb-g3'], culture: ['hsb4', 'hsb5'] },
  yi: { language: ['yi1', 'yi-g1', 'yi-g2', 'yi-g3', 'yi-g4', 'yi4'], culture: ['yi2', 'yi5'] },
  csb: { language: ['csb1', 'csb3', 'csb-g1', 'csb-g2', 'csb-g3'], culture: ['csb2', 'csb5'] },
  szl: { language: ['szl1', 'szl2', 'szl-g1', 'szl-g2', 'szl-g3'], culture: ['szl3', 'szl5'] },
  br: { language: ['br1', 'br-g1', 'br3', 'br-g2', 'br-g3', 'br-g4'], culture: ['br4', 'br5'] },
  gd: { language: ['gd1', 'gd3', 'gd-g1', 'gd-g2', 'gd-g3', 'gd-g4'], culture: ['gd2', 'gd5'] },
  oc: { language: ['oc1', 'oc-g1', 'oc-g2', 'oc-g3', 'oc-g4', 'oc-g5'], culture: ['oc2', 'oc5'] },
  ast: { language: ['ast1', 'ast-g1', 'ast2', 'ast-g2', 'ast-g3', 'ast-g4'], culture: ['ast3', 'ast5'] },
  an: { language: ['an1', 'an-g1', 'an-g2', 'an-g3', 'an-g4', 'an-g5'], culture: ['an4', 'an5'] },
  se: { language: ['se1', 'se-g1', 'se-g2', 'se-g3', 'se-g4'], culture: ['se3', 'se5'] },
  liv: { language: ['liv1', 'liv-g1', 'liv-g2', 'liv-g3'], culture: ['liv2', 'liv5'] },
  mi: { language: ['mi1', 'mi-g1', 'mi-g2', 'mi3', 'mi-g3', 'mi-g4', 'mi-g5', 'mi2'], culture: ['mi4', 'mi5'] },
  haw: { language: ['haw1', 'haw2', 'haw-g1', 'haw-g2', 'haw-g3', 'haw-g4', 'haw-g5', 'haw3'], culture: ['haw4', 'haw5'] },
  qu: { language: ['qu1', 'qu-g1', 'qu3', 'qu-g2', 'qu-g3', 'qu-g4', 'qu2'], culture: ['qu4', 'qu5'] },
  gn: { language: ['gn1', 'gn4', 'gn-g1', 'gn-g2', 'gn-g3'], culture: ['gn2', 'gn5'] },
  nah: { language: ['nah1', 'nah-g1', 'nah-g2', 'nah-g3', 'nah-g4'], culture: ['nah2', 'nah5'] },
  ain: { language: ['ain1', 'ain-g1', 'ain-g2', 'ain-g3'], culture: ['ain3', 'ain5'] },
  chr: { language: ['chr1', 'chr2', 'chr-g1', 'chr-g2', 'chr-g3'], culture: ['chr3', 'chr5'] },
};

/** Rebuilds a small-language starter course as a real language course. */
export function asLanguageCourse(course: Course): Course {
  const order = plan[course.id];
  if (!order) return course;
  const existing = new Map(course.units.flatMap((unit) => unit.lessons).map((lesson) => [lesson.id, lesson]));
  const fresh = new Map((written[course.id] ?? []).map((spec) => [spec[0], make(spec)]));
  const pick = (id: string): Lesson => {
    const lesson = fresh.get(id) ?? existing.get(id);
    if (!lesson) throw new Error(`${course.id}: lesson ${id} is missing`);
    return lesson;
  };
  const language = [...order.language, ...(moreLanguageOrder[course.id] ?? []), ...(moreLanguageOrder2[course.id] ?? [])].map(pick);
  const culture = order.culture.map((id) => ({ ...pick(id), culture: true }));
  const name = course.name;
  if (language.length > 10) {
    // A grown course: units of six lessons, A1 first, then A2; culture comes last.
    const titles = [`First steps in ${name}`, `Everyday ${name}`, `${name} in conversation`, `More ${name}`];
    const units: Course['units'] = [];
    for (let start = 0; start < language.length; start += UNIT_SIZE) {
      const index = start / UNIT_SIZE;
      units.push({ title: `Unit ${index + 1} · ${titles[index] ?? `${name} ${index + 1}`}`, level: start < A1_LESSONS ? 'A1' : start < A1_LESSONS + 6 ? 'A2' : 'B1', lessons: language.slice(start, start + UNIT_SIZE) });
    }
    units[units.length - 1] = { ...units[units.length - 1], lessons: [...units[units.length - 1].lessons, ...culture] };
    return { ...course, units };
  }
  const firstHalf = Math.ceil(language.length / 2);
  return {
    ...course,
    units: [
      { title: `Unit 1 · First steps in ${name}`, level: 'A1', lessons: language.slice(0, firstHalf) },
      { title: `Unit 2 · Everyday ${name}`, level: 'A1', lessons: [...language.slice(firstHalf), ...culture] },
    ],
  };
}

/** All lesson ids written here, for the server registration test. */
export const smallLanguageLessonIds = Object.values(written).flat().map((spec) => spec[0]);
