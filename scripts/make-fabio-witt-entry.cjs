// grammarbay.com/ is the GrammarBay home page (build-home.cjs), so the ecosystem start page lives at /fabio-witt/.
// This copies scripts/ecosystem-home.html there (home links point to /fabio-witt/). Run after editing scripts/ecosystem-home.html;
// tests/reliability.test.cjs fails when the copy is out of date.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function entryPage() {
  return fs.readFileSync(path.join(root, 'scripts/ecosystem-home.html'), 'utf8').replace(/href="\/"/g, 'href="/fabio-witt/"');
}
if (require.main === module) {
  fs.mkdirSync(path.join(root, 'fabio-witt'), { recursive: true });
  fs.writeFileSync(path.join(root, 'fabio-witt/index.html'), entryPage());
  console.log('fabio-witt/index.html written');
}
module.exports = { entryPage };
