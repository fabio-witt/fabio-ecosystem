# GrammarBay – Gap-Analyse und Roadmap (Stand 08.12.2026)

Abgleich der Zielvision („Grammar DNA, Adaptive Learning, Grammar Bridge, Grammar Coach, Grammar Adventure“ + öffentliche Grammatikbibliothek) mit dem tatsächlichen Code. Legende: ✅ vorhanden · 🟡 teilweise · ❌ fehlt · ⛔ bewusst nicht (jetzt).

## Bestandsaufnahme

| Bereich | Stand | Was es gibt (Code) | Lücke |
|---|---|---|---|
| Onboarding | ✅ | `app/onboarding.tsx`: Muttersprache → Zielsprache → Niveau, danach Lernpfad mit Hinweis auf die erste Insel | Bewusst kurz (Entscheidung des Gründers, 05.12.): kein Lernziel-Schritt, nicht direkt in die Übung |
| Einstufungstest | ✅ | `app/placement.tsx` | Im Onboarding nur optional erreichbar |
| Startseite „Was jetzt?“ | ✅ | `app/(tabs)/index.tsx`: Weiterlernen, Tagesziel, fällige Wiederholung, Installationshinweis | – |
| Profil oben rechts | ✅ | `top-brand-bar.tsx`, Profil-Tab ausgeblendet | – |
| Fehlertrainer | 🟡 | `practice-review.ts` (FSRS je Fehler), `practice-review.tsx`, `mistake-workshop.tsx`, `daily-review.tsx` | Keine Fehlerkategorien, keine Unterscheidung Flüchtigkeit/Verständnis |
| Adaptive Wiederholung | 🟡 | FSRS (`fsrs.ts`) für Fehler und Wörter | Wiederholt denselben Satz, noch nicht „gleiche Kompetenz, neuer Kontext“ |
| Grammar DNA | 🟡 → v1 | **Neu:** `grammar-dna.ts` + Grammatik-Tab: Regeln gefestigt / wackelig / fällig / neu, „Deine Baustelle“ mit gezielter Runde (`/practice-review?rule=`) | Keine Prozentwerte (bewusst, zu wenig Daten); v2 braucht Antwort-Log |
| Antwort-Log (Item-Ebene) | ✅ neu | **Neu:** Tabelle `learn_answers` (richtig/falsch, Dauer, Quelle; kein Antworttext; RLS nur eigene Zeilen), `lib/answer-log.ts` | Auswertung (Fehlermuster je Regel) folgt |
| Knowledge Graph | ❌ | Reihenfolge nur über Units/CEFR | Abhängigkeiten zwischen Regeln fehlen |
| Grammar Bridge | ❌ | Sprachkarten, Stammbaum, Dialekte vorhanden | Kein Regelvergleich zwischen Sprachen |
| Grammar Coach (KI) | 🟡 | `ai-partner` Edge Function (Gesprächspartner) | Keine Fehlererklärung per KI; nur mit geprüften Regeln als Basis sinnvoll |
| Adventure/Professional | 🟡 | Professional-Logo/Branding (`brand.gamified`) | Kein vollständiger, wählbarer Modus |
| Piratenwelt | ✅ | Pirat mit Shop/Accessoires, Inseln-Pfad, Truhen, Island Crossing, Prüfungen | Boss Battles, Crews |
| Übungsformen | ✅ | Choice, Lücke, Satzbau, Schreiben, Geschichten, Hören u. a. | Grammar Detective / Transformation als eigene Typen |
| Community | ✅ | Partner, Gruppen, Forum, Duelle, Ligen | – |
| Teacher Mode | 🟡 | `app/classes` (Klassen, Aufgaben) | Nachfrage erst prüfen |
| Erinnerungen / PWA | ✅ | Web Push (`send-reminders`, stündlich), Installationshinweis | Kaum genutzt → Hinweis jetzt ab dem ersten Besuch, in den Einstellungen dauerhaft |
| SEO / GEO | 🟡 | Grammatik- und Verbseiten, Sitemap (~7.000 URLs, CI-Check), `llms.txt` | Search Console, „Jetzt üben“-Einstieg pro Seite, Qualitätsprüfung |
| Analytics | ✅ | Eigene `app_events` (Funnel), Admin-Insights | PostHog erst mit Consent/Kostenklärung |
| Monetarisierung | 🟡 | Plus 4,99 €/Jahr, Stripe-Webhook | Stripe-Schlüssel fehlen (Gründer) |
| Qualität | ✅ | tsc, Lint, Lern-Tests, Inhaltsprüfung, Smoke-Tests, CI | Live-Domain-Check nach Deploy (Lehre aus 08.12.) |

## Kritische Bewertung der Ideen

- **Jetzt sinnvoll:** Aktivierung und Wiederkommen messen und verbessern; Grammar DNA ehrlich (Zustände statt Prozent); Antwort-Log als Datengrundlage (auch für Förderung/Forschung).
- **Später, wenn Daten da sind:** Knowledge Graph, adaptive Schwierigkeit, Fehlerkategorien, KI-Coach (nur mit geprüften Regeln, Caching, Kostenlimit), Grammar Bridge für romanische Sprachen als erstes Paket.
- **Zurückgestellt:** Native Apps, Multiplayer-Ausbau, Browser-Extension, Grammar World Map, Grammar API, große B2B-Plattform – hoher Aufwand, Nachfrage unbelegt.
- **Bewusst nicht übernommen:** Lernziel-Frage im Onboarding und „direkt in die erste Übung“ – vom Gründer am 05.12. anders entschieden.

## Roadmap (nächste Schritte)

1. **Aktivierung/Retention (laufend):** Funnel Onboarding → erste Lektion → Tag 1 wöchentlich prüfen; Installationshinweis und Push-Erinnerung an fällige Fehler.
2. **Grammar DNA v2:** aus `learn_answers` Fehlerquote je Regel und Aufgabentyp, Antwortzeit, „überwunden“-Nachweis; Fehlerkategorien pro Übung.
3. **Kompetenz statt Satz wiederholen:** Fokus-Runde mischt fremde Übungen derselben Regel ein.
4. **SEO:** Search Console, „Jetzt üben“-Button auf Grammatikseiten, Top-Seiten verbessern.
5. **Grammar Bridge v1:** Vergleichskarten ES/IT/FR/PT für 10 Kernthemen (Subjuntivo, Vergangenheiten, Pronomen …), fachlich geprüft.
6. **Plus/Stripe** sobald Schlüssel vorhanden; danach Preisexperimente.
7. **Förderung:** Projektskizze mit Lernwirksamkeits-Messung auf Basis des Antwort-Logs.

## Änderungen in dieser Runde

- Grammatik-Tab: „Deine Grammatik-DNA“ (gefestigt / wackelig / fällig / neu), „Deine Baustelle“ mit gezielter Runde, Hinweis bei wenigen Daten; Regelzeilen zeigen „Wackelig“.
- Fehlerwiederholung: neue Fokus-Runde für eine Regel (`?rule=`).
- Antwort-Log `learn_answers` (Migration `20261208120000_learn_answers.sql`) aus Lektionen und Wiederholungen.
- Installationshinweis (Home-Bildschirm) ab dem ersten Besuch, „Nicht jetzt“ pausiert 5 Tage, dauerhaft in den Einstellungen; iPhone-Anleitung aktualisiert.

---

# Wettbewerbsanalyse: Prinzipien, Abgleich, Entscheidungen (08.12.2026, Runde 2)

Leitbild: **Verstehen. Anwenden. Behalten. Verbinden.** Kennzeichnung: (W) Wettbewerberfunktion nach eigenem Produktwissen, nicht aktuell verifiziert · (P) beobachtetes Prinzip · (I) eigene Idee · (H) ungeprüfte Hypothese.

## Konzepte im Abgleich

| Konzept | Inspiration | GrammarBay heute | Entscheidung | Prio |
|---|---|---|---|---|
| Eindeutige nächste Aktion, Weiterlernen-Button | Duolingo (P) | ✅ Home-Hero „Weiterlernen“, Lektionen setzen fort | Behalten | – |
| Persönlicher Lernplan mit Warum + Dauer | Busuu (W) | 🟡 Home: Weiterlernen + fällige Wiederholung | **Umgesetzt:** „Deine Baustelle“ auf Home mit Grund und Minuten | erledigt |
| Grammar Repair: gleiche Regel, neue Sätze | Busuu, Clozemaster (P) | 🟡 Fehler kamen als derselbe Satz zurück | **Umgesetzt:** Fokus-Runde = offene Fehler + bis zu 3 neue Sätze derselben Regel; neue Fehler kommen in die Wiederholung | erledigt |
| Review Forecast | Anki (W) | ❌ | **Umgesetzt:** heute / morgen / 7 / 30 Tage im Grammatik-Tab und nach der Wiederholung | erledigt |
| Grammar DNA / Kompetenzstatus | Kwiziq, Khan (P) | ✅ v1: gefestigt / wackelig / fällig / neu, kann wieder fallen | v2 mit Antwort-Log: Fehlerquote je Regel, „langfristig gefestigt“ nach Zeitabstand | hoch |
| Heatmap nach Kategorien | Kwiziq (W) | ❌ Regeln haben noch keine Kategorie | Erst Kategorien je Regel (Zeitform, Kasus, …) pflegen, dann Heatmap als zweite Ansicht derselben Daten | mittel |
| Mastery-Stufen mit Abstieg | Khan Academy (W) | 🟡 Zustände steigen und fallen über Fehler | 5 Stufen erst, wenn Zeitdaten (learn_answers) ein paar Wochen laufen | mittel |
| Regel-Check ohne Hilfe | Kwiziq, Khan (P) | 🟡 Prüfungen pro Niveau, Einstufungstest | 3-Fragen-Check pro Regel als Nachweis „gefestigt“ | hoch |
| Visual Grammar Lab | Brilliant (P) | ❌ | Ein Pilot: Zeitstrahl Imperfecto/Indefinido; nur bauen, wenn er Fehlerquote messbar senkt | mittel |
| Entscheidungsbäume (ser/estar, por/para, Dativ/Akkusativ) | eigene Idee (I) | ✅ Pilot (8.12.) | 4 Bäume auf den öffentlichen Seiten (ser/estar, por/para, indefinido/imperfecto, Wechselpräpositionen), Daten in `scripts/seo/decision-trees.cjs`; nächster Schritt: in der App bei Fehlern zeigen | hoch |
| Öffentliche Grammatikseite in fester Struktur | Lingolia (P) | 🟡 Grammatik- und Verbseiten vorhanden | Struktur vereinheitlichen (Kurzantwort, Tabelle, typische Fehler, „Jetzt üben“) | hoch |
| PDF-Arbeitsblätter | Lingolia (W) | ❌ | Später, für Lehrkräfte (Klassen gibt es) | niedrig |
| Rollenspiele / Situationen | Babbel, Speak (P) | 🟡 Geschichten, Zürich-Abenteuer, KI-Partner | Ausbauen erst nach Aktivierung | mittel |
| Interessen-Kontexte | Babbel, LingQ (H) | ❌ | Nicht jetzt: verdoppelt den Inhaltsaufwand | niedrig |
| Grammar Lens / Import eigener Texte | LingQ (W) | ❌ | Später, nur mit geprüften Regeln und Kostenlimit; Urheberrecht beachten | niedrig |
| Grammar Rating (Elo/IRT) | Chess.com (P) | ❌ | Erst mit genug Antwortdaten; nie als CEFR-Niveau ausgeben | niedrig |
| Daily Grammar Puzzle | Chess.com, Duolingo (P) | 🟡 Daily Circuit, Quests | Bestehendes nutzen, nichts Neues | – |
| Gemeinsame Exercise Engine, Stufen erkennen → einsetzen → korrigieren → erklären → produzieren | Quizlet (P) | ✅ ein ExerciseView für alle Typen (Choice, Lücke, Satzbau, Schreiben …) | Fehlerkorrektur-Typ und „Erklär warum“ ergänzen | mittel |
| Sicherheitsangabe bei Antworten | eigene Idee (I/H) | ❌ | Nicht jetzt: kostet bei jeder Aufgabe einen Tap | niedrig |
| Notizbuch / Sammlungen | Notion, Kwiziq (W) | ❌ | Später: „Regel merken“-Stern statt eigener Sammlungen | niedrig |
| Jahresrückblick / persönliche Rekorde | Strava (P) | 🟡 Statistiken | Wochenrückblick aus learn_answers | mittel |
| Charakterentwicklung | Habitica (P) | ✅ Pirat, Shop, Accessoires | Belohnungen an Kompetenz knüpfen (Regel gefestigt) | mittel |

