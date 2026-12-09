# GrammarBay – SEO-, GEO- und Wachstumsstrategie

Stand: 2026-12-08. Lebendes Dokument; Umsetzungsstand je Maßnahme in der Roadmap unten und im Linear-Projekt „SEO & Wachstum“ (Team Grammarbay).

## 1. Ist-Zustand (Audit)

**Architektur.** Zwei Welten auf einer Domain:
- **App** `/grammarfirst/lingora/**`: Expo/React-Native-Web-SPA; jede Unterroute liefert dieselbe `index.html` (Rewrite in `vercel.json`) mit Canonical auf die App-Startseite. Nicht für Suchmaschinen gedacht.
- **Öffentliche, statisch generierte Seiten**: `/grammar/**` (2.140 Regeln, 61 Sprachen), `/verbs/**` (4.825 Konjugationsseiten, 24 Sprachen), `/articles/**` (65 Ratgeber in EN/DE/RU/ES), `/practice/**` (Trainer), `/lingora/*` (deutsche Landingpages), `/about`. Alles als fertiges HTML ausgeliefert → kein Rendering-Problem für Crawler oder KI-Bots.

**Befunde und Status**

| Befund | Bewertung | Status |
|---|---|---|
| App-Unterrouten (Profil, Statistik, Einstellungen, Admin …) antworten mit 200 und sind indexierbar | Risiko: dünne Duplikate, private Bereiche in Ergebnissen | ✅ behoben: `X-Robots-Tag: noindex, follow` für alle App-Unterrouten (Startseite bleibt indexierbar) |
| robots.txt: nur `Allow: /` | funktional, aber keine bewusste Crawler-Entscheidung | ✅ Such- und KI-Crawler (Googlebot, Bingbot, OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot, Google-Extended …) explizit erlaubt |
| Sitemap: `grammarbay.com/sitemap.xml` → eigene GrammarBay-Sitemap, wird automatisch gebaut und in CI geprüft | gut | ✅ um Artikel, Tools, About erweitert (≈7.090 URLs) |
| Unbekannte öffentliche URLs → echter 404-Status | gut | ✅ |
| Title, Description, Canonical, OG-Tags auf allen generierten Seiten | gut | ✅ |
| JSON-LD: Grammatikseiten (vorher), Artikel (Article, FAQPage, BreadcrumbList), Tools (WebApplication, FAQPage), About (Organization, WebSite, SoftwareApplication) | gut | ✅ |
| hreflang nur bei Artikeln mit Übersetzungen | Grammatikseiten sind einsprachig (EN) → korrekt ohne hreflang | ✅ |
| Keine Trust-/About-Seite, keine redaktionellen Standards | Schwach für E-E-A-T und KI-Zitierfähigkeit | ✅ `/about` mit Inhalt, Prüfprozess, Quellen, Kontakt |
| Social-Preview-Bild = App-Icon (512 px, quadratisch) | ausreichend, nicht optimal | ✅ 1200×630-Vorschaubilder je Bereich (`assets/og/`, `make-og-images.cjs`) |
| `grammarbay.com/` leitete per 302 in die App (nur JavaScript) | stärkste URL ohne Inhalt | ↩️ 2026-12-09 auf Wunsch des Nutzers zurück: `grammarbay.com/` leitet wieder per 302 direkt in die App (schnellster Einstieg). `build-home.cjs` → `index.html` bleibt gebaut, ist auf grammarbay.com aber nicht mehr sichtbar. Fabio-Witt-Start liegt unter `/fabio-witt/` (Quelle `scripts/ecosystem-home.html`) |
| `/sitemap.xml` lieferte live die gemeinsame Sitemap (Vercel: Datei schlägt Rewrite) | Fabio-Witt-URLs in der GrammarBay-Sitemap | ✅ Redirect auf `/grammarbay-sitemap.xml`, robots.txt verweist direkt darauf |
| `/llms.txt` antwortete 404 (`*.txt` in `.vercelignore`) | KI-Crawler fanden die Datei nicht | ✅ Ausnahme in `.vercelignore`, Inhalt um Struktur und neue Bereiche erweitert |
| `lastmod` = Build-Datum für alle URLs | Google ignoriert unzuverlässige Daten | ✅ Inhalts-Hash je Seite (`grammarbay-lastmod.json`); Datum ändert sich nur bei echter Änderung und steht sichtbar („Updated“) und als `dateModified` auf der Seite |
| Core Web Vitals | Statische Seiten: 1 CSS + 1 kleines JS, keine Webfonts, keine Bilder über dem Falz → sehr leicht. App-Startseite (SPA-Bundle) ist der einzige schwere Einstieg | ⏳ Messung in Search Console / Vercel Speed Insights |
| Analytics auf öffentlichen Seiten | PostHog nur in der App; öffentliche Seiten melden nur, falls `window.posthog` existiert (Trainer) | ⏳ Entscheidung zu Consent nötig (siehe §8) |

