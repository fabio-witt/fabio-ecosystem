/**
 * Builds src/features/learn/language-shapes.json: detailed, pre-projected map
 * outlines for every course map (see language-areas.ts and language-map.tsx).
 *
 * Data: Natural Earth (public domain) – countries 1:10m (world-atlas) and
 * admin-1 states/provinces 1:10m. Each course map only gets the part of the
 * world inside its frame, simplified to the frame's size, so a small map like
 * Sardinia is detailed and a world map stays small.
 *
 * Language regions given as circles in language-areas.ts are replaced by the
 * admin-1 areas they cover (provinces, cantons, states). Circles that are much
 * smaller than any admin-1 area (single valleys or villages) stay circles.
 *
 * Usage (once, when areas change):
 *   node scripts/maps/build-language-maps.cjs <countries-10m.json> <ne_10m_admin_1_states_provinces.geojson> [topojson-client dir]
 */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const [countriesFile, admin1File, topoDir] = process.argv.slice(2);
if (!countriesFile || !admin1File) {
  console.error('Usage: node scripts/maps/build-language-maps.cjs <countries-10m.json> <admin1.geojson> [topojson-client dir]');
  process.exit(1);
}
const topo = require(topoDir || 'topojson-client');

const root = path.resolve(__dirname, '../..');
require.extensions['.ts'] = (module, file) => {
  const source = fs.readFileSync(file, 'utf8').replace(/(['"])@\/([^'"]+)\1/g, (_m, _q, s) => JSON.stringify(path.join(root, 'src', s)));
  module._compile(ts.transpileModule(source, { fileName: file, compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText, file);
};
const { languageAreas } = require(path.join(root, 'src/features/learn/language-areas.ts'));

// Hand-picked admin-1 areas where the automatic choice from the circles is not right.
const overrides = {
  // German-speaking cantons of Switzerland.
  // Swiss German: all German-speaking cantons, including the Upper Valais and Graubünden.
  gsw: ['CH-ZH', 'CH-BE:de', 'CH-LU', 'CH-UR', 'CH-SZ', 'CH-OW', 'CH-NW', 'CH-GL', 'CH-ZG', 'CH-SO', 'CH-BS', 'CH-BL', 'CH-SH', 'CH-AR', 'CH-AI', 'CH-SG', 'CH-AG', 'CH-TG', 'CH-VS:de', 'CH-FR:de', 'CH-GR'],
  'gsw-be': ['CH-BE:de'],
  'gsw-vs': ['CH-VS:de'],
  'gsw-gr': ['CH-GR'],
  'gsw-dia': ['CH-ZH', 'CH-BE:de', 'CH-LU', 'CH-UR', 'CH-SZ', 'CH-OW', 'CH-NW', 'CH-GL', 'CH-ZG', 'CH-SO', 'CH-BS', 'CH-BL', 'CH-SH', 'CH-AR', 'CH-AI', 'CH-SG', 'CH-AG', 'CH-TG'],
  // Wales.
  cy: { geonunit: 'Wales' },
  // Low German: northern German states and the north-east of the Netherlands.
  nds: ['DE-SH', 'DE-HH', 'DE-HB', 'DE-NI', 'DE-MV', 'NL-GR', 'NL-DR', 'NL-OV'],
  // Neapolitan: the south of the Italian mainland.
  nap: { region: ['Campania', 'Basilicata', 'Molise', 'Abruzzo', 'Calabria', 'Apulia', 'Puglia'], country: 'ITA' },
  sc: { region: ['Sardegna'], country: 'ITA' },
  co: ['FR-2A', 'FR-2B'],
  eu: ['ES-SS', 'ES-BI', 'ES-VI', 'ES-NA', 'FR-64'],
  ca: ['ES-B', 'ES-GI', 'ES-L', 'ES-T', 'ES-V', 'ES-CS', 'ES-A', 'ES-PM', 'FR-66'],
  br: ['FR-29', 'FR-22', 'FR-56'],
  als: ['FR-67', 'FR-68'],
  ast: ['ES-O'],
  an: ['ES-HU'],
  kw: { name: ['Cornwall'], country: 'GBR' },
  csb: ['PL-PM'],
  szl: ['PL-SL', 'PL-OP', 'CZ-MO'],
  oc: { region: ['Occitanie', 'Nouvelle-Aquitaine', "Provence-Alpes-Côte-d'Azur", 'Auvergne-Rhône-Alpes'], country: 'FRA', exclude: ['FR-64', 'FR-79', 'FR-86', 'FR-17', 'FR-01', 'FR-74', 'FR-73', 'FR-69', 'FR-38', 'FR-42'] },
  ga: ['IE-G', 'IE-DL', 'IE-KY', 'IE-MO'],
  gd: { name: ['Highland', 'Eilean Siar', 'Na h-Eileanan an Iar', 'Western Isles', 'Argyll and Bute'], country: 'GBR' },
  nah: ['MX-PUE', 'MX-HID', 'MX-VER', 'MX-SLP', 'MX-GRO', 'MX-MEX', 'MX-TLA', 'MX-MOR'],
  qu: ['PE-CUS', 'PE-APU', 'PE-AYA', 'PE-HUV', 'PE-PUN', 'BO-P', 'BO-C', 'BO-O', 'BO-H'],
  ain: ['JP-01'],
  se: ['NO-54', 'NO-20', 'NO-19', 'SE-BD', 'FI-10'],
  fur: ['IT-UD', 'IT-PN', 'IT-GO'],
  hsb: ['DE-SN', 'DE-BB'],
};

// Admin-1 areas added to the automatic choice from the circles: the parts of a
// partly speaking country where the language is really spoken. A partly speaking
// country that holds any region is drawn like the others; only its regions are coloured.
const extra = {
  de: ['IT-BZ'],
  es: ['US-CA', 'US-TX', 'US-NM', 'US-AZ', 'US-NV', 'US-FL'],
  fr: ['BE-WHT', 'BE-WNA', 'BE-WLX', 'BE-WLG', 'BE-WBR', 'BE-BRU', 'CH-GE', 'CH-VD', 'CH-NE', 'CH-JU', 'CH-FR:fr', 'CH-VS:fr', 'CH-BE:fr', 'CA-QC', 'CA-NB'],
  it: ['CH-TI'],
  nl: ['BE-VWV', 'BE-VOV', 'BE-VAN', 'BE-VLI', 'BE-VBR', 'BE-BRU'],
  sh: { name: ['Herzegovina-Neretva', 'West Herzegovina', 'West Bosnia', 'Posavina'], country: 'BIH' },
  tr: { name: ['Northern Cyprus'], country: 'CYN' },
  sv: ['FI-12'],
  gn: ['AR-W', 'AR-N'],
  haw: ['US-HI'],
};

// Admin-1 areas of a main country where the language is really the main language.
// That country is then drawn like the others and only these areas get the main colour
// (e.g. German: the German-speaking cantons, not all of Switzerland).
const GERMAN_CANTONS = ['CH-ZH', 'CH-BE:de', 'CH-VS:de', 'CH-FR:de', 'CH-LU', 'CH-UR', 'CH-SZ', 'CH-OW', 'CH-NW', 'CH-GL', 'CH-ZG', 'CH-SO', 'CH-BS', 'CH-BL', 'CH-SH', 'CH-AR', 'CH-AI', 'CH-SG', 'CH-AG', 'CH-TG', 'CH-GR'];
const mainRegions = {
  de: GERMAN_CANTONS,
  en: ['CA-BC', 'CA-AB', 'CA-SK', 'CA-MB', 'CA-ON', 'CA-NB', 'CA-YT', 'CA-NU', 'CA-NL', 'CA-NS', 'CA-NT', 'CA-PE'],
};

const countries = (() => {
  const world = JSON.parse(fs.readFileSync(countriesFile, 'utf8'));
  return topo.feature(world, world.objects.countries).features;
})();
const admin1 = JSON.parse(fs.readFileSync(admin1File, 'utf8')).features;

const RAD = Math.PI / 180;
const project = (lon, lat) => {
  const c = Math.max(-85, Math.min(85, lat));
  return [lon, -Math.log(Math.tan(Math.PI / 4 + (c * RAD) / 2)) / RAD];
};

function outerRings(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'Polygon') return [geometry.coordinates[0]];
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.map((p) => p[0]);
  return [];
}

// Sutherland–Hodgman clipping of a ring to a lon/lat rectangle.
function clip(ring, [w, s, e, n]) {
  const edges = [
    (p) => p[0] >= w, (p) => p[0] <= e, (p) => p[1] >= s, (p) => p[1] <= n,
  ];
  const cut = [
    (a, b) => { const t = (w - a[0]) / (b[0] - a[0]); return [w, a[1] + t * (b[1] - a[1])]; },
    (a, b) => { const t = (e - a[0]) / (b[0] - a[0]); return [e, a[1] + t * (b[1] - a[1])]; },
    (a, b) => { const t = (s - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), s]; },
    (a, b) => { const t = (n - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), n]; },
  ];
  let out = ring;
  for (let k = 0; k < 4 && out.length; k++) {
    const input = out; out = [];
    for (let i = 0; i < input.length; i++) {
      const cur = input[i], prev = input[(i + input.length - 1) % input.length];
      const ci = edges[k](cur), pi = edges[k](prev);
      if (ci) { if (!pi) out.push(cut[k](prev, cur)); out.push(cur); } else if (pi) out.push(cut[k](prev, cur));
    }
  }
  return out;
}

function simplify(pts, eps) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-12;
    let max = 0, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > max) { max = d; idx = i; }
    }
    if (max > eps && idx > 0) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

