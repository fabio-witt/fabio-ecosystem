#!/usr/bin/env node
/*
 * Baut den öffentlichen SAP EWM Kurs nach /sap-ewm-kurs/ (indexierbar).
 *
 *   node scripts/lernpfad/build-ewm-kurs.cjs
 *
 * Quelle ist das Modul "ewm" aus kurs-data.cjs: <mt>…</mt> fällt weg, <pub>…</pub>
 * erscheint. Der Build bricht ab, wenn Firmen- oder Privatinhalte durchrutschen.
 * Danach: python3 scripts/build-grammarbay-sitemap.py (die URLs stehen in sitemap.xml).
 */
const fs = require('fs');
const path = require('path');
const { buildCourse } = require('./lernpfad-lib.cjs');
const ewm = require('./kurs-data.cjs').find((m) => m.id === 'ewm');

const ROOT = path.join(__dirname, '..', '..');
const BASE = '/sap-ewm-kurs';
const NAME = 'SAP EWM Kurs auf Deutsch';

const r = buildCourse({
  modules: [{ ...ewm, lessons: ewm.lessons.filter((l) => !l.privateOnly), title: 'SAP EWM von Grund auf', summary: ewm.publicSummary || ewm.summary }],
  out: path.join(ROOT, 'sap-ewm-kurs'),
  base: BASE,
  isPublic: true,
  rootDir: ROOT,
  site: {
    origin: 'https://grammarbay.com',
    courseName: NAME,
    crumb: 'SAP EWM Kurs',
    titleSuffix: 'SAP EWM Kurs',
    icon: '/assets/grammarbay-pirate.svg?v=pirate3',
    brand: '📦 SAP EWM Kurs <span>kostenlos, auf Deutsch</span>',
    nav: `<a href="${BASE}/">Kurs</a><a href="${BASE}/glossar">Glossar</a><a href="/dachwerk/">SAP-Beratung</a><a href="/dachwerk/blog.html">SAP-Blog</a><a href="/fabio/">Über mich</a>`,
    footer: `${NAME} von <a href="/fabio/">Fabio Witt</a>, SAP-Berater für Produktion und Supply Chain · <a href="/dachwerk/">SAP-Beratung</a> · <a href="/impressum">Impressum</a> · <a href="/datenschutz">Datenschutz</a><br>SAP, SAP EWM und SAP S/4HANA sind Marken der SAP SE. Unabhängiges Lernangebot, keine offizielle SAP-Schulung. Angaben ohne Gewähr; Funktionen und Lizenzen unterscheiden sich je nach Release.`,
    hubTitle: 'Kostenloser SAP EWM Kurs auf Deutsch',
    hubDesc: 'Kostenloser SAP EWM Kurs auf Deutsch mit englischen Fachbegriffen: Architektur, Customizing, Wareneingang, Warenausgang, Wellen, Produktionsversorgung, Automatisierung, Kennzahlen, Projekt, Betrieb, Migration von WM, Fallstudie und Abschlusstest.',
    hero: ({ lessons, hours, first }) => `<h1>SAP EWM Kurs: kostenlos und auf Deutsch</h1>
<p>Von der Architektur über Customizing, Wareneingang, Warenausgang, Wellen und Produktionsversorgung bis zu Automatisierung, Kennzahlen, Projekt, Betrieb und Migration von WM. Jeder Fachbegriff steht mit <span class="term">englischer Übersetzung<span class="en" lang="en">English translation</span></span>, damit du auch in englischsprachigen Projekten sicher bist. Mit Quiz in jeder Lektion, Fallstudie und Abschlusstest.</p>
<p class="meta">${lessons} Lektionen · ca. ${hours} Stunden · ohne Anmeldung · <span data-progress>0</span> von ${lessons} erledigt (wird nur in deinem Browser gespeichert)</p>
<div class="bar"><span data-progressbar></span></div>
<p class="meta" data-next-wrap hidden>Weiter mit: <a data-next href="#"></a></p>
<p class="cta"><a class="btn" href="${first}" data-continue>Kurs starten</a> <a class="btn ghost" href="${BASE}/glossar">Glossar und Karteikarten</a> <a class="btn ghost" href="/downloads/sap-ewm-kurs.pdf" download>📄 Kurs als PDF</a> <a class="btn ghost" href="/dachwerk/">SAP-Beratung anfragen</a></p>
<h2>Für wen ist der Kurs?</h2>
<ul><li>SAP-Berater aus MM, PP oder SD, die in EWM einsteigen</li><li>Key User und Projektleiter auf Kundenseite, die ein EWM-Projekt begleiten</li><li>Alle, die von SAP WM auf EWM umsteigen</li></ul>`,
    hubExtra: `<section class="module"><h2>🤝 Hilfe im echten Projekt?</h2><p>Ich unterstütze Unternehmen bei SAP-Projekten in Produktion, Supply Chain und Lager, von der Vorstudie bis zum Go-live.</p><p><a class="btn" href="/dachwerk/">Zur SAP-Beratung</a></p></section>`,
  },
});

// URLs in die Sitemap eintragen (die Daten setzt build-grammarbay-sitemap.py)
const sitemap = path.join(ROOT, 'sitemap.xml');
let xml = fs.readFileSync(sitemap, 'utf8').replace(/ *<url><loc>https:\/\/grammarbay\.com\/sap-ewm-kurs\/[^\n]*\n/g, '');
const lines = r.urls.filter((u) => !u.endsWith('/seiten')).map((u) => `  <url><loc>https://grammarbay.com${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n`).join('');
xml = xml.replace('</urlset>', `${lines}</urlset>`);
fs.writeFileSync(sitemap, xml);
console.log(`SAP EWM Kurs: ${r.lessons} Lektionen, ${r.terms} Glossarbegriffe → sap-ewm-kurs/ (${r.urls.length - 1} URLs in sitemap.xml)`);