## Bewusst nicht übernommen

Herzen, die Lernen blockieren, XP-Farming, Schuld-Benachrichtigungen, aggressive Paywall, ungeprüfte KI-Regeln, eigene Menüpunkte für jede Idee. Video-Analyzer, Browser-Erweiterung, Beispielsatz-Suchmaschine und Stil-Vergleich: hoher Aufwand und Betriebskosten, keine belegte Nachfrage.

## Lernprinzipien im Produkt

| Prinzip | Wo es heute wirkt |
|---|---|
| Active Recall, Generation Effect | Schreib- und Satzbauaufgaben am Lektionsende |
| Spaced Repetition | FSRS für Fehler und Wörter, jetzt mit Vorschau |
| Interleaving | Gemischte Wiederholung in Lektionen; Fokus-Runde mischt neue Sätze |
| Mastery Learning | Grammatik-DNA mit Abstieg bei fälligen Fehlern |
| Error-Based Learning | Fehler werden zu Karten; Baustelle auf Home |
| Metacognition | „Noch wenige Daten“, Warum + Dauer im Plan |
| Contrastive Learning | Noch kaum vorhanden → Entscheidungsbäume als nächster Schritt |

## Änderungen in Runde 2

- Home: „Deine Baustelle“ (Regel mit den meisten offenen Fehlern, Grund und Dauer).
- Fokus-Runde: nach den Fehlern bis zu 3 neue Sätze derselben Regel.
- Wiederholungs-Vorschau (heute/morgen/7/30 Tage) im Grammatik-Tab und nach abgeschlossener Wiederholung.
- Tests für Grammatik-DNA und Vorschau.

## Öffentliche Grammatikbibliothek im App-Design (08.12.2026, Runde 3)

- Gemeinsames Aussehen für `/grammar/**` und `/verbs/**` in `scripts/seo/site-shell.cjs`, abgeleitet aus `src/constants/theme.ts` und dem Landing-Hero: Tiefsee-Verlauf mit Welle, Schatzgold, Pergament-Hintergrund, Knöpfe mit dunkler Unterkante, runde Karten, helles und dunkles Farbschema.
- Kopfzeile mit Piraten-Logo, Navigation (Grammatik, Verben) und „Open app“; Fußzeile im Tiefseeblau.
- Regelseiten: Hero mit Sprache, Niveau und Lesezeit, Kurzantwort-Karte in Gold, Sprungleiste (Entscheiden, Muster, Tabelle …), nummerierte Beispiele, Fehler als Falsch/Richtig-Paar, Quick Check mit sofortigem Feedback und Ergebnis („2 von 3 richtig“) samt Übungslink, Entscheidungsbaum mit bisherigem Pfad, Vorherige/Nächste Regel, mitlaufender „Practise this rule“-Knopf (weicht dem Hauptknopf und der Fußzeile aus).
- Sprachübersicht: Regelkarten mit Kurztext, Suche und Niveau-Filter, „Knifflige Paare“ (Entscheidungsbäume) oben, Link zu den Verbtabellen.
- Startseite: Sprachen als Kacheln mit Flagge, gruppiert wie in der App (Welt-, Regional-, Dialekte, wiederbelebte Sprachen), Sprachsuche.
- Alles bleibt ohne JavaScript lesbar; URLs unverändert (Sitemap-Check grün). `quiz.js`/`tree.js` → ein `site.js`.

## App-Sprachen Russisch und Spanisch, Ein-Klick-Installation (08.12.2026, Runde 4)

- App-Sprache jetzt EN / DE / RU / ES: `src/i18n/ru.ts` und `src/i18n/es.ts` (alle 3012 UI-Texte, maschinell gestützt übersetzt, Platzhalter geprüft). Wahl in Einstellungen, Registrierung, Startseite und neu im Onboarding (Schritt „Muttersprache“, ohne zusätzlichen Schritt). Gerätesprache ru/es wird erkannt.
- Der KI-Partner erklärt Korrekturen und übersetzt Chatnachrichten jetzt auch auf Russisch und Spanisch (Edge Function `ai-partner` v4).
- Lektionsinhalte (Regeln, Beispiele) bleiben wie bisher auf Englisch.
- `check-i18n.cjs` prüft auch ru/es-Platzhalter; fehlende ru/es-Einträge fallen auf Englisch zurück.
- „GrammarBay auf den Home-Bildschirm“: Chrome/Android-Installationsereignis wird jetzt schon im HTML-Kopf abgefangen, damit der Ein-Klick-Button nicht verloren geht, wenn das Ereignis vor dem App-Bundle feuert. iPhone/iPad erlauben technisch keine Ein-Klick-Installation (nur Teilen → Zum Home-Bildschirm).

## Registrieren ohne Warten + Chat-Kopf (08.12.2026, Runde 5)

- Neu: Edge Function `signup-check` (v1, verify_jwt aus) und Seite `/account-check`. Nach der Registrierung kommt eine Willkommens-Mail mit „E-Mail bestätigen“ und „Das war ich nicht – Konto löschen“ (löscht wie `delete-account`, nur solange nicht bestätigt). Vorlage: `scripts/emails/build-auth-emails.cjs` → `supabase/functions/signup-check/welcome.ts`.
- Migration `20261208140000_signup_checks.sql` ist angewendet. Wartet noch auf: Secret `RESEND_API_KEY` (Sending-Key für grammarbay.com) und danach in Supabase Auth „Confirm email“ aus (`mailer_autoconfirm`). Bis dahin läuft die Registrierung wie bisher mit Bestätigung vorab.
- Getestet: Supabase-Option `mailer_allow_unverified_email_sign_ins` blockiert den Login in diesem Projekt weiterhin („Email not confirmed“), wurde wieder ausgeschaltet.
- Chat-Kopf: „Nutzer blockieren“ ist dort jetzt ein 🚫-Symbol; der Titel bekommt Platz, auch bei langen Übersetzungen (Russisch).

## Deutschkurs mit russischen Erklärungen (08.12.2026, Runde 6)

- Neu: Kursinhalte können in der App-Sprache erklärt werden. `src/features/learn/course-localize.ts` übersetzt Einheiten- und Lektionstitel, Regeln, Muster, Tipps, Beispiel-Bedeutungen, Tabellenköpfe, Fragen, Antwortoptionen mit Bedeutungen und Erklärungen; die Sätze der Lernsprache und alle Lösungen bleiben unverändert (Test `course-language.test.cjs`).
- `src/i18n/course/ru.ts`: 2454 Einträge, der komplette Deutschkurs A1–C2 auf Russisch (inkl. Wortschatz-Lektionen, Geschichten, Hörübungen). Erklärungen wurden für Russischsprachige angepasst, wo es hilft (Aussprache „ei = ай“ statt englischer Vergleiche, Hinweise auf Unterschiede zum Russischen wie fehlendes „свой“ oder Akkusativ/Dativ).
- Welche Kurse übersetzt sind: `src/features/learn/course-texts.ts` (derzeit Deutsch → Russisch). Andere Kurse/Sprachen bleiben Englisch, bis ein Wörterbuch eingetragen ist.
- Auch der Vokabeltrainer und die Tageswiederholung zeigen im Deutschkurs die russischen Bedeutungen (764 von 775 Wörtern abgedeckt).
- `lingora-courses.json` (Quelle der SEO-Seiten) wird weiter aus den englischen Kursen gebaut (`englishCourses`).
- Nächste Schritte: Deutschkurs auf Spanisch, Englischkurs für Russisch/Spanisch/Deutsch.


## Runde 7 – SEO-Artikel (2026-12-08)
- Neuer Bereich `/articles/` mit 23 ausführlichen englischen Ratgebern (Deutsch: Fälle, der/die/das, Satzbau, Perfekt, Adjektivendungen, Konjunktiv II, Modalverben, Schweizerdeutsch, Lernplan; Englisch, Spanisch, Französisch, Italienisch, Russisch; Lernmethoden, GER-Niveaus, Vokabeln, Sprechangst).
- Jeder Artikel: App-CTA oben und unten, Links auf die passenden `/grammar/**`-Seiten (Build bricht bei toten Links ab), FAQ, „Weiterlesen“, JSON-LD (Article, FAQPage, BreadcrumbList).
- „Articles“ in Kopf- und Fußnavigation aller Grammatik- und Verbseiten; Sitemaps und `grammarbay-llms.txt` ergänzt.
- Neue Artikel: in `src/lingora/scripts/seo/articles-*.cjs` eintragen, `node build-articles.cjs`, dann `python3 scripts/build-grammarbay-sitemap.py`.

## Runde 8 – Artikel in vier Sprachen + Einstufungstest (2026-12-08)
- Artikel jetzt auch auf Deutsch (`/articles/de/`, 6), Russisch (`/articles/ru/`, 6) und Spanisch (`/articles/es/`, 5); Übersetzungen desselben Themas teilen `group` und sind per hreflang verknüpft („Auch verfügbar auf“).
- Kostenloser Deutsch-Einstufungstest (15 Fragen A1–C1) auf Englisch, Russisch und Spanisch (`level-test.cjs`): sofortiges Ergebnis mit Niveau und Lerntipp.
- App-Buttons führen direkt in den passenden Kurs (`/start-course?course=…`), zusätzlich „Diese Regel jetzt üben“ zur Lektion der ersten verlinkten Grammatikseite.
- Insgesamt 43 Artikel + 4 Übersichtsseiten.

