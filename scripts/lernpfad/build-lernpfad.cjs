#!/usr/bin/env node
/*
 * Baut den Lernpfad "Supply Chain Designer" nach /fabio/lernpfad/.
 *
 *   node scripts/lernpfad/build-lernpfad.cjs
 *
 * Inhalte: scripts/lernpfad/kurs-data.cjs. Begriffe in {{Deutsch|English}}
 * werden hervorgehoben und landen im Glossar. Seiten sind noindex (persönlicher Kurs).
 */
const fs = require('fs');
const path = require('path');
const modules = require('./kurs-data.cjs');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'fabio', 'lernpfad');
const BASE = '/fabio/lernpfad';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

// ---- Begriffe sammeln -------------------------------------------------------
const glossary = new Map();
function addTerm(de, en, where) {
  const key = strip(de).trim().toLowerCase();
  if (!key) return;
  const entry = glossary.get(key) || { de: strip(de).trim(), en: new Set(), where: new Map() };
  for (const part of strip(en).split(/\s*\/\s*(?![^()]*\))/)) if (part.trim()) entry.en.add(part.trim());
  if (where) entry.where.set(where.href, where.title);
  glossary.set(key, entry);
}

function renderBody(html, where) {
  let out = html.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, de, en) => {
    addTerm(de, en, where);
    return `<span class="term">${de}<span class="en" lang="en">${en}</span></span>`;
  });
  // Zweisprachige Tabellen (erste Spalten Deutsch | Englisch) ebenfalls ins Glossar
  out.replace(/<table>([\s\S]*?)<\/table>/g, (_, inner) => {
    const rows = [...inner.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd]>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1]));
    if (rows.length && /^deutsch$/i.test(strip(rows[0][0] || '')) && /^englisch$/i.test(strip(rows[0][1] || ''))) {
      for (const r of rows.slice(1)) {
        const de = strip(r[0] || '');
        if (de.split(' ').length <= 5 && !/[?.]$/.test(de)) addTerm(de, r[1] || '', where);
      }
    }
    return '';
  });
  return out;
}

// ---- Seitenrahmen -----------------------------------------------------------
function page({ title, desc, body, crumbs = [] }) {
  const crumbHtml = [`<a href="${BASE}/">Lernpfad</a>`, ...crumbs].join(' <span aria-hidden="true">›</span> ');
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>${esc(title)} · Lernpfad Supply Chain Designer</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="/assets/grammarbay-pirate.svg?v=pirate3" type="image/svg+xml">
<link rel="stylesheet" href="${BASE}/lernpfad.css">
</head><body>
<header class="top"><div class="in"><a class="brand" href="${BASE}/">📘 Lernpfad <span>Supply Chain Designer</span></a>
<nav><a href="${BASE}/">Kurs</a><a href="${BASE}/glossar">Glossar</a><a href="${BASE}/seiten">Alle Seiten</a><a href="/fabio/mettler-toledo">🔒 Überblick</a></nav>
<button class="entoggle" type="button" data-entoggle aria-pressed="true" title="Englische Begriffe ein oder aus">EN an</button></div></header>
<main class="in"><p class="crumbs">${crumbHtml}</p>
${body}
</main>
<footer class="in foot"><a href="/fabio/">Fabio Witt</a> · <a href="${BASE}/seiten">Seitenverzeichnis</a> · persönlicher Lernpfad, Stand ${new Date().toISOString().slice(0, 10).split('-').reverse().join('.')}</footer>
<script src="${BASE}/lernpfad.js" defer></script>
</body></html>
`;
}

// ---- Lektionen --------------------------------------------------------------
const flat = [];
for (const m of modules) for (const l of m.lessons) flat.push({ m, l, href: `${BASE}/${m.id}/${l.id}` });

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

flat.forEach(({ m, l, href }, i) => {
  const body = renderBody(l.body, { href, title: `${m.nr}.${m.lessons.indexOf(l) + 1} ${l.title}` });
  const prev = flat[i - 1];
  const next = flat[i + 1];
  const quiz = l.quiz && l.quiz.length ? `<section class="quiz"><h2>✅ Selbsttest</h2>${l.quiz.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>` : '';
  const html = page({
    title: l.title,
    desc: `${m.title}: ${l.title}`,
    crumbs: [`<a href="${BASE}/#${m.id}">${m.nr}. ${esc(m.title)}</a>`],
    body: `<article class="lesson" data-lesson="${m.id}/${l.id}">
<p class="kicker">${m.icon} Modul ${m.nr} · Lektion ${m.lessons.indexOf(l) + 1} von ${m.lessons.length} · ca. ${l.minutes} Min.</p>
<h1>${esc(l.title)}</h1>
${body}
${quiz}
<label class="done"><input type="checkbox" data-done="${m.id}/${l.id}"> Lektion erledigt</label>
<nav class="pager">${prev ? `<a href="${prev.href}">‹ ${esc(prev.l.title)}</a>` : '<span></span>'}${next ? `<a class="next" href="${next.href}">${esc(next.l.title)} ›</a>` : `<a class="next" href="${BASE}/glossar">Zum Glossar ›</a>`}</nav>
</article>`,
  });
  const file = path.join(OUT, m.id, `${l.id}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
});

