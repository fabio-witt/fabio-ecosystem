// grammarbay.com/ opens the app, so the ecosystem start page also lives at /fabio-witt/.
// This copies index.html there (home links point to /fabio-witt/). Run after editing index.html;
// tests/reliability.test.cjs fails when the copy is out of date.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function entryPage() {
  return fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/href="\/"/g, 'href="/fabio-witt/"');
}
if (require.main === module) {
  fs.mkdirSync(path.join(root, 'fabio-witt'), { recursive: true });
  fs.writeFileSync(path.join(root, 'fabio-witt/index.html'), entryPage());
  console.log('fabio-witt/index.html written');
}
module.exports = { entryPage };