function ringArea(ring) {
  let a = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) a += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1]);
  return Math.abs(a / 2);
}

/**
 * Rings that cross the date line jump from +180° to −180°. Clipping such a
 * jump draws a line across the whole map, so the ring is first made
 * continuous (longitudes may go past ±180) and moved next to the frame.
 */
function unwrap(ring, frame) {
  const out = [ring[0].slice()];
  for (let i = 1; i < ring.length; i++) {
    const prev = out[i - 1][0];
    let lon = ring[i][0];
    while (lon - prev > 180) lon -= 360;
    while (lon - prev < -180) lon += 360;
    out.push([lon, ring[i][1]]);
  }
  const centre = (Math.min(...out.map((p) => p[0])) + Math.max(...out.map((p) => p[0]))) / 2;
  const frameCentre = (frame[0] + frame[2]) / 2;
  const shift = Math.round((frameCentre - centre) / 360) * 360;
  return shift ? out.map(([lon, lat]) => [lon + shift, lat]) : out;
}

function pathFor(rings, frame, eps, decimals) {
  let d = '';
  for (const ring of rings) {
    // Parts beyond the frame (also across the date line) are cut off.
    const clipped = clip(unwrap(ring, frame), frame);
    if (clipped.length < 3) continue;
    const half = Math.floor(clipped.length / 2);
    const simple = [...simplify(clipped.slice(0, half + 1), eps).slice(0, -1), ...simplify(clipped.slice(half), eps)];
    if (simple.length < 3 || ringArea(simple) < eps * eps * 2) continue;
    // Relative moves with rounded coordinates: short numbers, no drift.
    const f = 10 ** decimals;
    let px = 0, py = 0, part = '';
    simple.forEach((p, i) => {
      const [x, y] = project(p[0], p[1]);
      const rx = Math.round(x * f), ry = Math.round(y * f);
      if (i === 0) part += `M${num(rx / f)} ${num(ry / f)}`;
      else if (rx !== px || ry !== py) part += `${part.includes('l') ? ' ' : 'l'}${num((rx - px) / f)} ${num((ry - py) / f)}`;
      px = rx; py = ry;
    });
    d += `${part}z`;
  }
  return d.replace(/ -/g, '-');
}