// ---- Startseite -------------------------------------------------------------
const totalMin = flat.reduce((s, x) => s + x.l.minutes, 0);
const hub = page({
  title: 'Kursübersicht',
  desc: 'Persönlicher Kurs: Mettler Toledo, Supply Chain, SAP und SAP EWM, auf Deutsch mit englischen Fachbegriffen.',
  body: `<section class="hero"><h1>Supply Chain Designer: dein Lernpfad</h1>
<p>Alles, was du für den Start bei Mettler Toledo brauchst: das Unternehmen, Supply-Chain-Wissen, die SAP-Landschaft und ein kompletter SAP-EWM-Kurs. Auf Deutsch, jeder Fachbegriff mit <span class="term">englischer Übersetzung<span class="en" lang="en">English translation</span></span>.</p>
<p class="meta">${modules.length} Module · ${flat.length} Lektionen · ca. ${(Math.round(totalMin / 6) / 10).toLocaleString("de-DE")} Stunden · <span data-progress>0</span> von ${flat.length} erledigt</p>
<div class="bar"><span data-progressbar></span></div>
<p class="cta"><a class="btn" href="${flat[0].href}">Kurs starten</a> <a class="btn ghost" href="/fabio/mettler-toledo">🔒 Persönlicher Überblick</a> <a class="btn ghost" href="${BASE}/glossar">Glossar DE/EN</a></p></section>
${modules.map((m) => `<section class="module" id="${m.id}"><h2>${m.icon} ${m.nr}. ${esc(m.title)} <small lang="en">${esc(m.en)}</small></h2><p>${esc(m.summary)}</p>
<ol class="lessons">${m.lessons.map((l) => `<li><a href="${BASE}/${m.id}/${l.id}">${esc(l.title)}</a> <span class="min">${l.minutes} Min.</span> <span class="tick" data-tick="${m.id}/${l.id}"></span></li>`).join('')}</ol></section>`).join('\n')}
<section class="module"><h2>📒 Glossar</h2><p>Alle Begriffe aus dem Kurs, durchsuchbar, Deutsch und Englisch.</p><p><a href="${BASE}/glossar">Zum Glossar</a></p></section>`,
});
fs.writeFileSync(path.join(OUT, 'index.html'), hub);

// ---- Glossar ----------------------------------------------------------------
const entries = [...glossary.values()].sort((a, b) => a.de.localeCompare(b.de, 'de'));
const gloss = page({
  title: 'Glossar Deutsch Englisch',
  desc: 'Supply-Chain- und SAP-Begriffe auf Deutsch und Englisch.',
  crumbs: ['Glossar'],
  body: `<h1>Glossar Deutsch · Englisch</h1>
<p>${entries.length} Begriffe aus allen Lektionen. Tipp: Englisch ausblenden (Knopf oben rechts) und dich selbst abfragen.</p>
<input class="search" type="search" placeholder="Begriff suchen, deutsch oder englisch" data-search aria-label="Glossar durchsuchen">
<table class="glossary"><thead><tr><th>Deutsch</th><th>Englisch</th><th>Lektion</th></tr></thead><tbody>
${entries.map((e) => `<tr><td>${esc(e.de)}</td><td lang="en"><span class="en">${esc([...e.en].join(' / '))}</span></td><td>${[...e.where].map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(', ')}</td></tr>`).join('\n')}
</tbody></table>`,
});
fs.writeFileSync(path.join(OUT, 'glossar.html'), gloss);

// ---- Seitenverzeichnis ------------------------------------------------------
const seiten = page({
  title: 'Alle Seiten',
  desc: 'Seitenverzeichnis des Lernpfads.',
  crumbs: ['Alle Seiten'],
  body: `<h1>Alle Seiten</h1>
<ul class="sitemap">
<li><a href="/fabio/mettler-toledo">🔒 Persönlicher Überblick: Rolle, Projekte, offene Fragen, Karriereplan</a> (Passwort)</li>
<li><a href="${BASE}/">Kursübersicht</a></li>
${modules.map((m) => `<li>${m.icon} <b>${m.nr}. ${esc(m.title)}</b><ul>${m.lessons.map((l, i) => `<li><a href="${BASE}/${m.id}/${l.id}">${m.nr}.${i + 1} ${esc(l.title)}</a></li>`).join('')}</ul></li>`).join('\n')}
<li><a href="${BASE}/glossar">Glossar Deutsch · Englisch</a> (${entries.length} Begriffe)</li>
</ul>`,
});
fs.writeFileSync(path.join(OUT, 'seiten.html'), seiten);

// ---- Statische Dateien ------------------------------------------------------
for (const f of ['lernpfad.css', 'lernpfad.js']) fs.copyFileSync(path.join(__dirname, f), path.join(OUT, f));

// Hausregel prüfen: keine Gedankenstriche
const bad = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.html$/.test(f) && /[–—]/.test(fs.readFileSync(p, 'utf8'))) bad.push(path.relative(ROOT, p));
  }
})(OUT);
if (bad.length) { console.error('Gedankenstriche gefunden in:', bad.join(', ')); process.exit(1); }

console.log(`Lernpfad: ${modules.length} Module, ${flat.length} Lektionen, ${entries.length} Glossarbegriffe → ${path.relative(ROOT, OUT)}/`);
