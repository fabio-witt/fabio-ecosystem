// Quelle der interaktiven Karte. Gebündelt nach /fabio/weinregionen/karte.js (siehe build-weinregionen.cjs).
import { geoMercator, geoPath } from 'd3-geo';
import { zoom as d3zoom, zoomIdentity } from 'd3-zoom';
import { select } from 'd3-selection';
import 'd3-transition';
import { feature, mesh } from 'topojson-client';

const R = JSON.parse(document.getElementById('daten').textContent);
const $ = (id) => document.getElementById(id);
const box = $('kartenbox');
const svg = select('#karte');
const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const SICHT = {
  alle: [[-168, -52], [178, 70]], nah: [[4, 44.2], [12.6, 49]], eu: [[-10.5, 35.5], [31, 51.5]], na: [[-126, 28], [-70, 52]],
  sa: [[-76, -40], [-44, -20]], af: [[10, -36], [34, -26]], as: [[32, 15], [142, 46]], oz: [[112, -48], [179, -28]],
};
const STAEDTE = [['Zürich',47.38,8.54],['Genf',46.2,6.14],['Basel',47.56,7.59],['Mailand',45.46,9.19],['Turin',45.07,7.69],['Lyon',45.76,4.84],['Paris',48.86,2.35],['München',48.14,11.58],['Frankfurt',50.11,8.68],['Strassburg',48.58,7.75],['Innsbruck',47.27,11.39],['Venedig',45.44,12.33],['Florenz',43.77,11.25],['Rom',41.9,12.5],['Marseille',43.3,5.37],['Barcelona',41.39,2.17],['Madrid',40.42,-3.7],['Lissabon',38.72,-9.14],['Porto',41.15,-8.61],['Wien',48.21,16.37],['Budapest',47.5,19.04],['Athen',37.98,23.73],['Tiflis',41.72,44.79],['New York',40.71,-74],['San Francisco',37.77,-122.42],['Vancouver',49.28,-123.12],['Portland',45.52,-122.68],['San Diego',32.72,-117.16],['Buenos Aires',-34.6,-58.38],['Santiago',-33.45,-70.67],['Porto Alegre',-30.03,-51.23],['Kapstadt',-33.92,18.42],['Beirut',33.89,35.5],['Mumbai',19.08,72.88],['Peking',39.9,116.4],['Tokio',35.68,139.69],['Sydney',-33.87,151.21],['Melbourne',-37.81,144.96],['Adelaide',-34.93,138.6],['Perth',-31.95,115.86],['Hobart',-42.88,147.33],['Auckland',-36.85,174.76],['Wellington',-41.29,174.78],['Christchurch',-43.53,172.64]];
let B = 0, H = 0, proj, t = zoomIdentity, gewaehlt = null, sichtbar = R;
const g = svg.append('g');
const land = g.append('path').attr('class', 'land');
const seen = g.append('path').attr('class', 'seen');
const fluesse = g.append('path').attr('class', 'fluesse');
const grenzen = g.append('path').attr('class', 'grenzen');
const gf = g.append('g').attr('class', 'flaechen');
const gs = svg.append('g').attr('class', 'staedte').attr('aria-hidden', 'true');
const gm = svg.append('g').attr('class', 'marken');
let welt = null, detail = null, laedt = false;

const zoomer = d3zoom().scaleExtent([1, 700])
  .filter((e) => {
    if (e.type === 'wheel') return e.ctrlKey || e.metaKey;
    if (e.type === 'touchstart') return e.touches.length > 1 || t.k > 1.02; // in der Weltansicht scrollt ein Finger die Seite
    return !e.button;
  })
  .on('zoom', (e) => { t = e.transform; box.classList.toggle('nah', t.k > 1.02); g.attr('transform', t); zeichne(); });
svg.call(zoomer).on('dblclick.zoom', null);

