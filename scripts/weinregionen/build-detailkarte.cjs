/* Baut fabio/weinregionen/detail.json: genaue Küsten, Grenzen, Seen und Flüsse für die vergrösserte Karte.
 * Rohdaten: Natural Earth 10m (gemeinfrei): countries-10m (world-atlas) und ne_10m_* (natural-earth-vector).
 * NODE_PATH=/tmp/wein/node_modules node scripts/weinregionen/build-detailkarte.cjs <ordner-mit-rohdaten>
 * (npm i topojson-client@3 topojson-server@3 topojson-simplify@3)
 */
const fs = require('node:fs'), path = require('node:path');
const { feature } = require('topojson-client'), { topology } = require('topojson-server'), { presimplify, simplify, quantize } = (() => ({ ...require('topojson-simplify'), ...require('topojson-client') }))();
const raw = process.argv[2], aus = path.join(__dirname, '../../fabio/weinregionen');
const lies = (f) => JSON.parse(fs.readFileSync(path.join(raw, f), 'utf8'));
const welt = lies('c10.json');
const fl = JSON.parse(fs.readFileSync(path.join(aus, 'flaechen.json'), 'utf8'));
const boxen = Object.values(fl).map((r) => { const p = r.g.coordinates.flat(2), x = p.map((q) => q[0]), y = p.map((q) => q[1]); return [Math.min(...x) - 1.2, Math.min(...y) - 0.9, Math.max(...x) + 1.2, Math.max(...y) + 0.9]; });
const nah = (f) => { let t = false; const lauf = (c) => { if (t) return; if (typeof c[0] === 'number') { if (boxen.some((b) => c[0] > b[0] && c[0] < b[2] && c[1] > b[1] && c[1] < b[3])) t = true; } else c.forEach(lauf); }; if (f.geometry) lauf(f.geometry.coordinates); return t; };
const ohne = (f) => ({ type: 'Feature', properties: {}, geometry: f.geometry });
const fc = (a) => ({ type: 'FeatureCollection', features: a });
const seen = fc([...lies('ne_10m_lakes.json').features, ...lies('ne_10m_lakes_europe.json').features].filter(nah).map(ohne));
const fluss = fc([...lies('ne_10m_rivers_lake_centerlines.json').features.filter((f) => f.properties.scalerank <= 8), ...lies('ne_10m_rivers_europe.json').features.filter((f) => f.properties.scalerank <= 10)].filter(nah).map(ohne));
const laender = fc(feature(welt, welt.objects.countries).features.map((f) => ({ ...ohne(f), id: f.id })));
const klein = (o, s, q) => quantize(simplify(presimplify(topology(o)), s), q);
const t = { land: klein({ laender }, 0.0002, 1e5), wasser: klein({ seen, fluss }, 0.00001, 2e5) };
fs.writeFileSync(path.join(aus, 'detail.json'), JSON.stringify(t));
console.log('detail.json', fs.statSync(path.join(aus, 'detail.json')).size, seen.features.length, 'Seen', fluss.features.length, 'Flüsse');
