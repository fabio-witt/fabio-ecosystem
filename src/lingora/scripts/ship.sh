#!/bin/bash
# GrammarBay release: checks, web build, commit, push to the working branch and to main (main deploys to grammarbay.com).
# usage: src/lingora/scripts/ship.sh "commit message"   (run in the background, takes ~10 min; don't edit files meanwhile)
# Paths outside src/lingora, grammarfirst/lingora and the courses JSON (e.g. grammar/, sitemaps) must be `git add`ed first.
set -e -o pipefail
REPO=$(cd "$(dirname "$0")/../../.." && pwd)
BRANCH=$(git -C "$REPO" rev-parse --abbrev-ref HEAD)
cd "$REPO/src/lingora"
npx tsc --noEmit -p .
L=$(npm run lint 2>&1 | grep -E "warning|error" || true); [ -z "$L" ] || { echo "$L"; exit 1; }
npm test 2>&1 | grep -E "^# fail 0" >/dev/null || { npm test 2>&1 | grep -E "not ok|error" | head; exit 1; }
# Public Supabase URL + anon key (not secret) come from the live config.
U=$(grep -o 'url = "[^"]*"' ../grammarfirst/lingora-config.js | head -1 | cut -d'"' -f2)
K=$(grep -o 'key = "[^"]*"' ../grammarfirst/lingora-config.js | head -1 | cut -d'"' -f2)
EXPO_PUBLIC_SUPABASE_URL=$U EXPO_PUBLIC_SUPABASE_ANON_KEY=$K timeout 600 node ../grammarfirst/build-lingora.cjs >/tmp/build.log 2>&1 || { tail -20 /tmp/build.log; exit 1; }
npm run integration-check 2>&1 | tail -1
npm run smoke 2>&1 | tail -2
SMOKE_MODE=work npm run smoke 2>&1 | tail -2
cd "$REPO"
git add -A src/lingora grammarfirst/lingora src/grammarfirst/lingora-courses.json
git commit -qm "$1${SHIP_TRAILER:+

$SHIP_TRAILER}"
git push -q origin "HEAD:$BRANCH"
git fetch -q origin main
git merge-base --is-ancestor origin/main HEAD
git push -q origin HEAD:main
git log --oneline -1