## Runde 9 – 22 weitere SEO-Artikel (2026-12-08)
- Englisch (10): deutsche Präpositionen, trennbare Verben, englische if-Sätze, Gerund/Infinitiv, Phrasal Verbs, spanischer Subjuntivo, französischer Subjonctif, italienischer Congiuntivo, russische Verben der Bewegung, 30 Zürichdeutsch-Sätze.
- Deutsch (4): if-Sätze, Gerund/Infinitiv, Subjuntivo, Phrasal Verbs. Russisch (4): Perfekt haben/sein, Modalverben, Adjektivendungen, Präpositionen. Spanisch (4): Perfekt, Modalverben, Präpositionen, englische Konditionalsätze.
- Insgesamt 65 Artikel + 4 Übersichten; alle Seiten auf 360 px ohne Überlauf geprüft.

## Runde 10 – SEO-/GEO-Strategie, Trainer, technische SEO (2026-12-08)
- Strategie mit Audit, Keyword-Clustern (ohne Suchvolumina), bewerteter Roadmap: `docs/seo-strategie.md`; Linear-Projekt „SEO & Wachstum“ (GRA-20 … GRA-30).
- `/practice/`: der/die/das-Trainer (273 Nomen aus der App), Akkusativ/Dativ-Trainer, ser/estar-Quiz – XP, Combo, Tagesserie im Browser, ohne Account; Hinweis in die App am Rundenende.
- `/about` mit Organisation/WebSite/SoftwareApplication-JSON-LD.
- App-Unterrouten `noindex, follow` (X-Robots-Tag), robots.txt mit Such- und KI-Crawlern, llms.txt ergänzt, Navigation um „Practice“ erweitert.

## Runde 11 – Rücklinks Grammatik → Artikel/Trainer, 26 neue Artikel (2026-12-08)
- Grammatikseiten haben einen Block „Guides & free practice“: passende Trainer und bis zu 4 englische + je 1 deutscher/russischer/spanischer Artikel (automatisch aus den `links` der Artikel, `build-grammar-pages.cjs`). 154 Grammatikseiten verlinken jetzt zurück (GRA-24).
- 8 neue Themen zur deutschen Grammatik in EN/DE/RU (Verben mit Dativ, Relativsätze, Passiv, Präteritum/Perfekt, reflexive Verben, nicht/kein, Nebensätze, Verben mit Präpositionen) + 2 russische Artikel zum Englischen (Present Perfect, Conditionals): `articles-german2.cjs`, `articles-de2.cjs`, `articles-ru2.cjs`. Insgesamt 91 Artikel.

## Runde 12 – Russische Grammatikseiten, Verbseiten DE/RU, 4 Trainer, XP→Edelsteine (2026-12-08)
- `/grammar/ru/german/**`: 125 Regeln + Übersicht mit russischen Erklärungen aus `src/i18n/course/ru.ts` (gleiche Struktur wie EN, Schnelltest auf Russisch, hreflang en/ru). Englische Seiten verlinken mit Chip „Русский“.
- `/verbs/ru/german/**` und `/verbs/de/german/**`: 200 deutsche Verben mit russischer bzw. deutscher Oberfläche, Zeitformen erklärt, russische Bedeutungen (`verbs-i18n.cjs`), hreflang en/de/ru.
- 4 neue Trainer: Perfekt haben/sein, Adjektivendungen, por/para, Present Perfect/Past Simple (jetzt 7); Grammatikseiten verlinken passende Trainer.
- App: XP aus den Web-Trainern (localStorage `gb_tools_v1`, gleiche Domain) werden auf der Startseite einmalig zu Edelsteinen (1 pro 10 XP, max. 50 je Abholung; `features/game/web-practice.ts`, Karte in `daily-cards.tsx`, `webXpClaimed` im Spielstand). Bewusst ohne Server-XP – das bräuchte eine Migration.
- 8 Artikel: DE der/die/das, vier Fälle, Adjektivdeklination, Konjunktiv II, trennbare Verben, Satzbau; RU Konjunktiv II, trennbare Verben (99 Artikel).
- Layout-Fix: Vor/Zurück-Kacheln brechen lange Wörter um (Handybreite).

## Runde 13 – Ukrainisch als App-Sprache, Sprachkarte nach Regionen (2026-12-08)
- App-Sprache Ukrainisch (`src/i18n/uk.ts`, alle ~3000 UI-Texte); Geräte-Sprache `uk` wird erkannt. Wer im Onboarding eine Muttersprache wählt, die App-Sprache ist (DE/RU/ES/UK), bekommt die App direkt in dieser Sprache (Auswahl bleibt über den Neuaufbau erhalten). Lektionserklärungen bleiben vorerst Englisch.
- Sprachkarte: in teilweise sprechenden Ländern nur die echten Regionen (admin-1 oder Kreise), Hauptsprache nur in den passenden Landesteilen (`mainRegions`, z. B. Deutschschweiz, Kanada ohne Québec). Ganze Länder nur noch dort, wo die Sprache landesweit Zweitsprache ist.
- „Words for this unit“ rotiert pro Lektion (`unitWordsFor`).
- Lektionserklärungen des Deutschkurses auf Ukrainisch (`src/i18n/course/uk.ts`, gleiche Schlüssel wie `ru.ts`, Test in `course-language.test.cjs`). Die Erklärsprache folgt der App-Sprache, und die Muttersprache setzt im Onboarding die App-Sprache: Wer Ukrainisch oder Russisch als Muttersprache wählt, bekommt die Erklärungen direkt in seiner Sprache.
- SEO: `grammar-ru.cjs` → `grammar-i18n.cjs` (mehrsprachig, Texte in `STRINGS`). Neu: 125 Grammatikseiten `/grammar/uk/german/**` + Übersicht, hreflang en/ru/uk untereinander verlinkt.
- App-Sprache Arabisch (`src/i18n/ar.ts`, alle 3029 UI-Texte, Hocharabisch; Test `app-language.test.cjs` prüft Schlüssel und Platzhalter). Web: Seite läuft bei Arabisch rechts-nach-links (`lib/text-direction.ts`, `html dir="rtl"`); Kurstexte bleiben durch `dir="auto"` links-nach-rechts. Sprachauswahl im Onboarding/Einstellungen jetzt zweizeilig (6 Sprachen). KI-Partner (`ai-partner`, v5 deployt) erklärt auch auf Ukrainisch und Arabisch. Lektionserklärungen auf Arabisch folgen noch (bis dahin Englisch).
- Einstellungen: Hinweis „Erklärungen bleiben Englisch“ ersetzt durch „Erklärungen folgen, wo übersetzt“.
- Ukrainisch bleibt Ukrainisch (2026-12-09): Links von ukrainischen, russischen, arabischen und deutschen Webseiten in die App tragen `?ui=<code>`; die App übernimmt diese Sprache vor der Browsersprache und speichert sie (`linkLanguage` in `lib/i18n.ts`). Vorher öffnete ein Browser auf Russisch die App von einer ukrainischen Seite aus auf Russisch.
- Startseite (2026-12-09): `grammarbay.com/` und `www.` leiten wieder direkt in die App (`vercel.json`), wie vor der SEO-Startseite – Nutzerwunsch: möglichst schnell in die App.
- Neue B2-Einheit für DE/EN/ES/FR/IT (je 4 Lektionen, `content/b2-main.ts`, Migration `20261209100000_b2_main_lessons.sql` eingespielt). DE: indem/sodass/sofern, Zustandspassiv, nicht/nur brauchen zu, Wahrnehmungsverben + Ersatzinfinitiv (mit RU/UK-Erklärungen). EN: want sb to/make/let, unless/as long as/in case, future in the past, whose/whom + Präposition. ES: Verben des Werdens, cuyo, como si, es importante que. FR: après avoir + Infinitiv Perfekt, Kausalität, ne … que, Reflexivverben im passé composé. IT: farcela/andarsene, dopo aver, Partizip-Angleichung nach lo/la/li/le, Verben mit a/di.

## Runde 14 – Ladezeit, Tracking, Meta-Beschreibungen (2026-12-12)
- App-Sprachen und Kurserklärungen werden erst bei Bedarf geladen (`loadUiLanguage` in `lib/i18n.ts`, Lader für Kurstexte dort in `courseLoaders`; `course-texts.ts` liest nur noch geladene Wörterbücher). Das Root-Layout wartet, bis die Sprache da ist. Hauptpaket der Web-App 8,9 → 5,8 MB (gzip 2,3 → 1,7 MB). Neue Kurserklärungen: Wörterbuch in `src/i18n/course/` und Lader in `courseLoaders` eintragen.
- Nächster Schritt für die Ladezeit: Kursinhalte (alle 61 Sprachen) stecken weiter im Hauptpaket; pro Kurs nachladen wäre der nächste große Hebel.
- Tracking: Ereignisse vor dem Gast-Login gehen nicht mehr verloren (Puffer in `lib/insights.ts`), `lesson_completed` trägt jetzt `entry` und `first` wie `lesson_opened`/`lesson_started`. Hinweis: `lesson_opened`/`lesson_started` gibt es erst seit 05.12., Funnel-Vergleiche erst ab dann.
- Grammatikseiten: Regeltexte, die mehrere Kurse teilen (Wortschatzseiten), bekommen Sprache und Niveau vor die Meta-Beschreibung → keine doppelten Beschreibungen mehr (vorher 198 Seiten). Dabei wurden die 28 Seiten der B2-Einheit vom 09.12. (DE/EN/ES/FR/IT, inkl. RU/UK) erstmals erzeugt.

## Runde 15 – Entscheidungsbäume in der App (2026-12-18)
- Nach einem Fehler in einer Lektion mit Entscheidungsbaum (ser/estar `es1`, por/para `es22`, indefinido/imperfecto `es-g3`, Wechselpräpositionen `de15`) zeigt die Übung „🧭 Unsicher? Schritt für Schritt entscheiden“: dieselben Fragen wie auf der öffentlichen Grammatikseite, eine pro Schritt, mit Zurück und Neustart. Auch in der Fehlerwiederholung (`practice-review`).
- Eine Datenquelle für App und Webseiten: `src/features/learn/decision-trees.json` (Feld `lesson` = App-Lektion); `scripts/seo/decision-trees.cjs` liest nur noch diese Datei. Logik in `decision-tree.ts`, Ansicht `decision-tree-view.tsx`, Test `decision-tree.test.cjs` (jeder Pfad endet in einer Antwort, Lektion existiert).
- Neuer Baum = Eintrag in der JSON mit `lesson`; erscheint dann automatisch in App und auf der Grammatikseite.

## Runde 16 – Mehr Entscheidungsbäume, Belohnung für Können (2026-12-21)
- 6 neue Entscheidungsbäume (App nach Fehlern + Grammatikseite): als/wenn (`de33`), Perfekt mit haben/sein (`de19`), passé composé/imparfait (`fr-g4`), avoir/être (`fr18`), avere/essere (`it16`), present perfect/simple past (`en18`). Jetzt 10 insgesamt.
- Kompetenz statt Fleiß: Wird eine Regel in der Fehlerwiederholung „gefestigt“ (drei Sterne, alle Fehler in späteren Wiederholungen gehalten), gibt es einmalig 20 💎 mit Feier „Regel gemeistert!“ (`turnsSolid` in `grammar-dna.ts`, Claim-ID `solid:<lesson>`). `claimReward` nimmt jetzt optional eine Nachricht (Regelname).
- Geprüft ohne Handlungsbedarf: Supabase-Sicherheit (Admin-RPCs prüfen `private.is_admin`, RLS überall; Hinweise zu anonymen Logins sind gewollt), interne Links und SEO-Grundlagen aller Ökosystem-Seiten.
- Offen, nur im Supabase-Dashboard möglich: Schutz vor geleakten Passwörtern (Auth → Passwords).

