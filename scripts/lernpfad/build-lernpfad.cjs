#!/usr/bin/env node
/*
 * Baut den privaten Lernpfad "Supply Chain Designer" nach /fabio/lernpfad/ (noindex).
 *
 *   node scripts/lernpfad/build-lernpfad.cjs
 *
 * Inhalte: scripts/lernpfad/kurs-data.cjs, Baukasten: lernpfad-lib.cjs.
 * Der öffentliche SAP EWM Kurs entsteht aus denselben Daten: build-ewm-kurs.cjs.
 */
const path = require('path');
const { buildCourse } = require('./lernpfad-lib.cjs');
const modules = require('./kurs-data.cjs');

const ROOT = path.join(__dirname, '..', '..');
const BASE = '/fabio/lernpfad';

const r = buildCourse({
  modules,
  out: path.join(ROOT, 'fabio', 'lernpfad'),
  base: BASE,
  isPublic: false,
  rootDir: ROOT,
  site: {
    origin: 'https://grammarbay.com',
    crumb: 'Lernpfad',
    titleSuffix: 'Lernpfad Supply Chain Designer',
    icon: '/assets/grammarbay-pirate.svg?v=pirate3',
    brand: '📘 Lernpfad <span>Supply Chain Designer</span>',
    nav: `<a href="${BASE}/">Kurs</a><a href="${BASE}/glossar">Glossar</a><a href="${BASE}/seiten">Alle Seiten</a><a href="/sap-ewm-kurs/">Öffentlicher EWM Kurs</a><a href="/fabio/mettler-toledo">🔒 Überblick</a>`,
    footer: `<a href="/fabio/">Fabio Witt</a> · <a href="${BASE}/seiten">Seitenverzeichnis</a> · persönlicher Lernpfad`,
    hubTitle: 'Kursübersicht',
    hubDesc: 'Persönlicher Kurs: Mettler Toledo, Supply Chain, SAP und SAP EWM, auf Deutsch mit englischen Fachbegriffen.',
    hero: ({ modules: mods, lessons, hours, first }) => `<h1>Supply Chain Designer: dein Lernpfad</h1>
<p>Alles, was du für den Start bei Mettler Toledo brauchst: das Unternehmen, Supply-Chain-Wissen, die SAP-Landschaft und ein kompletter SAP-EWM-Kurs mit Fallstudie und Abschlusstest. Auf Deutsch, jeder Fachbegriff mit <span class="term">englischer Übersetzung<span class="en" lang="en">English translation</span></span>.</p>
<p class="meta">${mods} Module · ${lessons} Lektionen · ca. ${hours} Stunden · <span data-progress>0</span> von ${lessons} erledigt</p>
<div class="bar"><span data-progressbar></span></div>
<p class="meta" data-next-wrap hidden>Weiter mit: <a data-next href="#"></a></p>
<p class="cta"><a class="btn" href="${first}" data-continue>Kurs starten</a> <a class="btn ghost" href="/fabio/mettler-toledo">🔒 Persönlicher Überblick</a> <a class="btn ghost" href="${BASE}/glossar">Glossar und Karteikarten</a> <a class="btn ghost" href="${BASE}/lernpfad-supply-chain-designer.pdf" download>📄 Ganzer Kurs als PDF</a></p>`,
    sitemapExtra: '<li><a href="/fabio/mettler-toledo">🔒 Persönlicher Überblick: Rolle, Projekte, offene Fragen, Karriereplan</a> (Passwort)</li>\n<li><a href="/sap-ewm-kurs/">Öffentlicher SAP EWM Kurs</a></li>\n',
  },
});
console.log(`Lernpfad: ${r.modules} Module, ${r.lessons} Lektionen, ${r.terms} Glossarbegriffe → fabio/lernpfad/`);
