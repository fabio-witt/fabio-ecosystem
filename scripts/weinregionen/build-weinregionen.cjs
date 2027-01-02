/* Baut /fabio/weinregionen/ (öffentlich): Weltkarte der Weinregionen mit Reiseguide pro Region.
 * Inhalte: regionen.txt · Karte: karte.src.js
 * Flächen: build-flaechen.py (braucht bei neuer Region einen Eintrag) · Grundkarte: build-detailkarte.cjs
 * Nach Textänderungen: node scripts/weinregionen/build-weinregionen.cjs
 * Nach Änderungen an karte.src.js zusätzlich (ausserhalb des Repos, z. B. in /tmp/wein):
 *   npm i esbuild d3-geo@3 d3-zoom@3 d3-selection@3 d3-transition@3 topojson-client@3
 *   NODE_PATH=/tmp/wein/node_modules /tmp/wein/node_modules/.bin/esbuild scripts/weinregionen/karte.src.js --bundle --minify --target=es2020 --outfile=fabio/weinregionen/karte.js
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const out = path.join(root, 'fabio/weinregionen');
const KONT = { eu: 'Europa', na: 'Nordamerika', sa: 'Südamerika', af: 'Afrika', as: 'Asien und Naher Osten', oz: 'Australien und Neuseeland' };
const LAND = { USA: 'na', Kanada: 'na', Mexiko: 'na', Argentinien: 'sa', Chile: 'sa', Uruguay: 'sa', Brasilien: 'sa', Südafrika: 'af', Georgien: 'as', Libanon: 'as', Japan: 'as', China: 'as', Indien: 'as', Australien: 'oz', Neuseeland: 'oz' };
const TYP = { r: 'Rotwein', w: 'Weisswein', s: 'Schaumwein', d: 'Süsswein' };
const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
const MONL = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const PFLICHT = ['id', 'name', 'land', 'geo', 'typ', 'trauben', 'monate', 'lese', 'intro', 'orte', 'plan', 'essen', 'anreise', 'tipp'];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const text = fs.readFileSync(path.join(__dirname, 'regionen.txt'), 'utf8');
if (/[–—ß]/.test(text)) throw new Error('Gedankenstrich oder ß in regionen.txt');
const R = text.replace(/^#.*\n/gm, '').trim().split(/\n\s*\n/).map((b) => {
  const r = Object.fromEntries(b.split('\n').map((z) => { const i = z.indexOf(': '); return [z.slice(0, i), z.slice(i + 2).trim()]; }));
  PFLICHT.forEach((f) => { if (!r[f]) throw new Error(`${r.id}: ${f} fehlt`); });
  [r.lat, r.lng] = r.geo.split(',').map(Number);
  r.typ = r.typ.split(',');
  r.k = LAND[r.land] || 'eu';
  r.monateText = r.monate.split(',').map((s) => s.split('-').map((m) => MONL[m - 1]).join(' bis ')).join(' und ');
  const m = new Set();
  r.monate.split(',').forEach((s) => { const [a, z] = s.split('-').map(Number); for (let i = a; ; i = (i % 12) + 1) { m.add(i); if (i === z) break; } });
  r.monate = [...m];
  r.orte = r.orte.split('; ');
  r.plan = r.plan.split(' | ');
  if (r.plan.length !== 3) throw new Error(r.id + ': plan braucht 3 Tage');
  return r;
});
if (new Set(R.map((r) => r.id)).size !== R.length) throw new Error('doppelte id');
const fl = JSON.parse(fs.readFileSync(path.join(out, 'flaechen.json'), 'utf8'));
const ART = { g: 'Gesetzlich abgegrenztes Herkunftsgebiet', v: 'Gemeinden oder Bezirke der Weinregion', a: 'Ungefähr eingezeichnet, keine amtliche Grenze' };
R.forEach((r) => { if (!fl[r.id]) throw new Error(r.id + ': Fläche fehlt'); });
const runde = (n) => { const s = 10 ** Math.max(0, String(Math.round(n)).length - 2); return String(Math.round(n / s) * s).replace(/\B(?=(\d{3})+$)/g, '’'); };
const maps = (q) => 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(q);

const guide = (r) => `<article class="guide" id="${r.id}">
<p class="wo">${esc(r.land)}</p><h2>${esc(r.name)}</h2>
<p class="typen">${r.typ.map((x) => `<span class="t-${x}">${TYP[x]}</span>`).join('')}</p>
<p class="intro">${esc(r.intro)}</p>
<dl><div><dt>Trauben</dt><dd>${esc(r.trauben)}</dd></div>${r.zh ? `<div><dt>Ab Zürich</dt><dd>${esc(r.zh)}</dd></div>` : ''}<div><dt>Weinlese</dt><dd>${esc(r.lese)}</dd></div><div><dt>Fläche</dt><dd>rund ${runde(fl[r.id].km2)} km²<small>${ART[fl[r.id].art]}</small></dd></div></dl>
<h3>Beste Reisezeit</h3><p class="sr">${r.monateText}</p>
<ol class="jahr" aria-hidden="true">${MON.map((m, i) => `<li${r.monate.includes(i + 1) ? ' class="gut"' : ''}>${m}</li>`).join('')}</ol>
<h3>Drei Tage vor Ort</h3><ol class="plan">${r.plan.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
<h3>Orte</h3><p class="orte">${r.orte.map((o) => `<a href="${maps(o + ', ' + r.name + ', ' + r.land)}" target="_blank" rel="noopener">${esc(o)}</a>`).join('')}</p>
<h3>Essen</h3><p>${esc(r.essen)}</p>
<h3>Anreise</h3><p>${esc(r.anreise)}</p>
<h3>Gut zu wissen</h3><p>${esc(r.tipp)}</p>
</article>`;
const liste = Object.entries(KONT).map(([k, n]) => `<section><h3>${n}</h3><ul>${R.filter((r) => r.k === k).map((r) => `<li data-id="${r.id}"><a data-region href="#${r.id}"><i class="t-${r.typ[0]}"></i><span><b>${esc(r.name)}</b><small>${esc(r.land)}</small></span></a></li>`).join('')}</ul></section>`).join('\n');
const daten = R.map((r) => ({ id: r.id, name: r.name, land: r.land, lat: r.lat, lng: r.lng, typ: r.typ, trauben: r.trauben, monate: r.monate, k: r.k, zh: r.zh ? 1 : 0, such: [r.name, r.land, r.trauben, ...r.orte].join(' ').toLowerCase() }));
const hash = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(out, f))).digest('hex').slice(0, 8);
const v = crypto.createHash('sha1').update(fs.readFileSync(path.join(out, 'karte.js'))).digest('hex').slice(0, 8);
const tpl = fs.readFileSync(path.join(__dirname, 'vorlage.html'), 'utf8');
const werte = { ANZAHL: R.length, LAENDER: new Set(R.map((r) => r.land)).size, GUIDES: R.map(guide).join('\n'), LISTE: liste, DATEN: JSON.stringify(daten).replace(/</g, '\\u003c'), V: v, VF: hash('flaechen.json'), VD: hash('detail.json'), MONATE: MONL.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('') };
fs.writeFileSync(path.join(out, 'index.html'), tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in werte)) throw new Error(k); return werte[k]; }));
console.log(`fabio/weinregionen/index.html: ${R.length} Regionen, ${werte.LAENDER} Länder`);
