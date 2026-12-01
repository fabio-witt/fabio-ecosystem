// Vercel build, step 2: copies the public website into ./site, the folder
// Vercel serves. Source code, tests, notes and secrets stay out – the same
// rules .vercelignore used before the app was built on Vercel.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const out = path.join(root, 'site');
const skipDirs = new Set(['.git', '.github', '.agents', '.codex', '.claude', 'src', 'scripts', 'tests', 'tools', 'docs', 'tmp', 'output', 'node_modules', 'site']);
const skipPaths = new Set(['sprachlernapp/supabase']);

function skipFile(name) {
  if (name === 'robots.txt') return false;
  if (name.startsWith('.')) return true; // .env, .gitignore, .DS_Store, .vercelignore …
  return name === 'vercel.json' || /\.(md|txt|sql|log)$/i.test(name);
}

function copy(dir, rel = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    const from = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name) || skipPaths.has(relPath)) continue;
      copy(from, relPath);
    } else if (!skipFile(entry.name)) {
      const to = path.join(out, relPath);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
  }
}

fs.rmSync(out, { recursive: true, force: true });
copy(root);
if (!fs.existsSync(path.join(out, 'grammarfirst/lingora/index.html'))) {
  throw new Error('The GrammarBay web app is missing – did the build step run?');
}
console.log('site/ assembled');