function groesse() {
  const b = box.clientWidth, h = box.clientHeight;
  if (!b || (b === B && h === H)) return;
  B = b; H = h;
  svg.attr('viewBox', `0 0 ${B} ${H}`);
  proj = geoMercator().scale(1).translate([0, 0]);
  const a = proj([-168, 72]), z = proj([180, -52]);
  const s = Math.min((B - 30) / (z[0] - a[0]), H / (z[1] - a[1]));
  proj.scale(s).translate([B / 2 - s * (a[0] + z[0]) / 2, H / 2 - s * (a[1] + z[1]) / 2]);
  const p0 = proj([-180, 84]), p1 = proj([180, -75]);
  zoomer.extent([[0, 0], [B, H]]).translateExtent([[Math.min(0, p0[0]), Math.min(0, p0[1])], [Math.max(B, p1[0]), Math.max(H, p1[1])]]);
  R.forEach((r) => { r.p = proj([r.lng, r.lat]); });
  if (welt || detail) form();
  flaechen();
  zeichne();
}
function form() {
  const p = geoPath(proj).digits(detail ? 3 : 2), w = detail ? detail.land : welt, l = detail ? w.objects.laender : w.objects.countries;
  land.attr('d', p(feature(w, detail ? l : w.objects.land)));
  grenzen.attr('d', p(mesh(w, l, (a, b) => a !== b)));
  if (detail) { seen.attr('d', p(feature(detail.wasser, detail.wasser.objects.seen))); fluesse.attr('d', p(mesh(detail.wasser, detail.wasser.objects.fluss))); }
}
// Genaue Küsten, Seen und Flüsse kommen erst beim Hineinzoomen dazu.
function ladeDetail() {
  if (laedt) return;
  laedt = true;
  fetch(box.dataset.detail).then((r) => r.json()).then((d) => { detail = d; form(); }).catch(() => { laedt = false; });
}
function flaechen() {
  const p = geoPath(proj).digits(4);
  R.forEach((r) => {
    if (!r.g) return;
    r.d = p(r.g);
    r.b = p.bounds(r.g);
    r.gr = Math.max(r.b[1][0] - r.b[0][0], r.b[1][1] - r.b[0][1]);
  });
  gf.selectAll('path').data(R.filter((r) => r.g).sort((a, b) => b.gr - a.gr), (r) => r.id).join((en) => en.append('path').on('click', (ev, r) => waehle(r.id, { flug: false })))
    .attr('d', (r) => r.d).attr('data-id', (r) => r.id);
}
const gross = (r) => r.g && r.gr * t.k > 40;
function zurRegion(r) {
  if (!r.g) return flieg(Math.max(t.k, 12), r.p[0], r.p[1]);
  const [a, z] = r.b;
  flieg(Math.min(600, 0.72 * Math.min(B / (z[0] - a[0]), H / (z[1] - a[1]))), (a[0] + z[0]) / 2, (a[1] + z[1]) / 2, 900);
}
function zeige(rahmen, dauer = 650) {
  const a = proj([rahmen[0][0], rahmen[1][1]]), z = proj([rahmen[1][0], rahmen[0][1]]);
  const k = Math.max(1, Math.min(40, 0.92 * Math.min((B - 30) / (z[0] - a[0]), H / (z[1] - a[1]))));
  flieg(k, (a[0] + z[0]) / 2, (a[1] + z[1]) / 2, dauer);
}
function flieg(k, x, y, dauer = 650) {
  const ziel = zoomIdentity.translate(B / 2 - k * x, H / 2 - k * y).scale(k);
  if (ruhig || !dauer) svg.call(zoomer.transform, ziel); else svg.transition().duration(dauer).call(zoomer.transform, ziel);
}
function zeichne() {
  if (!proj) return;
  if (t.k > 5) ladeDetail();
  const ids = new Set(sichtbar.map((r) => r.id));
  gf.selectAll('path').attr('class', (r) => 't-' + r.typ[0] + (r.id === gewaehlt ? ' an' : '')).attr('display', (r) => (ids.has(r.id) ? null : 'none'));
  // Nahe beieinander liegende Punkte werden zu einer Zahl zusammengefasst.
  const gruppen = [];
  const pkt = sichtbar.map((r) => ({ r, x: t.applyX(r.p[0]), y: t.applyY(r.p[1]) })).sort((a, b) => (b.r.id === gewaehlt) - (a.r.id === gewaehlt));
  for (const q of pkt) {
    const gr = gross(q.r);
    const n = !gr && gruppen.find((c) => !c.fix && !c.gr && q.r.id !== gewaehlt && Math.hypot(c.x - q.x, c.y - q.y) < 32);
    if (n) { n.m.push(q.r); n.x += (q.x - n.x) / n.m.length; n.y += (q.y - n.y) / n.m.length; }
    else gruppen.push({ x: q.x, y: q.y, m: [q.r], gr, fix: q.r.id === gewaehlt });
  }
  const s = gm.selectAll('g.m').data(gruppen, (c) => c.m.map((r) => r.id).join()).join((en) => {
    const e = en.append('g').attr('class', 'm').attr('role', 'button').attr('tabindex', 0)
      .on('click', (ev, c) => klick(c)).on('keydown', (ev, c) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); klick(c); } });
    e.append('circle').attr('class', 'ziel').attr('r', 20);
    e.append('circle').attr('class', 'punkt');
    e.append('text');
    return e;
  });
  s.attr('transform', (c) => `translate(${c.x.toFixed(1)},${c.y.toFixed(1)})`)
    .attr('class', (c) => 'm ' + (c.m.length > 1 ? 'viele' : 't-' + c.m[0].typ[0]) + (c.fix ? ' an' : '') + (c.gr ? ' gebiet' : ''))
    .attr('aria-label', (c) => (c.m.length > 1 ? c.m.length + ' Regionen, vergrössern' : c.m[0].name + ', ' + c.m[0].land));
  s.select('.punkt').attr('r', (c) => (c.m.length > 1 ? 11 + Math.min(7, c.m.length / 2) : c.gr ? 0 : c.fix ? 10 : 7));
  const belegt = gruppen.filter((c) => !c.gr).map((c) => [c.x - 13, c.y - 13, c.x + 13, c.y + 13]);
  const frei = (x, y, w) => { const q = [x, y - 9, x + w, y + 9]; if (q[0] < 2 || q[2] > B - 2 || belegt.some((b) => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])) return false; belegt.push(q); return true; };
  s.select('text').each(function (c) {
    const e = select(this);
    if (c.m.length > 1) { e.text(c.m.length).attr('x', 0).attr('y', 5).attr('text-anchor', 'middle'); return; }
    const w = c.m[0].name.length * 7.8;
    if (c.gr) { e.text(frei(c.x - w / 2, c.y, w) ? c.m[0].name : '').attr('x', 0).attr('y', 5).attr('text-anchor', 'middle'); return; }
    const an = c.fix || t.k > 4;
    if (an && frei(c.x + 17, c.y, w)) e.text(c.m[0].name).attr("x", 17).attr('y', 5).attr('text-anchor', 'start');
    else if (an && frei(c.x - 17 - w, c.y, w)) e.text(c.m[0].name).attr("x", -17).attr('y', 5).attr('text-anchor', 'end');
    else e.text('');
  });
  const orte = [];
  if (t.k > 4) {
    const gesehen = new Set(), dazu = (l, c) => l.forEach((o) => { if (!gesehen.has(o[0])) { gesehen.add(o[0]); const p = proj([o[2], o[1]]); orte.push({ n: o[0], c, x: t.applyX(p[0]), y: t.applyY(p[1]) }); } });
    const nahe = sichtbar.filter((r) => r.g && r.gr * t.k > 130).sort((a, b) => (b.id === gewaehlt) - (a.id === gewaehlt));
    nahe.forEach((r) => dazu(r.orte, 'weinort'));
    dazu(STAEDTE, 'stadt');
    nahe.forEach((r) => dazu(r.stadt, 'stadt'));
  }
  const st = orte
    .filter((o) => o.x > 0 && o.x < B && o.y > 0 && o.y < H && frei(o.x - 4, o.y, o.n.length * 6.6 + 12));
  gs.selectAll('g').data(st, (o) => o.c + o.n).join((en) => { const e = en.append('g').attr('class', (o) => o.c); e.append('rect').attr('x', -2).attr('y', -2).attr('width', 4).attr('height', 4); e.append('text').attr('x', 6).attr('y', 4).text((o) => o.n); return e; })
    .attr('transform', (o) => `translate(${o.x.toFixed(1)},${o.y.toFixed(1)})`);
}
function klick(c) {
  if (c.m.length === 1) return waehle(c.m[0].id, { flug: false });
  const la = c.m.map((r) => r.lat), ln = c.m.map((r) => r.lng), d = 0.35;
  zeige([[Math.min(...ln) - d, Math.min(...la) - d], [Math.max(...ln) + d, Math.max(...la) + d]]);
}
function waehle(id, { flug = true, hash = true, hin = false } = {}) {
  const r = R.find((x) => x.id === id);
  if (!r) return;
  gewaehlt = id;
  if (!sichtbar.includes(r)) { zurueck(); }
  document.querySelectorAll('.guide').forEach((a) => { a.hidden = a.id !== id; });
  $('start').hidden = true;
  $('kname').textContent = r.name;
  $('kinfo').textContent = r.land + ' · ' + r.trauben.split(', ').slice(0, 2).join(', ');
  $('karten-info').hidden = false;
  document.querySelectorAll('.liste a').forEach((a) => { if (a.hash === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  document.title = r.name + ': Wein und Reiseguide | Fabio Witt';
  if (hash) history.replaceState(null, '', '#' + id);
  zeichne();
  if (flug || !gross(r)) zurRegion(r);
  if (hin) $('kartenteil').scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
}
const F = { ort: 'alle', typ: '', monat: '', q: '' };
function passt(r) {
  if (F.ort === 'nah' ? !r.zh : F.ort !== 'alle' && r.k !== F.ort) return false;
  if (F.typ && !r.typ.includes(F.typ)) return false;
  if (F.monat && !r.monate.includes(+F.monat)) return false;
  return !F.q || r.such.includes(F.q);
}
function filtere(zoomen) {
  sichtbar = R.filter(passt);
  const ids = new Set(sichtbar.map((r) => r.id));
  document.querySelectorAll('.liste li').forEach((li) => { li.hidden = !ids.has(li.dataset.id); });
  document.querySelectorAll('.liste section').forEach((s) => { s.hidden = !s.querySelector('li:not([hidden])'); });
  $('zahl').textContent = sichtbar.length === 0 ? 'Keine Region passt, bitte Filter lockern.' : sichtbar.length === 1 ? '1 Region' : sichtbar.length + ' Regionen';
  $('leeren').hidden = F.ort === 'alle' && !F.typ && !F.monat && !F.q;
  document.querySelectorAll('#orte button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.o === F.ort));
  zeichne();
  if (zoomen) zeige(SICHT[F.ort]);
}
function zurueck() { F.ort = 'alle'; F.typ = F.monat = F.q = ''; $('typ').value = $('monat').value = $('q').value = ''; filtere(false); }

$('orte').onclick = (e) => { const b = e.target.closest('button'); if (b) { F.ort = b.dataset.o; filtere(true); } };
$('typ').onchange = (e) => { F.typ = e.target.value; filtere(); };
$('monat').onchange = (e) => { F.monat = e.target.value; filtere(); };
$('q').oninput = (e) => { F.q = e.target.value.trim().toLowerCase(); filtere(); if (F.q && sichtbar.length === 1) { zurRegion(sichtbar[0]); } };
$('leeren').onclick = () => { zurueck(); zeige(SICHT.alle); };
$('plus').onclick = () => svg.transition().duration(ruhig ? 0 : 250).call(zoomer.scaleBy, 1.8);
$('minus').onclick = () => svg.transition().duration(ruhig ? 0 : 250).call(zoomer.scaleBy, 1 / 1.8);
$('ganz').onclick = () => zeige(SICHT.alle);
$('lesen').onclick = () => $('guides').scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
document.addEventListener('click', (e) => { const a = e.target.closest('a[data-region]'); if (a) { e.preventDefault(); waehle(a.hash.slice(1), { hin: true }); } });
addEventListener('hashchange', () => waehle(location.hash.slice(1), { hash: false }));
new ResizeObserver(groesse).observe(box);

document.documentElement.classList.add('js');
document.querySelectorAll('.guide').forEach((a) => { a.hidden = true; });
$('start').hidden = false;
groesse();
filtere(false);
fetch(box.dataset.flaechen).then((r) => r.json()).then((d) => {
  R.forEach((r) => { const f = d[r.id]; if (f) { r.g = f.g; r.orte = f.orte; r.stadt = f.stadt; } });
  flaechen(); zeichne();
  if (gewaehlt) zurRegion(R.find((r) => r.id === gewaehlt));
}).catch(() => {});
const h = location.hash.slice(1);
if (R.some((r) => r.id === h)) { waehle(h, { hash: false }); $('kartenteil').scrollIntoView(); }
fetch('/fabio/reisen-world.json').then((r) => r.json()).then((d) => { welt = d; if (!detail) form(); }).catch(() => { $('zahl').textContent = 'Kartenbild nicht geladen. Die Reiseguides funktionieren trotzdem.'; });
