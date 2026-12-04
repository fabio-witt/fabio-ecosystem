#!/usr/bin/env node
// Builds the password-protected family tree page data.
//
// The GEDCOM file and the research notes stay private and are never committed.
// This script reads them, turns them into compact JSON and encrypts that JSON
// with the page password (PBKDF2-SHA256 + AES-256-GCM). Only the encrypted
// result is written to the site, so the data cannot be read without the password.
//
// Usage:
//   STAMMBAUM_PASSWORD=… node scripts/stammbaum/build-stammbaum.cjs <file.ged> [erkenntnisse.json]
//
// erkenntnisse.json (optional):
//   {
//     "summary": "Markdown-like text shown on the Erkenntnisse tab",
//     "findings": [ { "title": "…", "text": "…", "people": ["@I12@", "Johann Witt"] } ],
//     "people": { "@I12@": "Extra note for this person", "Johann Witt 1850": "…" },
//     "root": "@I1@"
//   }
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const [gedPath, notesPath] = process.argv.slice(2);
const password = process.env.STAMMBAUM_PASSWORD;
if (!gedPath || !password) {
  console.error('Usage: STAMMBAUM_PASSWORD=… node build-stammbaum.cjs <file.ged> [erkenntnisse.json]');
  process.exit(1);
}

// ---------- read GEDCOM (UTF-8, UTF-16 or Latin-1) ----------
function readText(file) {
  const buffer = fs.readFileSync(file);
  if (buffer[0] === 0xff && buffer[1] === 0xfe) return buffer.toString('utf16le').slice(1);
  if (buffer[0] === 0xfe && buffer[1] === 0xff) {
    const swapped = Buffer.from(buffer);
    swapped.swap16();
    return swapped.toString('utf16le').slice(1);
  }
  const utf8 = buffer.toString('utf8').replace(/^﻿/, '');
  // Fall back to Latin-1 when the file is clearly not UTF-8.
  return utf8.includes('�') ? buffer.toString('latin1') : utf8;
}

function parseLines(text) {
  const root = { tag: 'ROOT', children: [] };
  const stack = [root];
  for (const raw of text.split(/\r\n|\r|\n/)) {
    const line = raw.replace(/^\s+/, '');
    if (!line) continue;
    const match = line.match(/^(\d+)\s+(@[^@]+@\s+)?(\S+)(?:\s(.*))?$/);
    if (!match) continue;
    const level = Number(match[1]);
    const node = { xref: match[2] ? match[2].trim() : null, tag: match[3], value: match[4] ?? '', children: [] };
    while (stack.length > level + 1) stack.pop();
    const parent = stack[stack.length - 1];
    // CONC / CONT continue the parent's value.
    if (node.tag === 'CONC') { parent.value += node.value; continue; }
    if (node.tag === 'CONT') { parent.value += '\n' + node.value; continue; }
    parent.children.push(node);
    stack.push(node);
  }
  return root.children;
}

const records = parseLines(readText(gedPath));
const byXref = new Map(records.filter((r) => r.xref).map((r) => [r.xref, r]));
const child = (node, tag) => node.children.find((c) => c.tag === tag);
const children = (node, tag) => node.children.filter((c) => c.tag === tag);
const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

// Ancestry stores notes as HTML; keep the text and paragraph breaks.
function plain(value) {
  return String(value ?? '')
    .replace(/<\/p>\s*<p>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, ' ')
    // Ancestry adds "AGE: 19" lines; the page computes ages itself.
    .split('\n').map((line) => line.trim()).filter((line) => line && !/^AGE: ?\d+$/i.test(line)).join('\n');
}

function noteText(node) {
  // Inline note or a pointer to a NOTE record.
  if (/^@[^@]+@$/.test(node.value.trim())) {
    const record = byXref.get(node.value.trim());
    return record ? plain(record.value) : '';
  }
  return plain(node.value);
}

function sourceText(node) {
  const pointer = node.value.trim();
  const record = /^@[^@]+@$/.test(pointer) ? byXref.get(pointer) : null;
  const title = record ? clean(child(record, 'TITL')?.value || child(record, 'ABBR')?.value) : clean(pointer);
  const page = plain(child(node, 'PAGE')?.value);
  return [title, page].filter(Boolean).join(', ');
}

const EVENT_TAGS = {
  BIRT: 'Geburt', CHR: 'Taufe', BAPM: 'Taufe', DEAT: 'Tod', BURI: 'Beerdigung', CREM: 'Kremation',
  MARR: 'Heirat', DIV: 'Scheidung', ENGA: 'Verlobung', EMIG: 'Auswanderung', IMMI: 'Einwanderung',
  RESI: 'Wohnort', CENS: 'Volkszählung', OCCU: 'Beruf', EDUC: 'Ausbildung', CONF: 'Konfirmation',
  NATU: 'Einbürgerung', GRAD: 'Abschluss', RETI: 'Ruhestand', MILI: 'Militär', EVEN: 'Ereignis', RELI: 'Religion',
};

function event(node) {
  const type = clean(child(node, 'TYPE')?.value);
  const out = { t: node.tag, l: type && node.tag === 'EVEN' ? type : EVENT_TAGS[node.tag] };
  const date = clean(child(node, 'DATE')?.value);
  const place = clean(child(node, 'PLAC')?.value);
  const value = clean(node.value).replace(/^AGE: ?\d+\s*/i, '');
  if (date) out.d = date;
  if (place) out.p = place;
  if (value && value !== 'Y') out.v = value;
  const notes = [...new Set(children(node, 'NOTE').map(noteText).filter(Boolean))];
  if (notes.length) out.n = notes.join('\n');
  const sources = [...new Set(children(node, 'SOUR').map(sourceText).filter(Boolean))];
  if (sources.length) out.s = sources;
  return out;
}

