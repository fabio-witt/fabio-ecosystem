#!/bin/sh
# Vercel build: builds the GrammarBay web app from source, then assembles the
# public site in ./site (see assemble-site.cjs). The Supabase URL and the public
# (anon) key come from lingora-config.js; nothing secret is needed.
set -eu
cd src/lingora
EXPO_PUBLIC_SUPABASE_URL=$(grep -o 'url = "[^"]*"' ../grammarfirst/lingora-config.js | head -1 | cut -d'"' -f2)
EXPO_PUBLIC_SUPABASE_ANON_KEY=$(grep -o 'key = "[^"]*"' ../grammarfirst/lingora-config.js | head -1 | cut -d'"' -f2)
export EXPO_PUBLIC_SUPABASE_URL EXPO_PUBLIC_SUPABASE_ANON_KEY
node ../grammarfirst/build-lingora.cjs
cd ../..
node src/grammarfirst/assemble-site.cjs
