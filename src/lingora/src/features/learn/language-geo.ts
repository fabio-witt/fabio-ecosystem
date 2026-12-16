import type { LanguageArea } from './language-areas';

/**
 * Detailed map outlines per course, pre-projected (Web Mercator, see `project`)
 * and simplified to each map's frame. Built from Natural Earth by
 * scripts/maps/build-language-maps.cjs:
 * `o` other countries (also partly speaking ones that have regions), `p` partly
 * speaking countries without regions (coloured whole),
 * `m` countries where it is a main language, `mr` the parts of a main country
 * where it is the main language (e.g. German-speaking Switzerland), `r` the language's regions
 * (provinces, cantons, states), `c` indices of `regions` kept as circles
 * because they are smaller than any province.
 */
export type CourseShapes = { o?: string; p?: string; m?: string; mr?: string; r?: string; c?: number[] };
// About 400 KB of outlines: loaded on first use instead of with the app, so the
// start screen does not wait for map data.
let shapes: Record<string, CourseShapes> | undefined;
let loading: Promise<void> | undefined;
export const shapesLoaded = () => shapes !== undefined;
export function loadShapes(): Promise<void> {
  loading ??= import('./language-shapes.json').then((module) => {
    const data = (module as { default?: unknown }).default ?? module;
    shapes = data as Record<string, CourseShapes>;
  });
  return loading;
}

const RAD = Math.PI / 180;
/** Web Mercator in degrees, so a map frame can be given in plain lon/lat. */
export const project = (lon: number, lat: number): [number, number] => {
  const clamped = Math.max(-85, Math.min(85, lat));
  return [lon, -Math.log(Math.tan(Math.PI / 4 + (clamped * RAD) / 2)) / RAD];
};

export function shapesFor(courseId: string): CourseShapes | undefined {
  return shapes?.[courseId];
}

/** Regions (from language-areas.ts) still drawn as circles on this course's map. */
export function circleRegions(courseId: string, area: LanguageArea) {
  if (!shapes) return [];
  const entry = shapes[courseId];
  const regions = area.regions ?? [];
  if (!entry) return regions;
  if (!entry.r) return regions;
  return (entry.c ?? []).map((index) => regions[index]).filter(Boolean);
}