function yearOf(date) {
  const match = String(date || '').match(/(\d{3,4})(?!.*\d{3,4})/);
  return match ? Number(match[1]) : null;
}

const people = {};
const families = {};

for (const record of records) {
  if (record.tag === 'INDI') {
    const nameNode = child(record, 'NAME');
    const rawName = nameNode ? nameNode.value : '';
    const given = clean(child(nameNode || { children: [] }, 'GIVN')?.value) || clean(rawName.split('/')[0]);
    const surname = clean(child(nameNode || { children: [] }, 'SURN')?.value) || clean((rawName.split('/')[1]) || '');
    const married = children(record, 'NAME').slice(1).map((n) => clean(n.value.replace(/\//g, ' '))).filter(Boolean);
    const events = record.children.filter((c) => EVENT_TAGS[c.tag]).map(event);
    const birth = events.find((e) => e.t === 'BIRT') || events.find((e) => e.t === 'CHR' || e.t === 'BAPM');
    const death = events.find((e) => e.t === 'DEAT') || events.find((e) => e.t === 'BURI');
    const person = {
      g: given || '?', s: surname, x: clean(child(record, 'SEX')?.value).toUpperCase() || 'U',
      e: events, fc: children(record, 'FAMC').map((c) => c.value.trim()), fs: children(record, 'FAMS').map((c) => c.value.trim()),
    };
    if (married.length) person.a = married;
    if (birth) person.by = yearOf(birth.d);
    if (death) person.dy = yearOf(death.d);
    if (death || children(record, 'DEAT').length) person.dead = 1;
    const notes = children(record, 'NOTE').map(noteText).filter(Boolean);
    if (notes.length) person.n = notes.join('\n\n');
    const sources = [...new Set(children(record, 'SOUR').map(sourceText).filter(Boolean))];
    if (sources.length) person.src = sources;
    people[record.xref] = person;
  } else if (record.tag === 'FAM') {
    families[record.xref] = {
      h: child(record, 'HUSB')?.value.trim() || null,
      w: child(record, 'WIFE')?.value.trim() || null,
      c: children(record, 'CHIL').map((c) => c.value.trim()),
      e: record.children.filter((c) => EVENT_TAGS[c.tag]).map(event),
    };
  }
}

// Repair links that only one side of the file states.
for (const [id, family] of Object.entries(families)) {
  for (const spouse of [family.h, family.w]) if (spouse && people[spouse] && !people[spouse].fs.includes(id)) people[spouse].fs.push(id);
  for (const kid of family.c) if (people[kid] && !people[kid].fc.includes(id)) people[kid].fc.push(id);
}

// ---------- research notes ----------
let notes = {};
if (notesPath) notes = JSON.parse(fs.readFileSync(notesPath, 'utf8'));

function findPerson(key) {
  if (people[key]) return key;
  const wanted = key.toLowerCase().replace(/\s+/g, ' ').trim();
  const year = (wanted.match(/\b(\d{4})\b/) || [])[1];
  const name = wanted.replace(/\b\d{4}\b/, '').trim();
  const hits = Object.entries(people).filter(([, p]) => `${p.g} ${p.s}`.toLowerCase().includes(name)
    && (!year || String(p.by) === year));
  return hits.length === 1 ? hits[0][0] : null;
}

const unresolved = [];
for (const [key, text] of Object.entries(notes.people || {})) {
  const id = findPerson(key);
  if (!id) { unresolved.push(key); continue; }
  people[id].k = (people[id].k ? people[id].k + '\n\n' : '') + text;
}
const findings = (notes.findings || []).map((finding) => ({
  title: finding.title, text: finding.text, tag: finding.tag || '',
  people: (finding.people || []).map((key) => findPerson(key)).filter(Boolean),
}));

// ---------- root person ----------
let root = notes.root && findPerson(notes.root);
if (!root) root = findPerson('fabio witt');
if (!root) {
  const header = records.find((r) => r.tag === 'HEAD');
  const submitterRoot = header && clean(child(header, '_ROOT')?.value || '');
  root = (submitterRoot && people[submitterRoot]) ? submitterRoot : Object.keys(people)[0];
}

const head = records.find((r) => r.tag === 'HEAD');
const headNote = head ? children(head, 'NOTE').map(noteText).join('\n') : '';
const data = { v: 1, built: new Date().toISOString().slice(0, 10), root, people, families, summary: notes.summary || headNote, findings };
const json = JSON.stringify(data);
// Optional plain copy for local checks only; never write it into the site.
if (process.env.STAMMBAUM_DUMP) fs.writeFileSync(process.env.STAMMBAUM_DUMP, json);

// ---------- encrypt ----------
const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const iterations = 600000;
const key = crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256');
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const encrypted = Buffer.concat([cipher.update(json, 'utf8'), cipher.final(), cipher.getAuthTag()]);

const out = path.join(__dirname, '..', '..', 'fabio', 'stammbaum-data.js');
fs.writeFileSync(out, `window.STAMMBAUM=${JSON.stringify({
  iter: iterations, salt: salt.toString('base64'), iv: iv.toString('base64'), data: encrypted.toString('base64'),
})};\n`);

const familyCount = Object.keys(families).length;
console.log(`Stammbaum: ${Object.keys(people).length} Personen, ${familyCount} Familien, ${findings.length} Erkenntnisse.`);
console.log(`Startperson: ${people[root]?.g} ${people[root]?.s} (${root})`);
if (unresolved.length) console.log(`Nicht zugeordnete Notizen: ${unresolved.join('; ')}`);
console.log(`Geschrieben: ${path.relative(process.cwd(), out)} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
