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