## Runde 17 – Aus der Ideenliste: Interleaving, Wochenrückblick, Dependabot (2026-12-21)
Quelle: Tabelle „Verbesserungsideen grammarbay und Fabio-Ökosystem“ (350 Ideen), zuerst Aufwand S mit Wirkung hoch.
- Interleaving (#15): Fällige Fehler kommen abwechselnd nach Regel statt im Block (`interleave.ts`, Test `interleave.test.cjs`); Reihenfolge nach Fälligkeit bleibt sonst gleich.
- Wochenrückblick (#26): Karte „Deine Woche“ auf der Startseite (Antworten, Tage, Regeln, Trefferquote der letzten 7 Tage) aus `learn_answers`, erst ab 10 Antworten, nicht für Gäste (`week-recap.tsx`, Logik `week-recap-logic.ts`, Test).
- Dependabot (#265): monatlich ein gebündelter PR für npm (`src/lingora`) und GitHub Actions; Major-Updates von Expo/React Native bewusst ausgenommen.

## Runde 18 – Neue Kurse Tschechisch und Ukrainisch, B1-Ausbau (2026-12-21)
- Neue Kurse (A1, je Alphabet + 10 Lektionen, 2 Einheiten): **Tschechisch** (`cs`) und **Ukrainisch** (`uk`, mit Umschrift in den Beispielen). Flagge (CZ neu), Sprachkarte (`language-areas.ts`, Umrisse nur für cs/uk aus Natural Earth ergänzt), Kultur-Banner, Sprachausgabe `cs-CZ`/`uk-UA`, Sprache Czech in `public.languages`.
- Je eine neue B1-Einheit mit 5 Lektionen für **Schwedisch, Türkisch, Niederländisch, Norwegisch, Katalanisch** (Plusquamperfekt, indirekte Fragen, Partikelverben, Konnektoren, -miş, -ken, -dığı, -ip, Kausativ, te + Infinitiv, Diminutive, si tingués, per/per a, Gerundi, indirekte Rede).
- Inhalte in `content/december-2026.ts`, Registrierung `20261221130000_december_courses.sql` (live angewendet). 63 Kurse, 2.311 Lektionen; Grammatikseiten /grammar/czech/ und /grammar/ukrainian/ neu, Sitemap und Kurszahl auf allen Seiten aktualisiert.

## Runde 19 – Dänisch und Rumänisch, A2 für Tschechisch und Ukrainisch (2026-12-22)
- Neue Kurse (A1, Alphabet + 10 Lektionen): **Dänisch** (`da`: V2-Wortstellung, en/et mit nachgestelltem Artikel, Zählen in Zwanzigern) und **Rumänisch** (`ro`: nachgestellter Artikel, Pluralformen, de ab 20, Perfect compus). Flaggen DK/RO, Sprachkarten (RO mit Moldau), Banner, Sprachausgabe, Sprachen in `public.languages`.
- **Tschechisch** und **Ukrainisch** je A2-Einheit mit 5 Lektionen (Instrumental, Lokativ/Futur, Aspekt, Dativ bzw. Modalverben).
- Inhalte `content/december-2026-b.ts`, Registrierung `20261222090000_december_courses_b.sql` (live). 65 Kurse, 2.345 Einträge.

## Runde 20 – Koreanisch, Finnisch, Ungarisch (2026-12-22)
- Neue Kurse (A1, Alphabet/Hangul + 10 Lektionen, Umschrift bei Koreanisch): **Koreanisch** (`ko`: Höflichkeitsform -요, Partikeln, zwei Zahlensysteme, 안/못), **Finnisch** (`fi`: Personalendungen, Verneinungsverb, Lokalkasus, minulla on, Partitiv nach Zahlen), **Ungarisch** (`hu`: Vokalharmonie, -t-Objekt, van/nincs, Ortsendungen, Vergangenheit -t-). Flaggen FI/HU, Karten, Banner, Sprachausgabe, Sprachen in `public.languages`.
- Inhalte `content/december-2026-c.ts`, Registrierung `20261222100000_december_courses_c.sql` (live). 68 Kurse, 2.378 Einträge.

## Runde 21 – Vietnamesisch, Bulgarisch, Swahili (2026-12-22)
- Neue Kurse (A1, Alphabet + 10 Lektionen): **Vietnamesisch** (`vi`: Töne, là, không, đã/đang/sẽ, Klassifikatoren), **Bulgarisch** (`bg`: съм, nachgestellter Artikel, ще/няма да, имам/нямам), **Swahili** (`sw`: Verbpräfixe ni-na-, Verneinung, Nominalklassen m-/wa-, ki-/vi-, -li-/-ta-/-me-). Flaggen VN/BG/TZ, Karten, Banner, Sprachausgabe.
- Inhalte `content/december-2026-d.ts`, Registrierung `20261222110000_december_courses_d.sql` (live). 71 Kurse, 2.411 Einträge.

## Runde 22 – Hebräisch, Hindi, Estnisch (2026-12-22)
- Neue Kurse (A1, Schrift + 10 Lektionen, Umschrift bei Hebräisch und Hindi): **Hebräisch** (`he`: kein „sein“ im Präsens, ha-, Präsens nach Genus, yesh li, Vergangenheit), **Hindi** (`hi`: Devanagari, Verb am Ende, Genus, -tā/-tī, mere paas, Postpositionen), **Estnisch** (`et`: Personalendungen, ei, Lokalkasus, mul on, Partitiv). Flaggen IL/IN/EE, Karten, Banner, Sprachausgabe. Test „Hindi hat keinen Kurs“ angepasst.
- Inhalte `content/december-2026-e.ts`, Registrierung `20261222120000_december_courses_e.sql` (live). 74 Kurse, 2.444 Einträge.

## Runde 23 – Thai, Tagalog, Isländisch (2026-12-22)
- Neue Kurse (A1, Schrift + 10 Lektionen): **Thai** (`th`: Höflichkeitspartikel ครับ/ค่ะ, เป็น, ไม่/ไหม, Zeitwörter statt Tempus, ขอ), **Tagalog** (`tl`: po, ang/ng/sa, Aspekt kumain/kumakain/kakain, may/wala, gusto), **Isländisch** (`is`: þ/ð, nachgestellter Artikel, ekki, eiga/hafa, jú). Flaggen TH/PH/IS, Karten, Banner, Sprachausgabe.
- Inhalte `content/december-2026-f.ts`, Registrierung `20261222130000_december_courses_f.sql` (live). 77 Kurse, 2.477 Einträge.

## Runde 24 – Persisch, Litauisch, Slowenisch (2026-12-22)
- Neue Kurse (A1, Schrift + 10 Lektionen): **Persisch** (`fa`: Ezâfe, mi-Präsens, dâshtan, zwei Verbstämme, Umschrift), **Litauisch** (`lt`: -as/-a-Genus, Zahlformen euras/eurai/eurų, Genitiv nach Verneinung, Lokativ ohne Präposition), **Slowenisch** (`sl`: Dual sva/sta, dve kavi, nimam, l-Partizip). Flaggen IR/LT/SI, Karten, Banner, Sprachausgabe.
- Inhalte `content/december-2026-g.ts`, Registrierung `20261222140000_december_courses_g.sql` (live). 80 Kurse, 2.510 Einträge.

## Runde 25 – B1-Ausbau Griechisch, Japanisch, Chinesisch, Arabisch (2026-12-22)
- Je eine neue B1-Einheit mit 5 Lektionen: **Griechisch** (Aspekt im Futur, θα ήθελα, indirekte Rede, Konnektoren, Plusquamperfekt), **Japanisch** (そうです zweifach, なければなりません, Passiv, Erlaubnis/Verbot, Keigo), **Chinesisch** (是…的, 一…就…, 连…都…, Potentialkomplemente, 除了…以外), **Arabisch** (لم, لن, إذا/لو, Passiv, Maṣdar).
- Inhalte `content/december-2026-h.ts` (über `grammar-plus.ts` eingebunden), Registrierung `20261222150000_december_units_h.sql` (live). 2.530 Einträge.

## Runde 26 – Lettisch, Albanisch, Urdu (2026-12-22)
- Neue Kurse (A1, Schrift + 10 Lektionen): **Lettisch** (`lv`: Längestriche, man ir/nav, Lokativ -ā), **Albanisch** (`sq`: nachgestellter Artikel, nachgestellte Possessiva, nuk/s’, Aorist), **Urdu** (`ur`: Nastaliq, Umschrift, -tā/-tī, mere pās, Postpositionen). Flaggen LV/AL/PK, Karten, Banner, Sprachausgabe.
- Inhalte `content/december-2026-i.ts`, Registrierung `20261222160000_december_courses_i.sql` (live). 83 Kurse, 2.563 Einträge.

## Runde 27 – A2 für Koreanisch, Dänisch, Rumänisch, Thai (2026-12-22)
- Je eine A2-Einheit mit 5 Lektionen: **Koreanisch** (-고 싶어요, -고 있어요, -ㄹ 거예요, -아서, -ㄹ 수 있어요), **Dänisch** (Perfekt har/er, Modalverben, fordi/når/da/hvis, Steigerung, Passiv), **Rumänisch** (Futur voi/o să, să-Konjunktiv, îmi place, Steigerung, Imperfekt), **Thai** (อยาก, ได้, กว่า/ที่สุด, เคย, เพราะ/ถ้า).
- Inhalte `content/december-2026-j.ts` (an die Kurse angehängt), Registrierung `20261222170000_december_units_j.sql` (live). 2.583 Einträge.

## Runde 28 – Mazedonisch, Malaiisch, Bengalisch (2026-12-22)
- Neue Kurse (A1, Schrift + 10 Lektionen): **Mazedonisch** (`mk`: drei Artikelformen -от/-ов/-он, ќе/нема да, немам), **Malaiisch** (`ms`: kein „sein“, tidak/bukan, sudah/sedang/akan, ada, di/ke/dari), **Bengalisch** (`bn`: eigene Schrift mit Umschrift, drei Höflichkeitsstufen, না nach dem Verb, আমার আছে, -তে চাই/পারি). Flaggen MK/MY/BD, Karten, Banner, Sprachausgabe.
- Inhalte `content/december-2026-k.ts`, Registrierung `20261222180000_december_courses_k.sql` (live). 86 Kurse, 2.616 Einträge.

## Runde 29 – Georgisch, Armenisch, Aserbaidschanisch (2026-12-22)
- Neue Kurse (A1, Schrift + 10 Lektionen, Umschrift bei Georgisch/Armenisch): **Georgisch** (`ka`: Mkhedruli, Ejektive, Endungen -ში/-დან, მაქვს/მყავს, მინდა), **Armenisch** (`hy`: eigenes Alphabet, ՞ auf der betonten Silbe, -ում եմ, չ-Verneinung, -ս/-դ), **Aserbaidschanisch** (`az`: Vokalharmonie, „sein“ als Endung, -da/-dan, var/yoxdur, Vergangenheit -dı). Flaggen GE/AM/AZ, Karten, Banner, Sprachausgabe.
- Inhalte `content/december-2026-l.ts`, Registrierung `20261222190000_december_courses_l.sql` (live). 89 Kurse, 2.649 Einträge.

## Runde 30 – Kasachisch, Usbekisch, Esperanto (2026-12-22)
- Neue Kurse (A1, Schrift + 10 Lektionen): **Kasachisch** (`kk`: kyrillisch, Vokalharmonie, „sein“ als Endung, бар/жоқ, емес), **Usbekisch** (`uz`: lateinisch, Endungen ohne Vokalharmonie, bor/yo‘q, -yap-), **Esperanto** (`eo`: Endungen -o/-a/-e/-j/-n, -as/-is/-os, Wortbildung mal-/-ej-/-ist-, Tabelle ki-/ti-/ĉi-/neni-). Flaggen KZ/UZ/Esperanto-Flagge, Karten, Banner, Sprachausgabe.
- Inhalte `content/december-2026-m.ts`, Registrierung `20261222200000_december_courses_m.sql` (live). 92 Kurse, 2.682 Einträge.

### Runde 31 (22.12.2026)
- A2 Einheiten für Vietnamesisch, Hindi, Hebräisch und Persisch (je 5 Lektionen plus A2 Prüfung, `december-2026-n.ts`), Migration `20261222210000_december_units_n.sql`.

### Runde 32 (22.12.2026)
- Neue Kurse Mongolisch (mn), Amharisch (am, Ge’ez-Schrift) und Kirgisisch (ky) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-o.ts`), Migration `20261222220000_december_courses_o.sql`.

### Runde 33 (22.12.2026)
- Neue Kurse Tadschikisch (tg), Nepali (ne) und Yoruba (yo) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-p.ts`), Migration `20261222230000_december_courses_p.sql`.

### Runde 34 (22.12.2026)
- Neue Kurse Galicisch (gl, regional), Maltesisch (mt) und Afrikaans (af) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-q.ts`), Migration `20261223000000_december_courses_q.sql`. Damit über 100 Kurse.

### Runde 35 (22.12.2026)
- Neue Kurse Luxemburgisch (lb), Zulu (zu) und Belarussisch (be) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-r.ts`), Migration `20261223010000_december_courses_r.sql`.

### Runde 36 (22.12.2026)
- Neue Kurse Westfriesisch (fy, regional), Färöisch (fo) und Hausa (ha) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-s.ts`), Migration `20261223020000_december_courses_s.sql`.

### Runde 37 (22.12.2026)
- Neue Kurse Somali (so), Xhosa (xh) und Madagassisch (mg) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-t.ts`), Migration `20261223030000_december_courses_t.sql`.