/** A number without trailing zeros and without the leading zero (".5", "-.25"). */
function num(value) {
  return String(Number(value.toFixed(6))).replace(/^(-?)0\./, '$1.');
}

function bbox(rings) {
  let w = 180, s = 90, e = -180, n = -90;
  for (const r of rings) for (const [x, y] of r) { w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y); }
  return [w, s, e, n];
}

function contains(ring, [x, y]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Bilingual cantons split along the language border (a straight line is close
// enough at map scale): 'CH-VS:de' is the Upper Valais, 'CH-VS:fr' the Lower Valais.
const LANGUAGE_BORDERS = {
  // Pfynwald between Sierre and Leuk.
  'CH-VS': { a: [7.6, 45.5], b: [7.6, 47], de: [8, 46.4] },
  // Sense and See districts are German-speaking, Gruyère, Broye and Glâne French.
  'CH-FR': { a: [7.16, 46.4], b: [7.16, 47.1], de: [7.3, 46.8] },
  // Bernese Jura (Moutier, Saint-Imier) is French-speaking.
  'CH-BE': { a: [6.95, 47.05], b: [7.6, 47.3], de: [7.45, 46.95] },
};

/** Keeps the part of a ring on the same side of the line a–b as the point keep. */
function clipHalf(ring, a, b, keep) {
  const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const sign = Math.sign(side(keep));
  const inside = (p) => side(p) * sign >= 0;
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i], q = ring[(i + 1) % ring.length];
    if (inside(p)) out.push(p);
    if (inside(p) !== inside(q)) {
      const t = side(p) / (side(p) - side(q));
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  if (out.length > 2) out.push(out[0]);
  return out;
}

function languagePart(code) {
  const [iso, lang] = code.split(':');
  const f = admin1.find((x) => x.properties.iso_3166_2 === iso);
  if (!f || !lang) return f;
  const { a, b, de } = LANGUAGE_BORDERS[iso];
  // The other side: mirror the German point across the line.
  const keep = lang === 'de' ? de : (() => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = ((de[0] - a[0]) * dx + (de[1] - a[1]) * dy) / (dx * dx + dy * dy);
    return [2 * (a[0] + t * dx) - de[0], 2 * (a[1] + t * dy) - de[1]];
  })();
  const rings = outerRings(f.geometry).map((r) => clipHalf(r, a, b, keep)).filter((r) => r.length > 3);
  return { ...f, geometry: { type: 'MultiPolygon', coordinates: rings.map((r) => [r]) } };
}

function select(rule) {
  if (Array.isArray(rule)) return rule.map(languagePart).filter(Boolean);
  return admin1.filter((f) => {
    const p = f.properties;
    if (rule.country && p.adm0_a3 !== rule.country) return false;
    if (rule.exclude?.includes(p.iso_3166_2)) return false;
    if (rule.geonunit) return p.geonunit === rule.geonunit;
    if (rule.region) return rule.region.includes(p.region);
    if (rule.name) return rule.name.includes(p.name);
    return false;
  });
}

/** Centre of a ring (area-weighted), to find the country a region lies in. */
function centroid(ring) {
  let a = 0, x = 0, y = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const f = ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    a += f; x += (ring[j][0] + ring[i][0]) * f; y += (ring[j][1] + ring[i][1]) * f;
  }
  return a ? [x / (3 * a), y / (3 * a)] : ring[0];
}

