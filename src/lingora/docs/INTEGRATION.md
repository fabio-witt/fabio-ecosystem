# Integrating branch `claude/blissful-tesla-yfdx3c`

**Status 2026-11-30: live.** The merged app is on grammarbay.com, all migrations
below are applied on Supabase (checked: 1744 lesson registrations, identical
to the migration files), and the branch is merged into `main`.

The merge brought together three versions of the app:

1. **The live source** (`~/Lingora` on the Mac, branch `phase-0-foundation`, pushed as
   `fabio-witt/lingora-local`): Captain Fabio and his pirate shop, Pirate Bay,
   Dutch and Norwegian, daily lessons, the one-lesson streak, My vocabulary,
   question of the day, chat translation. This is what grammarbay.com runs.
2. **`main`'s source** (`src/lingora` on GitHub): exchange table, Zurich
   adventure, Swiss missions, daily circuit and other screens that were never live.
3. **This branch's work**: Professional mode, quiet mode, typing opt-in, no
   learning paywall, 100 lessons per main course, listening, stories, business,
   endangered languages, words of the day, share picture, the learner's own pirate.

How it was merged: three-way merge with the common ancestor (Lingora commit
`313150f`, 18 Nov). On every conflict the **live version won**, and the other
work was put on top. Concretely:

- Captain Fabio's wardrobe, slots and item ids stay unchanged (people own them).
  The learner's own pirate is Captain Fabio's drawing (`components/medved.tsx`)
  with their own skin, hair, beard and earring and name (shop → "Name and look").
  `components/pirate.tsx` and `pirate-art.tsx` only re-export from `medved.tsx`.
- Hearts are gone as in the live version ("simpler game").
- The live community tab (Pirate Bay / Find Partner / Community) replaces
  `main`'s partner browser; `main`'s exchange table stays reachable from chats
  and the community shortcuts.
- This branch's small Dutch starter course was dropped; its "Netherlands and
  Flanders" lesson (`nl-var1`) is now the dialect unit of the live Dutch course.
- Not live, kept in the code: `main`'s island crossing (`app/island-crossing.tsx`,
  `island-art.tsx`, `island-route.ts`) is no longer linked from the learning path,
  because the live island scenes replace it.

`npm run integration-check` says OK against the live app: nothing that is live
is missing.

## Steps to go live

1. **Apply the migrations** to Supabase, in order. The five from the live
   source (`20261125120000` … `20261126120000`) are already applied. Still to
   apply, all additive:
   - `20261129100000_profile_pirate.sql`: adds `profiles.pirate jsonb` (the public look).
   - `20261129120000_varieties_and_new_courses.sql`: registers the new courses and dialect lessons.
   - `20261129140000_hundred_lessons.sql`: registers the lessons for 100 per main course.
   - `20261130100000_portuguese_lessons.sql`: registers 20 Portuguese grammar and 5 vocabulary lessons.
   - `20261130110000_croatian_indonesian_lessons.sql`: registers 15 Croatian and 15 Indonesian grammar lessons and 5 Croatian vocabulary lessons.
   - `20261130120000_zurich_german_lessons.sql`: registers 15 Zurich German lessons.
   - `20261130130000_more_portuguese_croatian.sql`: 15 more Portuguese lessons, the Portuguese C1 exam, 4 Croatian vocabulary lessons.
   - `20261130140000_more_indonesian.sql`: 15 more Indonesian lessons.
   - `20261130150000_more_zurich_german.sql`: 10 more Zurich German lessons.
   - `20261130160000_more_croatian_zurich.sql`: 15 more Croatian lessons, the Croatian B2 exam, 6 Zurich German lessons.
   - `20261130170000_portuguese_hundred.sql`: 19 more Portuguese lessons and the C2 exam (100 lessons).
   - `20261130180000_indonesian_hundred.sql`: 27 more Indonesian lessons and the B2 exam (100 lessons).
   - `20261130190000_croatian_hundred.sql`: 34 more Croatian lessons (100 lessons).
   - `20261130200000_turkish_swedish_unit2.sql` and `20261130210000_greek_catalan_unit2.sql`: second units (8 lessons each) for Turkish, Swedish, Greek and Catalan.
   - `20261130220000_japanese_unit2.sql`: second unit (8 lessons) for Japanese.
   - `20261130230000_chinese_unit2.sql`: second unit (8 lessons) for Chinese.
   - `20261201100000_listening_lessons.sql`: 18 listening lessons (dialogues) for de, en, es, fr, it, pt.
   - `20261201110000_business_lessons.sql`: 12 “Language for work” lessons (English and German).
   - `20261201120000_more_listening.sql`, `20261201130000_stories.sql`, `20261201140000_more_business.sql`: listening for ru/pl/sh/id/gsw, 18 stories, business lessons for fr/es/it.
   - `20261201150000_turkish_swedish_unit3.sql`: third units (A2) for Turkish and Swedish.
   - `20261201160000_latin_arabic_unit2.sql`: second units for Latin and Arabic.
   - `20261201170000_endangered_languages.sql`: 24 new starter courses for small and endangered languages (languages table, 5 lessons each, A1 exams).
   - `20261201180000_dutch_norwegian_vocabulary.sql`: 10 vocabulary lessons for Dutch and Norwegian.

   `npm run check:content` must pass first: every lesson id has to be
   registered in `private.learn_entries`.
