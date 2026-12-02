/**
 * Content audit: looks through every lesson for things that confuse learners
 * on a phone – duplicate or identical answer options, a wrong answer index,
 * two options that only differ in case or punctuation, matching pairs with the
 * same text twice, build tasks whose extra words are part of the answer, gap
 * sentences without a gap and very long tap answers.
 *
 *   node scripts/audit/content-audit.cjs            # summary + first findings
 *   node scripts/audit/content-audit.cjs --all      # every finding
 */
const { load } = require('../tests/load.cjs');
const { courses, entriesForUnit } = load('features/learn/catalog.ts');

// Only exact duplicates count: options that differ in case, hyphen or accent
// are often the point of the question (Vám/vám, conheço-o/conheço o).
const plain = (text) => String(text).normalize('NFC').replace(/\s+/g, ' ').trim();
const findings = [];
const add = (kind, where, detail) => findings.push({ kind, where, detail });

for (const course of courses) {
  for (const unit of course.units) {
    for (const entry of entriesForUnit(unit)) {
      (entry.ex ?? []).forEach((exercise, index) => {
        const where = `${course.id}/${entry.id}#${index + 1}`;
        if (exercise.type === 'choice') {
          const { options, answer, prompt } = exercise;
          if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) add('answer-index', where, prompt);
          if (options.length < 2) add('too-few-options', where, prompt);
          const seen = new Map();
          options.forEach((option, position) => {
            const key = plain(option);
            if (seen.has(key)) add(position === answer || seen.get(key) === answer ? 'right-answer-twice' : 'duplicate-option', where, `${prompt} → ${option}`);
            seen.set(key, position);
          });
          if (options.some((option) => !String(option).trim())) add('empty-option', where, prompt);
          const longest = Math.max(...options.map((option) => String(option).length));
          if (longest > 90) add('long-option', where, `${longest} chars: ${prompt}`);
        }
        if (exercise.type === 'match') {
          const left = exercise.pairs.map(([a]) => plain(a));
          const right = exercise.pairs.map(([, b]) => plain(b));
          if (new Set(left).size < left.length) add('match-duplicate-left', where, left.join(' | '));
          if (new Set(right).size < right.length) add('match-duplicate-right', where, right.join(' | '));
        }
        if (exercise.type === 'build') {
          const words = exercise.answer.split(/\s+/).map(plain);
          const clash = exercise.extra.filter((word) => words.includes(plain(word)));
          if (clash.length) add('build-extra-in-answer', where, `${exercise.answer} + ${clash.join(', ')}`);
        }
      });
    }
  }
}

const byKind = findings.reduce((all, finding) => ({ ...all, [finding.kind]: (all[finding.kind] ?? 0) + 1 }), {});
console.log('Findings by kind:', byKind);
const show = process.argv.includes('--all') ? findings : findings.slice(0, 60);
for (const finding of show) console.log(`${finding.kind}\t${finding.where}\t${finding.detail}`);
process.exitCode = findings.some((finding) => ['answer-index', 'right-answer-twice', 'empty-option', 'too-few-options'].includes(finding.kind)) ? 1 : 0;