### Runde 38 (22.12.2026)
- Neue Kurse Javanisch (jv), Cebuano (ceb) und Kinyarwanda (rw) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-u.ts`), Migration `20261223040000_december_courses_u.sql`.

### Runde 39 (22.12.2026)
- Neue Kurse Igbo (ig), Sesotho (st) und Shona (sn) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-v.ts`), Migration `20261223050000_december_courses_v.sql`.

### Runde 40 (22.12.2026)
- Neue Kurse Oromo (om), Setswana (tn) und Wolof (wo) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung (`december-2026-w.ts`), Migration `20261223060000_december_courses_w.sql`.

### Runden 41 und 42 (22.12.2026, gebündelt ausgeliefert)
- Neue Kurse Haitianisch (ht), Samoanisch (sm), Lingala (ln) (`december-2026-x.ts`) sowie Twi (tw), Tok Pisin (tpi), Fidschi (fj) (`december-2026-y.ts`) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung. Migrationen `20261223070000_december_courses_x.sql` und `20261223080000_december_courses_y.sql`.
- Wegen des Vercel-Deployment-Limits werden ab jetzt mehrere Runden pro Push ausgeliefert; `vercel.json` baut nur noch `main`.

### Runden 43 und 44 (22.12.2026, gebündelt ausgeliefert)
- Neue Kurse Ilokano (ilo), Bambara (bm), Tongaisch (to) (`december-2026-z.ts`) sowie Chichewa (ny), Luganda (lg), Tetum (tet) (`december-2026-aa.ts`) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung. Migrationen `20261223090000_december_courses_z.sql` und `20261223100000_december_courses_aa.sql`.

### Runden 45 und 46 (22.12.2026, gebündelt ausgeliefert)
- Neue Kurse Sundanesisch (su), Kirundi (rn), Ewe (ee) (`december-2026-ab.ts`) sowie Tatarisch (tt, regional), Xitsonga (ts), Ladino (lad, regional) (`december-2026-ac.ts`) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung. Migrationen `20261223110000_december_courses_ab.sql` und `20261223120000_december_courses_ac.sql`.

### Runden 47 und 48 (22.12.2026, gebündelt ausgeliefert)
- Neue Kurse Turkmenisch (tk), Baschkirisch (ba, regional), Sepedi (nso) (`december-2026-ad.ts`) sowie Kurdisch Kurmandschi (ku, neutrales Sonnensymbol statt Flagge), Sizilianisch (scn, regional), Venezianisch (vec, regional) (`december-2026-ae.ts`) ab A1. Migrationen `20261223130000_december_courses_ad.sql` und `20261223140000_december_courses_ae.sql`.

### Runden 49 und 50 (23.12.2026, gebündelt ausgeliefert)
- Neue Kurse Marathi (mr), Punjabi (pa, Gurmukhi), Tamil (ta) (`december-2026-af.ts`) sowie Gujarati (gu), Telugu (te), Kannada (kn) (`december-2026-ag.ts`) ab A1, je Alphabet plus 10 Lektionen und A1 Prüfung. Migrationen `20261223150000_december_courses_af.sql` und `20261223160000_december_courses_ag.sql`.

### Runden 51 und 52 (23.12.2026, gebündelt ausgeliefert)
- Neue Kurse Malayalam (ml), Hiligaynon (hil), Siswati (ss) (`december-2026-ah.ts`) sowie Laotisch (lo), Khmer (km), Birmanisch (my) (`december-2026-ai.ts`) ab A1. Migrationen `20261223170000_december_courses_ah.sql` und `20261223180000_december_courses_ai.sql`. Laos-Flagge unter eigenem Schlüssel `lao`, weil `la` schon für Latein vergeben ist.

### Runden 53 und 54 (Dezember 2026)
- Neue A1-Kurse Singhalesisch (si), Oriya (or) und Assamesisch (as), jeweils mit eigener Schriftlektion, 10 Lektionen in 2 Einheiten und Abschlusstest.
- Neue A1-Kurse Papiamento (pap), Bislama (bi) und Scots (sco, regional mit Saltire-Flagge `sct`).
- Flaggen Sri Lanka (`lk`), Curaçao (`cw`) und Vanuatu (`vut`, da `bi` schon Burundi ist) ergänzt.
- Migrationen `20261223190000_december_courses_aj` und `20261223200000_december_courses_ak` live angewendet. Stand: 161 Kurse, 3461 Einträge, 15305 Übungen.

### Runden 55 und 56 (Dezember 2026)
- Neue A1-Kurse Toki Pona (tok, eigenes neutrales Emblem), Tahitianisch (ty) und Aymara (ay).
- Neue A1-Kurse Interlingua (ia, Emblem `ina`), Chamorro (`cha`, nicht `ch`, damit keine Verwechslung mit der Schweizer Flagge entsteht) und Plautdietsch (pdt, regional).
- Toki Pona hat nur 14 Buchstaben; die Schriftlektion ergänzt Silben-, Betonungs- und Namensregeln, damit der Alphabettest (mehr als 15 Zeilen) greift.
- Migrationen `20261223210000_december_courses_al` und `20261223220000_december_courses_am` live. Stand: 167 Kurse, 3527 Einträge, 15545 Übungen.

### Runden 57 und 58 (Dezember 2026)
- Neue A1-Kurse Kurdisch Sorani (ckb, teilt das neutrale Sonnenemblem mit Kurmandschi), Paschtu (ps, neutrales Bergemblem `pus`) und Uigurisch (ug, neutrales Emblem `uig`). Alle drei mit eigener Schriftlektion in arabisch basierter Schrift.
- A2-Einheiten (Uhrzeit, Vorlieben, können und müssen, Reisen, beim Arzt) für Swahili, Tagalog und Malaiisch (`december-2026-ao.ts`).
- Migrationen `20261223230000_december_courses_an` und `20261224000000_december_units_ao` live. Stand: 170 Kurse, 3575 Einträge, 15725 Übungen.

### Runden 59 und 60 (Dezember 2026)
- A2-Einheiten (Uhrzeit, Vorlieben, können und müssen, Reisen, beim Arzt) für Finnisch, Ungarisch und Bulgarisch (`december-2026-ap.ts`) sowie Slowenisch, Estnisch und Albanisch (`december-2026-aq.ts`).
- Migrationen `20261224010000_december_units_ap` und `20261224020000_december_units_aq` live. Stand: 170 Kurse, 3605 Einträge, 15845 Übungen.

### Runden 61 und 62 (Dezember 2026)
- A2-Einheiten (Uhrzeit, Vorlieben, können und müssen, Reisen, beim Arzt) für Afrikaans, Isländisch und Mazedonisch (`december-2026-ar.ts`) sowie Aserbaidschanisch, Kasachisch und Usbekisch (`december-2026-as.ts`).
- Migrationen `20261224030000_december_units_ar` und `20261224040000_december_units_as` live. Stand: 170 Kurse, 3635 Einträge, 15965 Übungen.

### Runden 63 und 64 (Dezember 2026)
- A2-Einheiten für Urdu, Bengalisch und Nepali (`december-2026-at.ts`: Verlaufsform, Vergangenheit, Zukunft, Vorlieben, beim Arzt bzw. Uhrzeit, können und müssen, Reisen) sowie Litauisch, Lettisch und Belarussisch (`december-2026-au.ts`).
- Migrationen `20261224050000_december_units_at` und `20261224060000_december_units_au` live. Stand: 170 Kurse, 3665 Einträge, 16085 Übungen.

### Runden 65 und 66 (Dezember 2026)
- A2-Einheiten (Uhrzeit, Vorlieben, können und müssen, Reisen, beim Arzt) für Esperanto, Luxemburgisch und Galicisch (`december-2026-av.ts`) sowie Haitianisch, Westfriesisch und Maltesisch (`december-2026-aw.ts`).
- Migrationen `20261224070000_december_units_av` und `20261224080000_december_units_aw` live. Stand: 170 Kurse, 3695 Einträge, 16205 Übungen.

