import type { LanguageArea } from './language-areas';
import worldData from './world-map.json';

/** Country outlines (Natural Earth via world-atlas), simplified: [lon×10, lat×10, …] per ring. */
const world = worldData as Record<string, number[][]>;

const RAD = Math.PI / 180;
/** Web Mercator in degrees, so a map frame can be given in plain lon/lat. */
export const project = (lon: number, lat: number): [number, number] => {
  const clamped = Math.max(-85, Math.min(85, lat));
  return [lon, -Math.log(Math.tan(Math.PI / 4 + (clamped * RAD) / 2)) / RAD];
};

export type Shape = { id: string; d: string; kind: 'main' | 'partial' | 'other' };

export function shapesFor(area: LanguageArea) {
  const [west, south, east, north] = area.view;
  const margin = Math.max(east - west, north - south) * 0.3;
  const main = new Set(area.main ?? []);
  const partial = new Set(area.partial ?? []);
  const shapes: Shape[] = [];
  for (const [id, rings] of Object.entries(world)) {
    const parts: string[] = [];
    for (const ring of rings) {
      // Skip rings far outside the frame (cheap bounding check).
      let inside = false;
      for (let i = 0; i < ring.length; i += 2) {
        const lon = ring[i] / 10;
        const lat = ring[i + 1] / 10;
        if (lon > west - margin && lon < east + margin && lat > south - margin && lat < north + margin) { inside = true; break; }
      }
      if (!inside) continue;
      let d = '';
      let previousLon: number | undefined;
      for (let i = 0; i < ring.length; i += 2) {
        const lon = ring[i] / 10;
        // A jump across the date line starts a new sub-path instead of a line across the map.
        const jump = previousLon !== undefined && Math.abs(lon - previousLon) > 180;
        const [x, y] = project(lon, ring[i + 1] / 10);
        d += `${d === '' || jump ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
        previousLon = lon;
      }
      parts.push(`${d}Z`);
    }
    if (parts.length) shapes.push({ id, d: parts.join(''), kind: main.has(id) ? 'main' : partial.has(id) ? 'partial' : 'other' });
  }
  // Highlighted countries on top, so their borders are not covered.
  return shapes.sort((a, b) => (a.kind === 'other' ? 0 : 1) - (b.kind === 'other' ? 0 : 1));
}