**Interne Verlinkung.** Kopf- und Fußnavigation aller öffentlichen Seiten verlinken Grammar, Verbs, Articles, Practice, About; Artikel verlinken auf 4–7 Grammatikseiten und Übersetzungen; Tools auf Artikel und Grammatik. Lücke: Grammatikseiten verlinken noch nicht zurück auf passende Artikel/Tools (⏳ „Related guides“-Block).

## 2. Wettbewerber – übertragbare Prinzipien (ohne Inhalte/Design zu kopieren)

| Wettbewerber | Was funktioniert | Was GrammarBay daraus macht |
|---|---|---|
| Lingolia | Je ein Thema pro URL, Regel + Tabelle + viele Übungen, nach Niveau sortiert | Grammatikseiten haben bereits Regel, Muster, Beispiele, Quick-Check; ausbauen um mehr Übungen und typische Fehler |
| Duolingo | Marke, Gamification, Streak; SEO vor allem über Marke und eigene Blog-/Forum-Inhalte | Streak/XP schon auf öffentlichen Trainern spürbar machen |
| Babbel (Magazine) | Ratgeber-Artikel in vielen Sprachen, lokalisiert statt übersetzt | `/articles/` in EN/DE/RU/ES, sprachspezifische Themen (z. B. Fehler von Russischsprachigen) |
| SpanishDict | Konjugator + Wörterbuch = riesige Long-Tail-Abdeckung, Tool-Seiten mit Erklärung | `/verbs/` (24 Sprachen) ist das Gegenstück; Erklärungen und Übungen je Verbseite ausbauen |
| Busuu | Einstufungstest als Einstieg in die Registrierung | Einstufungstest gebaut (EN/RU/ES), führt in den Kurs |
| Reverso / WordReference | Nutzerfragen + Beispiele in Kontext | Langfristig: Fragen aus Community/Forum als öffentliche Q&A-Seiten (nur kuratiert) |
| Kwiziq | Diagnose „wo bin ich schwach?“ → personalisierte Übungen | „Grammar weakness test“ als nächstes Tool |

## 3. Keyword-Cluster (ohne Suchvolumina)

Keine Suchvolumen-Daten verfügbar – alle Prioritäten sind **Schätzungen** nach Suchintention, Wettbewerb und Passung. Sobald Search Console Daten liefert, werden die Prioritäten mit echten Impressionen nachgeschärft.

