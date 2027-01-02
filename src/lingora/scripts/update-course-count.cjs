// Keeps the course count on the static pages (navigation, GrammarBay landing
// pages, titles) in step with the app. Run before committing a new course;
// scripts/tests/learning.test.cjs fails when a page shows an old number.
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./tests/load.cjs');

const root = path.resolve(__dirname, '../../..');
const count = load('features/learn/catalog.ts').courses.length;

// Only phrases that talk about GrammarBay's courses; other numbers stay untouched.
const patterns = [
  /(\d+)( Kurse, A1 bis C2, gratis)/g,
  /(Gratis Sprach-App, )(\d+)( Kurse)/g,
  /(mit )(\d+)( Kursen)/g,
  /(\d+)( Sprachinseln von A1 bis C2)/g,
  /(<div><b>)(\d+)(<\/b>Kurse<\/div>)/g,
  /(<li><b>)(\d+)(<\/b> Kurse<\/li>)/g,
  /(Sprach-App: )(\d+)( Kurse von A1 bis C2)/g,
  /(\| )(\d+)( Kurse, A1–C2, gratis)/g,
  /(class="check">)(\d+)( Kurse, auch)/g,
  /(>)(\d+)( Kurse, tägliche Wiederholung)/g,
];

function update(text) {
  return patterns.reduce((result, pattern) => result.replace(pattern, (...match) => {
    const groups = match.slice(1, -2).filter((part) => typeof part === 'string');
    return groups.map((part) => (/^\d+$/.test(part) ? String(count) : part)).join('');
  }), text);
}

function pages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (['.git', 'node_modules', '_expo', 'src', 'tmp', 'output'].includes(entry.name)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return pages(full);
    return /\.(html|js)$/.test(entry.name) ? [full] : [];
  });
}

if (require.main === module) {
  let changed = 0;
  for (const file of pages(root)) {
    const text = fs.readFileSync(file, 'utf8');
    const next = update(text);
    if (next !== text) { fs.writeFileSync(file, next); changed += 1; }
  }
  // The English dictionary of the static pages: German phrases and their translations.
  const dictionary = path.join(root, 'shared-assets/i18n-en-v70.json');
  const entries = fs.readFileSync(dictionary, 'utf8');
  const counted = entries.replace(/\b\d{3}(?= (?:Kursen?|Sprachinseln|courses|language islands)\b)/g, String(count));
  if (counted !== entries) { fs.writeFileSync(dictionary, counted); changed += 1; }
  console.log(`${count} courses – ${changed} pages updated`);
}

module.exports = { update, pages, root, count };