### Runden 67 und 68 (Dezember 2026)
- A2-Einheiten (Uhrzeit, Vorlieben, können und müssen, Reisen, beim Arzt) für Panjabi, Gujarati und Marathi (`december-2026-ax.ts`) sowie Tadschikisch, Kirgisisch und Mongolisch (`december-2026-ay.ts`).
- Migrationen `20261224090000_december_units_ax` und `20261224100000_december_units_ay` live. Stand: 170 Kurse, 3725 Einträge, 16325 Übungen.

### Runde 69 (Dezember 2026)
- A2-Einheiten (Uhrzeit, Vorlieben, können und müssen, Reisen, beim Arzt) für Tamil, Telugu und Kannada (`december-2026-az.ts`).
- Migration `20261224110000_december_units_az` live. Stand: 170 Kurse, 3740 Einträge, 16385 Übungen.

### Runden 70 und 71 (Dezember 2026)
- A2-Einheiten für Georgisch, Armenisch (Uhrzeit, Vergangenheit, Vorlieben, Reisen, Arzt) und Amharisch (äthiopische Uhrzeit, Vorlieben, können und müssen, Reisen, Arzt) in `december-2026-ba.ts`.
- Neue A1-Kurse Hmong (hmn, neutrales Emblem), Sranan Tongo (srn, Flagge `sur`) und Morisien (mfe) in `december-2026-bb.ts`.
- Neues Hilfsskript `tools/wire_a2.py` (außerhalb des Repos) hängt A2-Einheiten an und schreibt die Migration mit expliziten IDs.
- Migrationen `20261224120000_december_units_ba` und `20261224130000_december_courses_bb` live. Stand: 173 Kurse, 3788 Einträge, 16565 Übungen.

### Runden 72 und 73 (Dezember 2026)
- A2-Einheiten für Zulu, Xhosa (Zukunft, Vorlieben, können und müssen, Reisen, Arzt) und Malagasy (Uhrzeit, Vorlieben, können und müssen, Reisen, Arzt) in `december-2026-bc.ts`.
- Neue A1-Kurse Nigerian Pidgin (pcm), Krio (kri, Flagge `sle`) und Kapverdisches Kreol (kea, ALUPEC-Schreibung) in `december-2026-bd.ts`.
- Migrationen `20261224140000_december_units_bc` und `20261224150000_december_courses_bd` live. Stand: 176 Kurse, 3836 Einträge, 16745 Übungen.

### Runden 74 und 75 (Dezember 2026)
- Erste B1-Einheiten für Kurse, die bisher bei A2 endeten: Koreanisch, Ukrainisch, Rumänisch (`december-2026-be.ts`) sowie Tschechisch, Dänisch, Vietnamesisch (`december-2026-bf.ts`). Themen: Konditional bzw. wenn-Sätze, Relativsätze, Satzverbindungen, Bewegungsverben bzw. Reflexiva und Passiv, Superlative bzw. indirekte Rede.
- Neues Hilfsskript `tools/wire_unit.py` (außerhalb des Repos) hängt eine Einheit an das Kursende an (Stufe und Startnummer frei).
- Migrationen `20261224160000_december_units_be` und `20261224170000_december_units_bf` live. Stand: 176 Kurse, 3866 Einträge, 16865 Übungen.

### Runden 76 und 77 (Dezember 2026)
- B1-Einheiten für Hindi (wenn-Sätze, जो … वह, zusammengesetzte Verben, Gewohnheitsvergangenheit, कि-Sätze), Persisch (Perfekt, Verlaufsvergangenheit, irreale Bedingungen, که-Relativsätze, indirekte Rede) und Thai (ถูก-Passiv, ที่-Relativsätze, ให้, Wahrscheinlichkeit, ว่า) in `december-2026-bg.ts`.
- Neue A1-Kurse Kantonesisch (yue, Jyutping, neutrales Emblem), Romani (rom, Roma-Flagge) und Seychellen-Kreol (crs, Flagge `syc`) in `december-2026-bh.ts`.
- Migrationen `20261224180000_december_units_bg` und `20261224190000_december_courses_bh` live. Stand: 179 Kurse, 3914 Einträge, 17045 Übungen.

### Runden 78 und 79 (Dezember 2026)
- B1-Einheiten für Hebräisch, Finnisch, Ungarisch (`december-2026-bi.ts`) sowie Swahili, Tagalog, Malaiisch (`december-2026-bj.ts`). Themen: Konditional bzw. wenn-Sätze, Relativsätze, Satzverbindungen, Passiv bzw. Verbpräfixe und Fokus, Superlative bzw. „gerade eben“.
- Migrationen `20261224200000_december_units_bi` und `20261224210000_december_units_bj` live. Stand: 179 Kurse, 3944 Einträge, 17165 Übungen.

### Runden 80 und 81 (Dezember 2026)
- B1-Einheiten für Bulgarisch (Konditional, който, Satzverbindungen, Aspekt, Superlative), Slowenisch (Konditional, ki, Satzverbindungen, Dual, Superlative) und Estnisch (Konditional, kes/mis, unpersönliches Passiv, Satzverbindungen, Superlative) in `december-2026-bk.ts`.
- Neue A1-Kurse Jamaikanisches Patois (jam), Hawaii-Pidgin (hwc, regional) und Taiwanisch (nan, POJ-Umschrift, neutrales Emblem) in `december-2026-bl.ts`.
- Migrationen `20261224220000_december_units_bk` und `20261224230000_december_courses_bl` live. Stand: 182 Kurse, 3992 Einträge, 17345 Übungen.

### Runden 82 und 83 (Dezember 2026)
- B1-Einheiten für Albanisch, Afrikaans, Isländisch (`december-2026-bm.ts`) sowie Mazedonisch, Litauisch, Lettisch (`december-2026-bn.ts`). Themen: Konditional, Relativsätze, Satzverbindungen, Imperfekt bzw. Passiv, unpersönliche Verben, Perfekt mit Hörensagen-Lesart, Bewegungsverben, Superlative.
- Migrationen `20261225000000_december_units_bm` und `20261225010000_december_units_bn` live. Stand: 182 Kurse, 4022 Einträge, 17465 Übungen.

### Runden 84 und 85 (Dezember 2026)
- B1-Einheiten für Aserbaidschanisch, Kasachisch, Usbekisch (`december-2026-bo.ts`): Konditional, Partizipien statt Relativsätzen, Satzverbindungen, weitere Vergangenheitsformen, Superlative.
- Neue A1-Kurse Ido (io), Interslawisch (isv) und Krimtatarisch (crh, regional, gefährdete Sprache) in `december-2026-bp.ts`, jeweils mit neutralem Emblem.
- Migrationen `20261225020000_december_units_bo` und `20261225030000_december_courses_bp` live. Stand: 185 Kurse, 4070 Einträge, 17645 Übungen.

### Runden 86 und 87 (Dezember 2026)
- B1-Einheiten für Urdu, Bengalisch, Nepali (`december-2026-bq.ts`): Bedingungssätze, Relativsätze bzw. Partizipien, Satzverbindungen, zusammengesetzte Verben bzw. Gewohnheitsvergangenheit, indirekte Rede.
- B1-Einheiten für Esperanto, Luxemburgisch, Galicisch (`december-2026-br.ts`): Konditional, Relativsätze, Satzverbindungen, Passiv bzw. Partizipien und Vergangenheitsformen, Superlative.
- Migrationen `20261225040000_december_units_bq` und `20261225050000_december_units_br` live. Stand: 185 Kurse, 4100 Einträge, 17765 Übungen.

### Runden 88 und 89 (Dezember 2026)
- B1-Einheiten für Georgisch, Armenisch, Amharisch (`december-2026-bs.ts`) sowie Haitianisch, Westfriesisch, Maltesisch (`december-2026-bt.ts`). Themen: Konditional bzw. irreale Bedingungen, Relativsätze, Satzverbindungen, Präverbien bzw. Perfekt und Gewohnheitsvergangenheit, Passiv bzw. kombinierte Zeitpartikeln, Superlative.
- Migrationen `20261225060000_december_units_bs` und `20261225070000_december_units_bt` live. Stand: 185 Kurse, 4130 Einträge, 17885 Übungen.

### Runden 90 und 91 (Dezember 2026)
- B1-Einheiten für Panjabi, Gujarati, Marathi (`december-2026-bu.ts`): Bedingungssätze, Relativsätze (gepaarte Pronomen bzw. Partizipien), Satzverbindungen, Gewohnheitsvergangenheit, indirekte Rede.
- B1-Einheiten für Zulu, Xhosa, Malagasy (`december-2026-bv.ts`): Bedingungen, Relativsätze, Satzverbindungen, Passiv, Vergleiche bzw. Superlative.
- Migrationen `20261225080000_december_units_bu` und `20261225090000_december_units_bv` live. Stand: 185 Kurse, 4160 Einträge, 18005 Übungen.

### Runden 92 und 93 (Dezember 2026)
- B1-Einheiten für Tadschikisch, Kirgisisch, Mongolisch (`december-2026-bw.ts`): Bedingungen, Relativsätze bzw. Partizipien, Satzverbindungen, Vergangenheitsformen, Superlative.
- B1-Einheiten für Tamil, Telugu, Kannada (`december-2026-bx.ts`): Bedingungen, Relativpartizipien, Satzverbindungen, Perfekt und Gewohnheitsvergangenheit, Vergleiche.
- Migrationen `20261225100000_december_units_bw` und `20261225110000_december_units_bx` live. Stand: 185 Kurse, 4190 Einträge, 18125 Übungen.

### Runden 94 und 95 (Dezember 2026)
- A2-Einheiten für Yoruba, Hausa, Somali (`december-2026-by.ts`) sowie Cebuano, Javanisch, Igbo (`december-2026-bz.ts`): Zukunft, wollen/können/müssen, Beschreiben, Bitten und Verbote, Uhrzeit und Alltagsroutinen.
- Migrationen `20261225120000_december_units_by` und `20261225130000_december_units_bz` live. Stand: 185 Kurse, 4220 Einträge, 18245 Übungen.

### Runden 96 und 97 (Dezember 2026)
- A2-Einheiten für Kinyarwanda, Lingala, Malayalam (`december-2026-ca.ts`) sowie Khmer, Birmanisch, Singhalesisch (`december-2026-cb.ts`). Ziel: alle 79 bisher reinen A1-Kurse bekommen eine A2-Einheit.
- Migrationen `20261225140000_december_units_ca` und `20261225150000_december_units_cb` live. Stand: 185 Kurse, 4250 Einträge, 18365 Übungen.

### Runden 98 und 99 (Dezember 2026)
- A2-Einheiten für Sesotho, Setswana, Sepedi (`december-2026-cc.ts`) sowie Shona, Chichewa, Luganda (`december-2026-cd.ts`).
- Migrationen `20261225160000_december_units_cc` und `20261225170000_december_units_cd` live.

### Runden 100 und 101 (Dezember 2026)
- A2-Einheiten für Kirundi, Swati, Tsonga (`december-2026-ce.ts`) sowie Oromo, Wolof, Ewe (`december-2026-cf.ts`).
- Migrationen `20261225180000_december_units_ce` und `20261225190000_december_units_cf` live.