| Cluster | Beispiel-Suchanfragen (EN / DE / RU / ES) | Ziel-Seiten | Prio (Schätzung) |
|---|---|---|---|
| German articles | der die das rules, der die das trainer · der die das Regeln · род в немецком · der die das género | Artikel der-die-das (4 Sprachen), `/practice/der-die-das-trainer` | hoch |
| German cases | german accusative exercises, akkusativ oder dativ · падежи в немецком · casos del alemán | Artikel Fälle (EN/RU/ES), Präpositionen, `/practice/akkusativ-dativ-trainer` | hoch |
| Level tests | german level test, what is my german level · тест на уровень немецкого · test de nivel de alemán | Einstufungstest (EN/RU/ES) | hoch |
| Swiss German | swiss german phrases, learn swiss german · Schweizerdeutsch lernen · швейцарский немецкий | Artikel + Zürichdeutsch-Kurs (Alleinstellungsmerkmal) | hoch |
| Spanish core | ser vs estar quiz, spanish subjunctive · ser oder estar · subjuntivo | Artikel, `/practice/ser-estar-quiz` | mittel |
| English for learners | present perfect vs simple past, english conditionals · if-Sätze Englisch · condicionales inglés | Artikel EN/DE/ES | mittel |
| Romance subjunctives | french subjunctive, italian congiuntivo | Artikel EN | mittel |
| Russian for learners | russian verbs of motion, russian aspect, russian cases | Artikel EN | mittel |
| Learning methods | how to learn german fast, CEFR levels, how to remember vocabulary · Sprachniveaus · уровни языка | Artikel (4 Sprachen) | mittel |
| Brand/Alternativen | duolingo alternative grammar, best app to learn grammar | Vergleichsseite (⏳, nur mit fairen, belegbaren Aussagen) | mittel |
| Konjugation | conjugate <verb> <language> | `/verbs/**` (bestehend) | Long Tail |

## 4. Bewertete Maßnahmen

Skala 1–5 (5 = am besten; bei Aufwand und Kosten: 5 = am geringsten).

| Maßnahme | Nutzen | SEO | Conversion | Aufwand | Skalierung | Kosten | Status |
|---|---|---|---|---|---|---|---|
| noindex für App-Unterrouten, Crawler-Regeln | 3 | 4 | 2 | 5 | 5 | 5 | ✅ |
| About-Seite + Organisationsdaten | 3 | 4 | 3 | 5 | 5 | 5 | ✅ |
| Interaktive Trainer mit XP/Streak ohne Account | 5 | 4 | 5 | 4 | 4 | 5 | ✅ 3 Trainer |
| Einstufungstest | 5 | 4 | 5 | 4 | 4 | 5 | ✅ EN/RU/ES |
| Ratgeber-Artikel in 4 Sprachen mit hreflang | 4 | 4 | 4 | 3 | 4 | 5 | ✅ 65 Artikel |
| Search Console + Bing Webmaster | 2 | 5 | 3 | 5 | 5 | 5 | ⏳ braucht Domain-Bestätigung durch Nutzer |
| Grammatikseiten → Rücklinks auf Artikel/Tools | 3 | 4 | 3 | 4 | 5 | 5 | ⏳ |
| Weitere Trainer (unregelmäßige Verben, Verbzeiten-Vergleich, Satzbau) | 5 | 4 | 5 | 3 | 4 | 5 | ⏳ |
| Druckbare Cheat Sheets (HTML mit Print-CSS) | 4 | 3 | 3 | 4 | 4 | 5 | ✅ Print-CSS für alle öffentlichen Seiten |
| Einbettbare Übungen für Lehrkräfte (iframe + Link) | 4 | 5 (Backlinks) | 3 | 3 | 4 | 5 | ✅ `/practice/embed/<tool>` (noindex, `frame-ancestors *`), Einbett-Code auf jeder Trainerseite |
| Vorschaubilder 1200×630 je Bereich | 2 | 3 | 3 | 4 | 5 | 5 | ✅ |
| Grammatikseiten lokalisiert (DE/RU/ES-Erklärungen) | 5 | 5 | 4 | 2 | 5 | 5 | ⏳ aufbauend auf Kurs-Übersetzungen (`src/i18n/course/*.ts`) |
| Daily Grammar Challenge (öffentlich) | 4 | 2 | 5 | 3 | 4 | 5 | ⏳ |
| Leitfäden „Deutsch lernen“ für Geflüchtete (UK, AR, Dari, Paschtu, TR, RU, EN, DE für Helfende) | 5 | 4 | 4 | 3 | 4 | 5 | ✅ `/learn-german/**` (`build-learn-german.cjs`) – Muttersprachler-Review empfohlen, v. a. Paschtu und Dari |
| Niveau-Checklisten je Sprache (A1–C2, abhakbar, druckbar) | 4 | 4 | 3 | 5 | 5 | 5 | ✅ ~100 Seiten `/grammar/<sprache>/<niveau>-grammar-checklist` |
| Verbseiten: Kurzantwort, Quiz, Breadcrumbs | 4 | 4 | 4 | 4 | 5 | 5 | ✅ |
| Offener Datensatz Top-Verben (CSV, CC BY 4.0) | 3 | 4 (Backlinks) | 1 | 5 | 5 | 5 | ✅ `/verbs/grammarbay-top-verbs.csv` + Dataset-JSON-LD |
| Vergleichsartikel „X oder Y“ | 4 | 4 | 3 | 4 | 4 | 5 | ✅ 4 (wenn/als, seit/vor, since/for/ago, depuis/il y a/pendant) · ⏳ weitere |
| Verbseiten in Ausgangssprachen (RU/UK/ES/TR) | 4 | 5 | 3 | 2 | 5 | 5 | ⏳ braucht geprüfte Übersetzungen der Verbbedeutungen |
| Leitfäden in weiteren Sprachen (Kurdisch, Tigrinya, Somali, Farsi Iran) | 4 | 3 | 3 | 3 | 4 | 5 | ⏳ nur mit muttersprachlicher Prüfung |
| Grammar Checker | 4 | 4 | 3 | 1 | 3 | 2 (KI-Kosten) | ✖ zurückgestellt – laufende Kosten und Qualitätsrisiko |

