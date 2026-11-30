# Integrating branch `claude/blissful-tesla-yfdx3c`

This branch was built from the repository state on GitHub. The live app on
grammarbay.com was deployed from a **newer local source that is not on GitHub
yet**. So the branch must not be merged or deployed as it is: it would remove
lessons and features that are live today.

Safe by design:

- `grammarfirst/lingora` (the live app) is exactly as on `main`.
- This branch's app is built to `grammarfirst/lingora-next` and can be
  previewed at `https://grammarbay.com/grammarfirst/lingora-next/` once the
  branch is deployed as a Vercel preview.
- None of this branch's database migrations have been applied to the live
  Supabase project.

## What the live app has that this branch lacks

`npm run integration-check` (in `src/lingora`) lists it. On 2026-11-30:

- **Lessons (48):** Dutch course `nl1`–`nl12`, `nl-start*`, `nl-r1`–`nl-r4`;
  Norwegian course `no*`; daily lessons `pt/sh/id/ga-daily-1..3`.
- **UI texts (~160):** My vocabulary, Question of the day, invites, the
  one-lesson streak rule, the captain/corsair adventure, Captain Fabio's
  pirate wardrobe and more.
- **Live-only migrations** (applied on Supabase, missing in
  `supabase/migrations`): `20261125174243_daily_lessons`,
  `20261125180005_one_lesson_streak`, `20261125180227_zurich_german_name`,
  `20261125225341_grammarbay_name`, `20261126003149_dutch_norwegian_courses`.

## Steps

1. **Push the local source first.** On the computer with the newer source,
   commit everything (including the five migration files above) to `main` and
   push.
2. **Bring this branch up to date:**
   ```sh
   git fetch origin
   git checkout claude/blissful-tesla-yfdx3c
   git merge origin/main
   ```
   For the built folders `grammarfirst/lingora` and `grammarfirst/lingora-next`,
   don't resolve conflicts by hand: take `main`'s version of
   `grammarfirst/lingora` and delete `grammarfirst/lingora-next`. They are
   rebuilt in step 5.
3. **Resolve the source conflicts** (see the hotspots below), then:
   ```sh
   cd src/lingora
   npm test                 # unit tests, content and i18n checks
   npm run lint
   ```
4. **Apply this branch's migrations** to Supabase, in order. They only add
   things:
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

   `npm run check:content` must pass first: every lesson id has to be
   registered in `private.learn_entries`.
5. **Build and check:**
   ```sh
   LINGORA_ROUTE=/grammarfirst/lingora-next node ../grammarfirst/build-lingora.cjs   # preview
   npm run integration-check -- ../../grammarfirst/lingora-next                      # must say OK
   npm run smoke                                                                     # browser test of the preview
   ```
   When the preview looks right, build the live app:
   ```sh
   node ../grammarfirst/build-lingora.cjs        # writes grammarfirst/lingora
   SMOKE_ROUTE=grammarfirst/lingora npm run smoke
   ```
   Then restore the app icons if the build touched them (`git checkout` the
   icon files), delete `grammarfirst/lingora-next` and its two rewrites in
   `vercel.json`, and merge.

## Conflict hotspots

| File | What happens |
| --- | --- |
| `src/features/game/wardrobe.ts`, `src/app/shop.tsx` | **Both versions have a pirate.** Live: Captain Fabio with slots hat, glasses, coat, scarf, weapon, gun, pet (48 items, e.g. `hat-tricorn`, `weapon-cutlass`, `pet-parrot`). This branch: slots hat, glasses, scarf, shirt, coat, item, bg. **Keep the live wardrobe, its slots and item ids** (people already own them), and port this branch's additions on top: the per-user look and pirate name, `profiles.pirate` so others see your pirate (`public-pirate.tsx`, `Avatar userId`), and the try-on in the shop. `cleanOutfit` must then accept the live slot names. |
| `src/components/pirate.tsx`, `pirate-art.tsx` | This branch's SVG pirate. Either keep the live drawing and drop these, or draw the live items with this art. Map `shirt`/`item`/`bg` to nothing or to new live slots. |
| `src/features/learn/catalog.ts` | Live adds the Dutch and Norwegian courses; this branch adds categories (`category`, `parent`, `flagId`, `starter`), many new courses and a starter `nl` course. **Keep the live Dutch course** and add this branch's Dutch lessons (`nl-intro1..3`, `nl-var1`, `nl-intro-r1`, ids chosen not to clash) as extra units, or drop them. Give Norwegian a `category`. |
| `src/i18n/de.ts` | Both add many keys. Keep both sides; `npm run check:i18n` shows anything missing. |
| `src/features/learn/exercise.tsx`, `src/app/lesson/[id].tsx` | This branch: typed answers, error hints, "right or wrong", language map at the start. Live: daily lessons and new intro. Keep both. |
| `src/features/learn/store.ts` | Live: one-lesson streak. This branch: interleaved review. Keep both. |
| `src/features/vocabulary/*` | This branch rewrote the trainer and flashcards; live added "My vocabulary". Keep both. |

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
every level free. Out of hearts no longer blocks a lesson (“Practise anyway”
in `app/lesson/[id].tsx`). Plus now sells extras only (hearts, AI
conversations, double gems, outfits).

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