function pickAdmin1(courseId, area) {
  const picked = pickBase(courseId, area);
  if (!extra[courseId]) return picked;
  const features = [...new Set([...picked.features, ...select(extra[courseId])])];
  return { features, circles: picked.circles };
}

function pickBase(courseId, area) {
  const rule = overrides[courseId];
  if (rule) {
    // A circle stays when it lies in a partly speaking country without any of the
    // chosen areas (e.g. the Val d'Aran for Occitan, Alghero for Catalan).
    const features = select(rule);
    const inside = (f, pt) => outerRings(f.geometry).some((r) => contains(r, pt));
    const centres = features.map((f) => centroid(outerRings(f.geometry).reduce((a, b) => (ringArea(b) > ringArea(a) ? b : a))));
    const circles = [];
    (area.regions ?? []).forEach((region, index) => {
      const pt = [region.lon, region.lat];
      const country = countries.find((c) => (area.partial ?? []).includes(c.id) && inside(c, pt));
      if (country && !centres.some((c) => inside(country, c))) circles.push(index);
    });
    return { features, circles };
  }
  // Automatic: an admin-1 area counts when it holds a circle's centre and is not
  // much larger than the circle; otherwise the circle stays.
  const features = new Set();
  const circles = [];
  (area.regions ?? []).forEach((region, index) => {
    const centre = [region.lon, region.lat];
    const hit = admin1.find((f) => outerRings(f.geometry).some((r) => contains(r, centre)));
    const circleArea = Math.PI * region.r * region.r * Math.cos(region.lat * RAD);
    if (hit && outerRings(hit.geometry).reduce((sum, r) => sum + ringArea(r), 0) * Math.cos(region.lat * RAD) <= circleArea * 3) features.add(hit);
    else circles.push(index);
  });
  return { features: [...features], circles };
}

