/**
 * Integration check: does the current source still contain everything the
 * live web app has? Compares the lesson ids and the German UI texts compiled
 * into the live bundle (grammarfirst/lingora, as deployed from main) with the
 * course catalog and src/i18n/de.ts of this checkout.
 *
 *   node scripts/integration-check.cjs            # live bundle from ../../grammarfirst/lingora
 *   node scripts/integration-check.cjs <dir>      # any built web export
 *
 * Exit code 1 when lessons or texts of the live app are missing in the source,
 * i.e. when building and deploying this checkout would remove them.
 */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const bundleDir = path.resolve(process.argv[2] || path.join(root, '../../grammarfirst/lingora'), '_expo/static/js/web');

require.extensions['.ts'] = (module, file) => {
  const source = fs.readFileSync(file, 'utf8').replace(/(['"])@\/([^'"]+)\1/g,
    (_match, _quote, suffix) => JSON.stringify(path.join(root, 'src', suffix)));
  module._compile(ts.transpileModule(source, { fileName: file, compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText, file);
};

const decode = (text) => {
  try { return JSON.parse('"' + text.replace(/\\x([0-9a-fA-F]{2})/g, '\\u00$1') + '"'); } catch { return text; }
};

// Chunks kept from earlier builds (old-chunks.json) are not part of the current app.
let keptSince = {};
try { keptSince = JSON.parse(fs.readFileSync(path.resolve(bundleDir, '../../../../old-chunks.json'), 'utf8')); } catch { keptSince = {}; }
const newest = Math.max(0, ...Object.values(keptSince));
const bundle = fs.readdirSync(bundleDir).filter((name) => name.endsWith('.js') && (keptSince[name] === undefined || keptSince[name] === newest))
  .map((name) => fs.readFileSync(path.join(bundleDir, name), 'utf8')).join('\n');

// Lessons in the live bundle: lesson('id', …) and reading('id', …) calls, plus ids in the JSON catalog.
const liveIds = new Set([
  ...[...bundle.matchAll(/\.(?:lesson|reading)\)\('([A-Za-z0-9-]+)'/g)].map((m) => m[1]),
  ...[...bundle.matchAll(/\bid:"([a-z]{2,3}[0-9]+|[a-z]{2,3}-[a-z0-9-]+)"/g)].map((m) => m[1]),
]);
const { courses, entriesForUnit } = require(path.join(root, 'src/features/learn/catalog.ts'));
const sourceIds = new Set(courses.flatMap((course) => course.units.flatMap(entriesForUnit).map((entry) => entry.id)));
const lessonIds = [...liveIds].filter((id) => /\d|-(r|start|daily|var|exam)/.test(id));
const missingLessons = lessonIds.filter((id) => !sourceIds.has(id) && !/-exam-/.test(id)).sort();

// UI texts: German dictionary entries compiled into the bundle.
const de = fs.readFileSync(path.join(root, 'src/i18n/de.ts'), 'utf8');
const sourceKeys = new Set([...de.matchAll(/^\s*"((?:[^"\\]|\\.)*)":/gm)].map((m) => decode(m[1])));
const liveKeys = new Set();
const dictionary = bundle.slice(Math.max(0, bundle.indexOf('"Daily goal"') - 400000), bundle.indexOf('"Daily goal"') + 400000);
for (const m of dictionary.matchAll(/(?:[{,])(?:"((?:[^"\\]|\\.){2,300})"|([A-Za-z]{2,40})):"((?:[^"\\]|\\.)*)"/g)) {
  liveKeys.add(m[1] ? decode(m[1]) : m[2]);
}
// Ignore texts this branch deliberately replaced (bear → pirate).
const replaced = /🐻|Fabio the bear|Fabio’s wardrobe|Fabio's wardrobe|outfits for Fabio|Exclusive Fabio outfits/;
const missingTexts = [...liveKeys].filter((key) => !sourceKeys.has(key) && /[a-z] [a-z]/i.test(key) && key.length > 12 && !replaced.test(key)).sort();

console.log(`Live bundle: ${bundleDir}`);
console.log(`Lessons in the live app: ${lessonIds.length} · missing in source: ${missingLessons.length}`);
if (missingLessons.length) console.log('  ' + missingLessons.join(' '));
console.log(`UI texts in the live app: ${liveKeys.size} · missing in source: ${missingTexts.length}`);
for (const text of missingTexts.slice(0, 40)) console.log('  ' + text);
if (missingTexts.length > 40) console.log(`  … and ${missingTexts.length - 40} more`);
if (missingLessons.length || missingTexts.length) {
  console.log('\nDo not deploy this checkout yet: the live app has content the source does not.');
  process.exit(1);
}
console.log('\nOK: everything in the live app is also in the source.');