### Runden 102 und 103 (Dezember 2026)
- A2-Einheiten für Naija, Krio, Patwa (`december-2026-cg.ts`) sowie Tok Pisin, Bislama, Sranan Tongo (`december-2026-ch.ts`): wollen/können/müssen, Beschreiben, Bitten, Uhrzeit und Routinen, Vergleiche (Zukunft war schon in A1).
- Migrationen `20261225200000_december_units_cg` und `20261225210000_december_units_ch` live.

### Runden 104 und 105 (Dezember 2026)
- A2-Einheiten für Morisien, Seselwa, Kabuverdianu (`december-2026-ci.ts`) sowie Papiamentu, Hawaiʻi Pidgin, Toki Pona (`december-2026-cj.ts`).
- Migrationen `20261225220000_december_units_ci` und `20261225230000_december_units_cj` live.

### Runden 106 und 107 (Dezember 2026)
- A2-Einheiten für Ido, Interlingua, Interslawisch (`december-2026-ck.ts`) sowie Scots, Sizilianisch, Venezianisch (`december-2026-cl.ts`).
- Migrationen `20261226000000_december_units_ck` und `20261226010000_december_units_cl` live.

### Runden 108 und 109 (Dezember 2026)
- A2-Einheiten für Tatarisch, Baschkirisch, Turkmenisch (`december-2026-cm.ts`) sowie Krimtatarisch, Uigurisch, Färöisch (`december-2026-cn.ts`).
- Migrationen `20261226020000_december_units_cm` und `20261226030000_december_units_cn` live.

### Runden 110 und 111 (Dezember 2026)
- A2-Einheiten für Samoanisch, Tongaisch, Fidschi (`december-2026-co.ts`) sowie Tahitianisch, Chamorro, Tetum (`december-2026-cp.ts`).
- Migrationen `20261226040000_december_units_co` und `20261226050000_december_units_cp` live.

### Runden 112 und 113 (Dezember 2026)
- A2-Einheiten für Ilokano, Hiligaynon, Sundanesisch (`december-2026-cq.ts`) sowie Twi, Bambara, Aymara (`december-2026-cr.ts`).
- Migrationen `20261226060000_december_units_cq` und `20261226070000_december_units_cr` live.

### Runden 114 bis 117 (Dezember 2026)
- A2-Einheiten für Kurmandschi, Sorani, Paschtu (`december-2026-cs.ts`), Oriya, Assamesisch, Laotisch (`december-2026-ct.ts`), Ladino, Plautdietsch, Romani (`december-2026-cu.ts`) sowie Hmong, Kantonesisch, Taiwanisch (`december-2026-cv.ts`). Damit haben alle vollen A1-Kurse eine A2-Einheit.
- Migrationen `20261226080000` bis `20261226110000` (`december_units_cs` … `cv`) live.

### Runden 118 bis 142 (Dezember 2026): B1 für alle vollen Kurse
- B1-Einheiten (Bedingungen, Relativsätze, Satzverbindungen, Gewohnheit und Erfahrung, indirekte Rede) für 73 Kurse: Belarussisch, Yoruba, Hausa, Somali, Javanisch, Cebuano, Igbo, Kinyarwanda, Lingala, Malayalam, Khmer, Birmanisch, Singhalesisch, Oriya, Assamesisch, Sesotho, Setswana, Sepedi, Shona, Chichewa, Luganda, Kirundi, Swati, Tsonga, Oromo, Wolof, Ewe, Naija, Krio, Patwa, Tok Pisin, Bislama, Sranan, Morisien, Seselwa, Kabuverdianu, Papiamentu, Pidgin, Toki Pona, Ido, Interlingua, Interslawisch, Scots, Sizilianisch, Venezianisch, Tatarisch, Baschkirisch, Turkmenisch, Krimtatarisch, Uigurisch, Färöisch, Kurmandschi, Sorani, Paschtu, Laotisch, Hmong, Kantonesisch, Taiwanisch, Ladino, Romani, Samoanisch, Tongaisch, Fidschi, Tahitianisch, Chamorro, Tetum, Ilokano, Hiligaynon, Sundanesisch, Twi, Bambara, Aymara, Plautdietsch (`december-2026-cw.ts` bis `december-2026-du.ts`).
- Migrationen `20261226120000_december_units_cw` bis `20261227120000_december_units_du` live.
- `lesson-guide.ts`: Zusatzbeispiele auch aus Auswahlfragen der Form „English phrase:“ → Satz.
- Bewusst nicht erweitert: die 12 Kurse in `limitedLevelCourses` (sehr wenig Lehrmaterial, enden absichtlich bei A1/A2) sowie Walser und der Dialektüberblick `de-dia`.
- Stand: 185 Kurse, 4915 Einträge, 21025 Übungen.

### Runde 143 (Dezember 2026): A2 und B1 auch für die kleinen Kurse
- Auf Wunsch des Nutzers jetzt doch erweitert: Ladinisch, Walserdeutsch, Frankoprovenzalisch, Nordfriesisch, Kaschubisch, Schlesisch, Nordsamisch, Livisch, Nahuatl, Ainu, Cherokee, Kornisch und Manx bekommen je eine A2- und eine B1-Einheit (5 + 5 Lektionen), der Dialektüberblick `de-dia` eine B1-Einheit (5 Lektionen).
- Inhalte in `content/levels-alps.ts`, `levels-north.ts`, `levels-world.ts`; angehängt über `withLevelUnits` (`content/small-languages-levels.ts`) in `catalog.ts`.
- `limitedLevelCourses` ist jetzt leer, der Kartenhinweis erscheint damit nicht mehr (Code bleibt für künftige Fälle).
- Livisch und Cherokee: wegen sehr wenig Material eher erklärend (wie die Sprache funktioniert, Wortvergleiche, Kultur) statt frei gebildeter Sätze.
- Migration `20261228120000_limited_courses_a2_b1` live.
- Stand: 185 Kurse, 5050 Einträge, 21565 Übungen.

### Ab Runde 144 (Dezember 2026): B2, C1, C2 für die großen Standardsprachen
- Ziel: alle Standardsprachen mit genug Lehrmaterial bis C2 (je 5 Lektionen pro Stufe plus Prüfung). Kreolsprachen, Toki Pona, Dialekte und sehr kleine Sprachen bleiben bei B1.
- Aufbau: `content/upper-levels.ts` sammelt die Pakete (`upper-nordic.ts`, `upper-central.ts`, …), eingehängt in `catalog.ts` über `upperUnits`. Lektions-IDs `<kurs>-b2-1` … `<kurs>-c2-5`, Prüfungen `<kurs>-exam-B2/C1/C2`. Migration pro Paket mit `/home/claude/tools/upper_mig.py`.
- Paket 1: Niederländisch, Schwedisch, Norwegisch, Dänisch (B2 bis C2). Paket 2: Tschechisch, Ukrainisch, Rumänisch (B2 bis C2), Slowakisch (C2). Paket 3: Griechisch, Türkisch, Ungarisch, Finnisch. Paket 4: Estnisch, Lettisch, Litauisch, Bulgarisch. Paket 5: Japanisch, Chinesisch, Koreanisch, Arabisch. Paket 6: Hebräisch, Persisch, Hindi, Vietnamesisch. Paket 7: Katalanisch, Galicisch, Baskisch, Walisisch. Paket 8: Irisch, Esperanto, Latein, Isländisch. Paket 9: Slowenisch, Mazedonisch, Albanisch, Belarussisch. Paket 10: C1 und C2 für Kroatisch und Indonesisch.
- Alle geplanten Standardsprachen reichen jetzt bis C2 (Stand nach Paket 12). Kleine Sprachen und Dialekte enden bewusst bei B1.
- Paket 13: Kantonesisch, Westfriesisch, Färöisch, Hausa, Yoruba, Zulu, Tatarisch, Kurmandschi, Paschtu, Haitianisch (`upper-b13.ts`, Migration `20261229180000_upper_b13`). Nicht von Muttersprachlern geprüft.
- Paket 12: Georgisch, Armenisch, Aserbaidschanisch, Kasachisch, Usbekisch, Kirgisisch, Tadschikisch, Mongolisch, Urdu, Bengalisch, Punjabi, Marathi, Gujarati, Tamil, Telugu, Kannada, Malayalam, Nepali, Thai, Malaiisch, Tagalog, Amharisch (`upper-b12.ts`, Migration `20261229170000_upper_b12`). Nicht von Muttersprachlern geprüft.
- Paket 11: Afrikaans, Swahili, Luxemburgisch, Maltesisch (`upper-b11.ts`, Migration `20261229160000_upper_b11`).
- Themenraster: B2 Passiv, irreale Vergangenheit, Kontrast, Satzbau; C1 Partikeln, Register, Nominalstil, Partizipien, Redewendungen; C2 alte Formen, Varietäten, falsche Freunde, Literatur, Sprichwörter.

### Gesamtprüfung (25. Dezember 2026)
- Behoben: `extraExamples` zeigte Erklärungen („Letter closing“, „southern dialect“) als Übersetzung an. Filter `LABEL` in `lesson-guide.ts`, abgesichert durch einen Test.
- Behoben: Sprachfehler unter anderem in Ladinisch, Nordsamisch, Ainu, Livisch, Manx, Kornisch, Belarussisch, Katalanisch, Griechisch, Finnisch, Ungarisch, Mazedonisch; Übungen mit Ablenkern aus der eigenen Antwort. Neuer Test für B2 bis C2.
- Expo-Pakete auf den Stand des SDK gebracht, `expo-asset` ergänzt, `npm audit fix` ohne `--force`. Offen: 7 Hinweise in Expo-Abhängigkeiten.
- `private.learn_entries`: alle Lektionen und Prüfungen vorhanden; die zusätzlichen Zeilen sind frühere Ids und bleiben stehen (Fortschritt der Lernenden).
- Erledigt: Kursdaten werden pro Sprache nachgeladen (siehe unten).
- Offen: Prüfung der kleinen Sprachen durch Muttersprachler; 306 Auswahlfragen mit auffällig langer richtiger Antwort.

### Kurse werden einzeln geladen (Dezember 2026)
- Gemeinsames Bündel der Web-App: vorher 10,0 MB (2,65 MB gzip), jetzt rund 2,7 MB roh. Jeder Kurs ist eine eigene Datei mit Lektionen und Wortlisten (7 bis 65 KB komprimiert), geladen beim Öffnen des Kurses und danach offline verfügbar.
- `catalog-core.ts` (Typen, Stufen, Helfer), `catalog.ts` (alles eingebaut: Handy, Tests, Skripte), `catalog.web.ts` (Index plus Nachladen). Metro nimmt im Web automatisch die Dateien mit `.web.ts`.
- `scripts/build-course-data.cjs` erzeugt `features/learn/course-data/` (nicht im Repo). Der Web-Build ruft es selbst auf, `npm run web` auch.
- `ScreenGate` (in `app/_layout.tsx` um jeden Screen) lädt die Kurse, die ein Screen braucht: Parameter `course`, `courseId`, Lektion oder aktiver Kurs. Neue Screens mit anderen Parametern dort ergänzen.
- Wer Daten aus Kursinhalten berechnet und mehrere Kurse braucht: `useCourseContent(ids)` und `version` als Argument weitergeben. Der React Compiler merkt sich sonst das alte Ergebnis.
- Vor dem Laden enthalten Kurse nur Titel, Stufen und Ids (`ex` und `examples` sind leer).