const out = {};
let total = 0;
for (const [courseId, area] of Object.entries(languageAreas)) {
  const [w, s, e, n] = area.view;
  const span = Math.max(e - w, n - s);
  const margin = span * 0.08;
  const frame = [Math.max(-180, w - margin), Math.max(-85, s - margin), Math.min(180, e + margin), Math.min(85, n + margin)];
  const eps = span / 320;
  const decimals = Math.max(0, Math.min(3, Math.ceil(-Math.log10(span / 350))));
  const main = new Set(area.main ?? []);
  const partial = new Set(area.partial ?? []);
  const mainPicked = mainRegions[courseId] ? select(mainRegions[courseId]) : [];
  const mainPoints = mainPicked.map((f) => centroid(outerRings(f.geometry).reduce((a, b) => (ringArea(b) > ringArea(a) ? b : a))));
  // A main country with main regions is drawn plain; its regions get the main colour.
  const mainSplit = new Set(countries.filter((f) => main.has(f.id) && mainPoints.some((pt) => outerRings(f.geometry).some((r) => contains(r, pt)))).map((f) => f.id));
  const hasRegions = area.regions?.length || overrides[courseId] || extra[courseId];
  const picked = hasRegions ? pickAdmin1(courseId, area) : { features: [], circles: [] };
  // Points inside the language's regions: a partly speaking country holding one is not coloured whole.
  const regionPoints = [
    ...picked.features.map((f) => centroid(outerRings(f.geometry).reduce((a, b) => (ringArea(b) > ringArea(a) ? b : a)))),
    ...picked.circles.map((i) => [area.regions[i].lon, area.regions[i].lat]),
  ];
  const regional = new Set();
  for (const f of countries) {
    if (partial.has(f.id) && regionPoints.some((pt) => outerRings(f.geometry).some((r) => contains(r, pt)))) regional.add(f.id);
  }
  const groups = { o: [], p: [], m: [] };
  for (const f of countries) {
    const rings = outerRings(f.geometry).filter((r) => {
      const [bw, bs, be, bn] = bbox([r]);
      return be >= frame[0] && bw <= frame[2] && bn >= frame[1] && bs <= frame[3];
    });
    if (!rings.length) continue;
    const kind = main.has(f.id) && !mainSplit.has(f.id) ? 'm' : partial.has(f.id) && !regional.has(f.id) ? 'p' : 'o';
    groups[kind].push(...rings);
  }
  const entry = {};
  for (const kind of ['o', 'p', 'm']) {
    const d = pathFor(groups[kind], frame, eps, decimals);
    if (d) entry[kind] = d;
  }
  if (mainPicked.length) {
    const d = pathFor(mainPicked.flatMap((f) => outerRings(f.geometry)), frame, eps, decimals);
    if (d) entry.mr = d;
  }
  if (hasRegions) {
    const { features, circles } = picked;
    const rings = features.flatMap((f) => outerRings(f.geometry));
    const d = pathFor(rings, frame, eps, decimals);
    if (d) entry.r = d;
    entry.names = features.map((f) => f.properties.name);
    if (circles.length) entry.c = circles;
  }
  out[courseId] = entry;
  const size = JSON.stringify(entry).length;
  total += size;
  const whole = [...partial].filter((id) => !regional.has(id));
  console.log(courseId.padEnd(8), String(size).padStart(7), whole.length ? `whole partial: ${whole.join(',')}` : '', entry.names ? `regions: ${entry.names.join(', ')}` : '', entry.c ? `circles kept: ${entry.c.join(',')}` : '');
}
for (const entry of Object.values(out)) delete entry.names;
fs.writeFileSync(path.join(root, 'src/features/learn/language-shapes.json'), JSON.stringify(out));
console.log('total', total, 'bytes');
