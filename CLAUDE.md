# fabio-ecosystem – Arbeitsnotizen für Claude

Antworte auf Deutsch. Repo ist **öffentlich**.

## Projekte
- **GrammarBay** (Sprachlern-App, live auf grammarbay.com): `src/lingora` (Expo Router + React Native Web, Routen in `src/lingora/src/app/`).
  - Kursdaten: `src/grammarfirst/lingora-courses.json`; Web-Build landet in `grammarfirst/lingora/`. Im Web lädt die App Kurse einzeln (`catalog.web.ts`, `ScreenGate`, siehe Roadmap „Kurse werden einzeln geladen“).
  - Öffentliche SEO-Grammatikseiten `/grammar/**`: generiert von `src/lingora/scripts/seo/build-grammar-pages.cjs` (Entscheidungsbäume in `decision-trees.cjs`). Nach Änderungen: `python3 scripts/build-grammarbay-sitemap.py` (CI prüft mit `--check`).
  - SEO-Artikel `/articles/**` (nicht `/blog` – das ist der SAP-Blog): Inhalte in `src/lingora/scripts/seo/articles-*.cjs`, Build `build-articles.cjs` (prüft Grammatik-Links). Danach Sitemap-Skript.
  - Russische Grammatikseiten `/grammar/ru/german/**` aus der Kursübersetzung (`grammar-ru.cjs`, aufgerufen von `build-grammar-pages.cjs`); Verbseiten DE/RU `/verbs/{de,ru}/german/**` (`verbs-i18n.cjs` in `build-verb-pages.cjs`).
  - Kostenlose Trainer `/practice/**` + `/about`: `build-tools.cjs` (Daten `tools-data.cjs`, Engine `practice/trainer.js`). Ordner `tools/` im Root ist belegt (Skripte) – nicht als Ausgabe nutzen. SEO-Strategie: `src/lingora/docs/seo-strategie.md`, Linear-Projekt „SEO & Wachstum“.
  - `grammarbay.com/` leitet per 302 direkt in die App (`vercel.json`, Nutzerwunsch – nicht ändern). Übersichtsseite `index.html` aus `build-home.cjs` (Fabio-Witt-Start: Quelle `scripts/ecosystem-home.html` → `node scripts/make-fabio-witt-entry.cjs`). Leitfäden für Geflüchtete `/learn-german/**`: `build-learn-german.cjs` (Texte `learn-german-data.cjs`, RTL für AR/Dari/Paschtu). Build-Reihenfolge und lastmod-Logik: `seo-strategie.md` §10.
  - Roadmap & Gap-Analyse: `src/lingora/docs/roadmap-gap-analyse.md`.
- **Lernpfad Supply Chain Designer** `/fabio/lernpfad/**` (noindex): Inhalte `scripts/lernpfad/kurs-data.cjs`, Build `node scripts/lernpfad/build-lernpfad.cjs`. Passwortgeschützter Überblick `/fabio/mettler-toledo` via `UEBERBLICK_PASSWORD=… node scripts/lernpfad/build-ueberblick.cjs <fragment.html>`; Klartext nie ins Repo. Keine Gedankenstriche in Texten für Fabio.
  - Öffentlicher **SAP EWM Kurs** `/sap-ewm-kurs/` (indexiert, in Navbar unter „SAP-Beratung“) entsteht aus dem Modul `ewm` derselben Daten: `node scripts/lernpfad/build-ewm-kurs.cjs`, danach Sitemap-Skript. In `kurs-data.cjs`: `<mt>…</mt>` nur privat, `<pub>…</pub>` nur öffentlich; der Build bricht bei Firmennamen im öffentlichen Kurs ab. Baukasten: `lernpfad-lib.cjs` (Quiz `mc`, Abschlusstest `exam`, Karteikarten im Glossar). Persönliche Ebene (Startlektion mit Lernplan, Brückenlektion `privateOnly`, Hinweise „Für dich“) in `kurs-persoenlich.cjs`. PDFs (`downloads/sap-ewm-kurs.pdf`, `fabio/lernpfad/lernpfad-supply-chain-designer.pdf`): danach `node scripts/lernpfad/build-kurs-pdf.cjs` (Playwright).
- **Weinregionen** `/fabio/weinregionen/` (öffentlich, in Navbar unter „Über mich“): Inhalte `scripts/weinregionen/regionen.txt`, Build `node scripts/weinregionen/build-weinregionen.cjs` (Karte bündeln: Anleitung im Dateikopf). Flächen `build-flaechen.py`, Grundkarte `build-detailkarte.cjs` (Rohdaten und Lizenzen in den Dateiköpfen).
- Restliche Ordner (fabio, fabio-witt, dachwerk, sprachschule, verbs …) = statische Seiten des Fabio-Witt-Ökosystems.

## Infrastruktur
- Vercel: Projekt `prj_PugS1XT57v0DzcG8mCCxRSIh2149`, Team `team_2XBXRykK0oe8IEs4YfygKC0r`. Push auf `main` = Produktions-Deploy.
- Supabase: Projekt `lwulcoheyhqtgrsxtnpk`. Migrationen in `src/lingora/supabase/migrations/`; nur additive Änderungen ohne Rückfrage, immer mit RLS.

## Ausliefern
`src/lingora/scripts/ship.sh "Commit-Nachricht"` – tsc, lint, Tests, Build, Integration- und Smoke-Tests, Commit, Push auf den Arbeitsbranch **und** main. Läuft ~10 Min → im Hintergrund starten, währenddessen keine Dateien ändern. Andere Pfade (`grammar/`, Sitemaps, Doku außerhalb `src/lingora`) vorher `git add`en. Commit-Trailer über `SHIP_TRAILER` setzen.

## Tests & Regeln im Code
- Tests: `src/lingora/scripts/tests/*.cjs` (Node, transpiliert TS über `load.cjs`) → getestete Module dürfen weder react-native noch supabase importieren (reine Logik in eigene Dateien auslagern).
- Lint verbietet `Date.now()` im Render → `useState(() => Date.now())` oder `useNow`.
- Neue UI-Texte immer auch in `src/lingora/src/i18n/de.ts`.

## Produktentscheidungen (nicht ändern ohne Rückfrage)
- Onboarding: Muttersprache → Lernsprache → Level-Buttons (großer „Ich kann noch gar nichts“-Button + A1–C2) → Pfad mit Hinweis auf die erste Insel. Nicht direkt in eine Übung, keine „Warum lernst du“-Frage.
- Funktionierende Features nicht entfernen; keine kostenpflichtigen Dienste oder irreversiblen Änderungen ohne Zustimmung; Änderungen dokumentieren.
- Nutzer mag große Bündel und direktes Live-Deployen.

## Datenschutz
- Niemals Klartext-Privatdaten committen (GEDCOM, `plain.json`, `erkenntnisse.json`, Karriere-Tracker-Daten, private PDFs) – Repo ist öffentlich.
- Keine Secrets im Repo oder Chat; keine E-Mail-Adresse des Nutzers in Code/Commits.

## Token sparen
- Lange Ausgaben in Logdateien umleiten, nur `tail` lesen; keine großen `git status`/Dateilisten in den Chat.
- Pro Thema eine neue Sitzung.