## 5. Programmatic SEO – Regeln

- Bestehende URL-Struktur beibehalten (`/grammar/<sprache>/<thema>`, `/verbs/<sprache>/<verb>`), keine parallele `/learn/`-Struktur → keine Duplikate, keine Weiterleitungsketten.
- Eine Seite wird nur generiert, wenn sie eigene Inhalte hat (Regel, Beispiele, Übung). Leere Kombinationen (z. B. Thema × Niveau ohne Inhalt) werden nicht erzeugt.
- Lokalisierte Fassungen (`/articles/<locale>/…`, später Grammatik) nur, wenn vollständig übersetzt; Übersetzungen desselben Themas über hreflang verknüpft, `x-default` = Englisch.
- Jeder Build prüft tote interne Links (Artikel-Build bricht ab), CI prüft die Sitemap.

## 6. GEO / AEO (KI-Suchmaschinen)

Umgesetzt: kurze direkte Antwort am Seitenanfang (Intro/„Answer“-Karte), Vergleichstabellen, FAQ mit JSON-LD, Quellenangaben (FSI, CEFR, Cambridge-Schätzungen, Ebbinghaus, Norris & Ortega) ohne erfundene Zahlen, About-Seite mit Prüfprozess, `llms.txt` (experimentell, kein belegter Rankingfaktor), Crawler explizit erlaubt, Inhalte ohne JavaScript lesbar.
Umgesetzt (2026-12-08): sichtbares „Updated“-Datum aus dem Inhalts-Hash, `llms.txt` mit Seitenstruktur. Offen: Autorenangaben (nur wenn echte Personen genannt werden wollen).

## 7. Conversion-Funnel