### Faire Antwortoptionen (Dezember 2026)
- `fair-options.ts`: Fällt bei einer Bedeutungsfrage die richtige Antwort durch ihre Länge auf, kommen die falschen Optionen aus ähnlich langen richtigen Antworten desselben Kurses. Dazu 111 Fragen in B2 bis C2 von Hand neu formuliert. Ein Test verhindert neue Fälle ab B2.
- A1 bis B1: 270 weitere Fragen neu formuliert, 24 bleiben bewusst (Grammatikbegriffe, Bildwörter). Ein Test hält die Zahl fest.
- `ship.sh` bricht jetzt auch ab, wenn Smoke- oder Integrationstest scheitern (vorher verdeckte `tail` den Fehler).

### Fehler melden (Dezember 2026)
- `report-problem.tsx`: Knopf „Fehler melden“ direkt nach einer falschen Antwort, bei jeder Antwort in der Zusammenfassung und auf der Grammatikseite der Lektion. Aufgabe, erwartete und eigene Antwort werden mitgeschickt, dazu Art des Fehlers, Vorschlag und „Das ist meine Muttersprache“.
- Tabelle `public.lesson_reports` (Migration `20261230100000_lesson_reports`): nur Einfügen für Lernende, Lesen und Abhaken über `admin_lesson_reports` und `admin_resolve_lesson_report` auf der Seite Insights. Solange die Migration nicht eingespielt ist, landen Meldungen im Feedback-Eingang (`feedback`, Thema „Lesson content“).
- `UncheckedNote`: Hinweis „noch nicht von Muttersprachlern geprüft“ im Kurs und auf der Grammatikseite. Ausnahmen stehen in `establishedCourses`; geprüfte Kurse dort ergänzen.

### Der Weg durch die erste Lektion (30. Dezember 2026)
- Ausgangslage aus den Nutzungsdaten: 68 haben das Onboarding beendet, 32 Konten haben mindestens eine Lektion geschafft, 19 davon genau eine. 14 dieser 19 hörten direkt nach der Alphabet-Seite auf: viel Text, keine Aufgabe, keine Belohnung.
- Alphabet endet jetzt mit einem Quiz aus 5 leichten Fragen (`alphabet-quiz.ts`, 140 Kurse, aus der Buchstabentabelle erzeugt, Englisch fragt nach den Buchstabennamen). Wer die Buchstaben kennt, überspringt es.
- Zuordnen: Start auf beiden Seiten möglich, jedes Paar wird sofort geprüft, ein Ausrutscher zählt nicht als Fehler.
- Erklärkarten beginnen nach „Weiter“ oben. Vorher blieb die Seite an der alten Stelle stehen.
- Bedeutungen in Fragen ohne Aussprachehinweis oder Umschrift (`meaning.ts`), sonst verriet die Antwort sich selbst.
- Ergebnisseite in den ersten zwei Lektionen ohne Hard-Mode-Hinweis und Community-Kacheln.
- Öffentliche Grammatikseiten zeigen denselben Hinweis auf ungeprüfte Kurse wie die App (`established-courses.ts`).
- Prüfen ab Mitte Januar: Anteil der neuen Konten mit `lesson_completed` für die zweite Lektion.

### 126 neue Geschichten (30. Dezember 2026)
- Lücke: 18 große Kurse hatten gar keine Lesetexte, und außer Deutsch hatte kein Kurs Texte für C1 und C2.
- Neu: 126 kurze Geschichten mit 450 Fragen, Übersetzung und Wortschatz in 28 Kursen (`content/shelf-stories.ts`). Türkisch, Schwedisch, Norwegisch, Dänisch, Tschechisch, Finnisch, Ungarisch, Rumänisch, Japanisch, Chinesisch, Koreanisch, Arabisch, Griechisch und Ukrainisch je A1 bis C2.
- Sie hängen am Ende einer Einheit ihrer Stufe (`withShelfStories` in `catalog.ts`) und stehen im Reiter „Geschichten“.
- Migration `20261230200000_shelf_stories.sql`.

### 85 Hördialoge und 20 weitere Geschichten (2. Januar 2027)
- Hördialoge (`content/listening-more.ts`) für 17 Sprachen, die keine hatten: Dänisch, Tschechisch, Finnisch, Ungarisch, Rumänisch, Bulgarisch, Slowakisch, Japanisch, Chinesisch, Koreanisch, Arabisch, Griechisch, Ukrainisch, Hebräisch, Hindi, Vietnamesisch, Persisch. B2 für alle Kurse, die bei B1 endeten, C1 für die acht großen.
- Geschichten für Bulgarisch, Slowakisch, Kroatisch und Katalanisch (A1 bis B2), dazu B2 für Hebräisch, Hindi, Vietnamesisch und Persisch.
- Migration `20270102100000_listening_and_stories.sql`.

### 387 Wortschatzlektionen (2. Januar 2027)
- 20 Kurse hatten keinen Themenwortschatz. Jetzt haben sie je 17 Themen mit 20 Wörtern (Dänisch, Schwedisch, Tschechisch, Slowakisch, Finnisch, Ungarisch, Rumänisch, Türkisch, Katalanisch, Ukrainisch, Bulgarisch, Griechisch, Japanisch, Chinesisch, Koreanisch, Arabisch, Hebräisch, Hindi, Vietnamesisch, Persisch). Niederländisch, Norwegisch, Polnisch, Kroatisch und Indonesisch wurden ergänzt.
- Eine Zeile pro Thema in `src/features/vocabulary/word-tables.ts`. Daraus entstehen Lektion, Vokabeltrainer, Wörter des Tages und öffentliche Seite. Neue Sprache ergänzen: Listen eintragen, IDs `<kurs>-wx<n>` in eine Migration.
- Erste Wörter, Zahlen, Familie, Essen und ähnliche Themen stehen jetzt in A1 statt A2.
- Migration `20270102200000_word_lessons.sql`.

### Umschrift und Beispielsätze (2. Januar 2027)
- Wörter in anderer Schrift zeigen, wie sie klingen: Pinyin (Chinesisch), Revised Romanization (Koreanisch), Hepburn (Japanisch), Lautschrift mit Betonung (Griechisch), einfache Umschrift für Arabisch, Hebräisch, Hindi, Persisch, Ukrainisch, Bulgarisch und Russisch. Daten: `src/features/vocabulary/romanizations.ts`, Anzeige in `VocabWord`, den Wortlektionen und „Wörter des Tages“.
- In Fragen steht nur die Bedeutung (`bareMeaning`), die Umschrift folgt in der Erklärung.
- Jedes Thema aus `word-tables.ts` hat einen Beispielsatz (`theme-examples.ts`, 387 Sätze). Die englische Bedeutung ist für alle Sprachen dieselbe.
- Ein Test meldet neue Wörter ohne Umschrift und Themen ohne Satz.
- Behoben: Beispielsätze und Satzbau-Aufgaben auf Arabisch, Hebräisch, Persisch und Urdu zeigten die Wörter in umgekehrter Reihenfolge (`src/lib/word-row.ts`).

### Wörter, Geschichten und Hördialoge für 49 weitere Sprachen (3. Januar 2027)

- 476 neue Wortschatzlektionen: 22 Sprachen mit 12 Themen (u. a. Afrikaans, Galicisch, Slowenisch, Litauisch, Estnisch, Swahili, Kasachisch, Walisisch, Baskisch), 16 mit anderer Schrift und 8 Themen (u. a. Georgisch, Armenisch, Thailändisch, Bengalisch, Tamil, Urdu, Amharisch, Kantonesisch) und 11 kleinere mit 6 bis 8 Themen (Maltesisch, Latein, Kurdisch, Tadschikisch, Kirgisisch, Tatarisch, Färöisch, Rätoromanisch, Yoruba, Zulu, Hausa).
- Alle Wörter in anderer Schrift haben eine Umschrift. Bengalisch, Thailändisch, Amharisch, Urdu und Kantonesisch von Hand, der Rest nach Regeln.
- 78 Geschichten und 78 Hördialoge (A1, A2, B1) für 26 dieser Sprachen. Fehlt auf dem Gerät eine passende Stimme, steht der Text sichtbar da.
- Diese Sprachen haben noch keine Beispielsätze je Thema (`theme-examples.ts`).
- Kein Muttersprachler hat die Inhalte geprüft; „Fehler melden“ ist in jeder Lektion erreichbar.
- Bewusst ausgelassen: Regional- und Kleinsprachen, deren Wortschatz sich nicht sicher belegen lässt.

### Designkorrekturen Fabio-Witt-Seiten (3. Januar 2027)

- Sprache: Deutsche Browser starten auf Deutsch, alle anderen auf Englisch; die Wahl im Menü gewinnt. Seiten ohne vollständige Übersetzung (nicht in `pages` von `i18n-en-v70.json`) bleiben im Inhalt deutsch und zeigen einen Hinweis.
- Startseite: GrammarBay-Knopf am Handy nicht mehr abgeschnitten, Vorschaubild mit 185 Inseln, „7000+ Lektionen“. `update-course-count.cjs` pflegt auch das Wörterbuch.
- Sprachkurse: Schild „Beliebtest“ vollständig sichtbar, Häkchen in der Pakettabelle ergänzt, Tabelle am Handy ausgeblendet (die Karten zeigen dasselbe).
- SAP-Blog: Schrift mindestens 13 px, dunklere Grautöne, Themen-Chips sauber ausgerichtet.

### Animierte Lektionen und Design (3. Januar 2027)

- Lernkarten: „Die Regel in Aktion“ baut einen Beispielsatz Wort für Wort auf und unterstreicht danach die Wörter der Regel (`rule-play.tsx`). Neues Spiel „Finde die Wörter des Musters“ in rund 4600 Lektionen von 180 Kursen, automatisch aus Muster und Beispielen (`rule-words.ts`, mit Test).
- Übungen: Fragen und Antworten gleiten herein, das Wort springt in die Lücke, richtige Antworten sprühen Funken, beim Satzbau werden falsch gesetzte Wörter rot, ein Balken zeigt, wann es weitergeht.
- Fortschritt: Ein Schiff segelt mit jeder Antwort zur Insel. Im Modus Professional bleibt es ein schlichter Balken.
- App: Startkarte mit Meer und goldenem Knopf, Karten mit leichter Tiefe, bewegte Übergänge zwischen den Inseln, Balken wachsen. Bewegungen stehen in `components/enter.tsx` und bleiben bei „Bewegung reduzieren“ still.
- Fabio-Witt-Seiten: FW-Zeichen statt Pirat (ausser GrammarBay), eine Knopffarbe, am Handy Karten zum Wischen und engere Abstände (`fw-design-v61.css`, Abschnitt v73).
