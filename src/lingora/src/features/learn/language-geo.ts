import { useEffect, useState } from 'react';

import type { LanguageArea } from './language-areas';

/**
 * Detailed map outlines per course, pre-projected (Web Mercator, see `project`)
 * and simplified to each map's frame. Built from Natural Earth by
 * scripts/maps/build-language-maps.cjs:
 * `o` other countries, `p` countries where the language is spoken in parts,
 * `m` countries where it is a main language, `r` the language's regions
 * (provinces, cantons, states), `c` indices of `regions` kept as circles
 * because they are smaller than any province.
 */
export type CourseShapes = { o?: string; p?: string; m?: string; r?: string; c?: number[] };
type ShapeTable = Record<string, CourseShapes>;

// The outlines (≈400 KB) load on demand, so they are not part of the start bundle.
let shapes: ShapeTable | null = null;
let loading: Promise<ShapeTable> | null = null;
function loadShapes() {
  loading ??= import('./language-shapes.json').then((module) => {
    shapes = ((module as { default?: unknown }).default ?? module) as ShapeTable;
    return shapes;
  });
  return loading;
}

/** True once the outlines are loaded; re-renders the caller when they arrive. */
export function useShapesReady() {
  const [ready, setReady] = useState(shapes !== null);
  useEffect(() => {
    if (ready) return;
    let alive = true;
    void loadShapes().then(() => { if (alive) setReady(true); }).catch(() => {});
    return () => { alive = false; };
  }, [ready]);
  return ready;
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
  const entry = shapes?.[courseId];
  const regions = area.regions ?? [];
  if (!entry) return regions;
  if (!entry.r) return regions;
  return (entry.c ?? []).map((index) => regions[index]).filter(Boolean);
}