Suche → Antwort sofort oben auf der Seite → kostenlose Übung direkt auf der Seite (Quick-Check, Trainer, Test) → XP/Combo/Tagesserie im Browser → sanfter Hinweis „XP behalten – in der App weiterlernen“ am Rundenende (kein Pop-up) → App-Kurs startet direkt in der passenden Sprache (`/start-course?course=…`) oder Lektion → Registrierung speichert Fortschritt → Streak und Ligen holen Nutzer zurück.
Nächster Schritt: Browser-XP beim ersten App-Start übernehmen (gleiche Domain, `localStorage` `gb_tools_v1`).

## 8. Analytics und Monitoring

- **Google Search Console + Bing Webmaster Tools** (kostenlos): Domain bestätigen (DNS-TXT in Cloudflare) und `https://grammarbay.com/sitemap.xml` einreichen – Aktion des Inhabers. Liefert Impressionen, Klickrate, Rankings, indexierte Seiten.
- **Vercel Web Analytics / Speed Insights**: cookielos, misst Seitenaufrufe nach Pfad und Referrer (inkl. chatgpt.com, perplexity.ai, gemini.google.com) und Core Web Vitals. Kann je nach Tarif kosten → vor Aktivierung Freigabe.
- **PostHog**: in der App vorhanden. Für öffentliche Seiten nur mit bestehender Consent-Logik; Trainer senden bereits `tool_round_finished`, sobald PostHog auf der Seite geladen ist. Ereignisse für den Funnel: `tool_round_finished`, App-Start mit `course`-Parameter, Registrierung mit Ersteinstieg (UTM/Referrer).
- Kennzahlen: organische Besuche je Bereich/Sprache/Thema, gestartete und abgeschlossene Übungen, Registrierungen aus organischem Traffic, Wiederkehrer, Conversion je Landingpage, KI-Referrer.

## 9. Backlinks und Markenbekanntheit (nur organisch)

1. Verzeichnisse: AlternativeTo, Product Hunt (mit Launch-Tag), OER-Sammlungen, Schul-/Bildungsportale.
2. Lehrkräfte: einbettbare Trainer + druckbare Übersichten mit Quellenlink; Ansprache von DaF-/DaZ-Lehrkräften und Sprachschulen.
3. Communities: Reddit (r/German, r/Switzerland, r/learnspanish) und Foren nur mit echtem Mehrwert und offen als GrammarBay, keine Spam-Kommentare.
4. Zürichdeutsch als Alleinstellung: Expat-Gruppen, Relocation-Dienste, Unternehmen mit internationalen Mitarbeitenden in Zürich.
Keine gekauften Links, kein automatisiertes Posten.

## 10. Build-Reihenfolge (öffentliche Seiten)

`build-verb-pages` → `build-grammar-pages` → `build-articles` → `build-tools` → `build-learn-german` → `build-home` → `python3 scripts/build-grammarbay-sitemap.py` (setzt lastmod und die „Updated“-Daten; CI prüft mit `--check`). Vorschaubilder nur bei Textänderung: `make-og-images.cjs`.

## 11. Roadmap

| Phase | Inhalt | Status |
|---|---|---|
| 1 Technische Grundlagen | noindex App, robots, Sitemaps, About, JSON-LD | ✅ |
| 2 Templates | Artikel-, Tool-, Testgenerator mit gemeinsamer Shell | ✅ |
| 3 Erste Landingpages | 65 Artikel (EN/DE/RU/ES), 2.140 Grammatikseiten bestehend | ✅ (Ausbau laufend) |
| 4 Interaktive Tools | der/die/das, Akkusativ/Dativ, ser/estar, Einstufungstest | ✅ 4 · ⏳ weitere |
| 5 Internationalisierung | Grammatikseiten lokalisieren, mehr Artikel FR/IT/PT | ⏳ |
| 6 GEO/Autorität | Update-Daten sichtbar ✅, Q&A-Seiten, Search-Console-Auswertung | ⏳ |
| 7 Backlinks & Conversion | Einbettungen ✅, Druckansicht ✅, Datensatz ✅, Leitfäden für Geflüchtete ✅, Verzeichnisse, Browser-XP → App | ⏳ |