2. **Build the live app and check it:**
   ```sh
   node ../grammarfirst/build-lingora.cjs        # writes grammarfirst/lingora
   npm run integration-check                      # must say OK
   SMOKE_ROUTE=grammarfirst/lingora npm run smoke
   ```
   Restore the app icons if the build touched them (`git checkout` the icon
   files), delete `grammarfirst/lingora-next` and its two rewrites in
   `vercel.json`, and merge into `main`.

## Checks

- `npm run integration-check [dir]`: compares a built app (default: the live
  one) with this source. Exit code 1 = the source lacks something the build
  has.
- `npm run smoke`: opens the built app in Chromium with a fake backend, visits
  home, learn, shop, profile and several lessons, and plays one lesson to the
  end. `SMOKE_ROUTE` picks the
  build (default `grammarfirst/lingora-next`).

## GrammarBay Professional mode (added 2026-11-30)

One app, two styles that each learner chooses (Settings → App style, a card
on the home screen, or a link with `?mode=work` / `?mode=play`):

- **Playful** (default): pirate, gems, hearts, chests, islands, quests,
  leagues, confetti.
- **Professional**: the same lessons and progress in a calm dark design
  (black, graphite, one blue accent, flat pill buttons), without game
  elements.

Code: `src/constants/brand.ts` (mode store, `brand.gamified`),
`components/mode-switch.tsx`, professional palette in `constants/theme.ts`,
root layout rebuilds screens on a mode change (`app/_layout.tsx`).
Conflict hotspots (small `brand.gamified ? … : null` wrappers):
`app/(tabs)/index.tsx`, `app/(tabs)/learn.tsx`, `app/lesson/[id].tsx`,
`app/settings.tsx`, `features/learn/course-path.tsx`,
`features/learn/lesson-intro.tsx`, `components/pirate.tsx`,
`components/brand-icon.tsx`, `components/brand-logo.tsx`,
`components/ui/button.tsx`. When merging, keep the live code and re-apply
the wrappers. The ecosystem page (`index.html`) links to
`/grammarfirst/lingora/?mode=work`.

## No learning paywall (added 2026-11-30)

`features/plus/config.ts`: `paywallActive = false` – no daily lesson limit,
every level free. Hearts no longer exist (as in the live version). Plus
sells extras only (AI conversations, double gems, outfits).

## Quiet mode (added 2026-12-01)

`src/lib/quiet-mode.ts`: a device setting for the train or the office.
`canSpeak` and `canPractiseSpeaking` return false while it is on, so nothing
plays on its own, listening questions show their text and microphone
buttons disappear. Toggle in Settings, or with “Can’t listen right now” in
any listening question. Small hooks in `lib/speech.ts`,
`features/vocabulary/speaking-practice.tsx`, `features/learn/exercise.tsx`
and `app/settings.tsx`.

## No keyboard by default (added 2026-12-01)

Typing is opt-in: lessons only ask to type in hard mode (the existing
“⌨️ Hard mode” switch, also in Settings as “Typing exercises”), and the
vocabulary trainer only plans typing rounds with `type: true`
(`game.state.hardMode`). Touches `features/learn/exercise.tsx`,
`features/vocabulary/trainer-rounds.ts`, `vocabulary-trainer.tsx`,
`app/settings.tsx`.

## Words of the day (added 2026-12-01)

`features/vocabulary/words-of-the-day.tsx`: three words a day from the active course on the home screen (one line in `app/(tabs)/index.tsx`).

## Result picture for sharing (added 2026-12-01)

`src/lib/share-card.ts` draws a square result image (canvas, web). `shareResult` in `app/lesson/[id].tsx` shares it where the browser can share files, otherwise text as before.

## Endangered languages (added 2026-12-01)

24 starter courses in `content/endangered-europe.ts` and `content/endangered-world.ts`, registered in `catalog.ts` (one line), with maps in `language-areas.ts`. Walser German is a dialect course under Zurich German (`parent: 'gsw'`). Content focuses on safe basics, history and today’s situation; native speakers should review before going live.
