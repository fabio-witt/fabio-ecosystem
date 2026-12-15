# Top 20 Verbesserungen je Bereich (Stand 15.12.2026)

Legende: ✅ in dieser Nacht umgesetzt · ⏳ offen, kann Claude allein · 🔒 braucht Fabio (Zugang, Geld, Entscheidung)

Datengrundlage GrammarBay (letzte 14 Tage, `app_events`): 55 Personen starten das Onboarding, 48 schließen es ab, **nur 13 öffnen danach eine Lektion**, 15 schließen mindestens eine ab, 2 legen ein Konto an. Der größte Hebel ist also der Schritt vom Lernpfad in die erste Lektion und das Wiederkommen am nächsten Tag.

## 1. GrammarBay App: Aktivierung und Lernen

| # | Verbesserung | Warum | Status |
|---|---|---|---|
| 1 | Karte „Starte deine erste Lektion“ auf dem Lernpfad öffnet die Lektion direkt (vorher nur Scrollen) | 35 von 48 brechen zwischen Onboarding und erster Lektion ab | ✅ |
| 2 | Events `path_viewed` und `first_lesson_cta` | Sehen, ob der Pfad überhaupt erreicht wird und die Karte wirkt | ✅ |
| 3 | Funnel-Kachel im Admin: Onboarding → Pfad → erste Lektion → Tag 1 | Wirkung von 1 und 2 wöchentlich prüfbar | ⏳ |
| 4 | Erste Lektion kürzer (3 bis 4 Aufgaben), danach sofort Erfolgserlebnis | Erste Lektion entscheidet über Tag 1 | ⏳ |
| 5 | Nach der ersten Lektion: Erinnerung für morgen anbieten (Push) | Tag-1-Retention liegt bei rund 5 % | ⏳ |
| 6 | Gastfortschritt nach 2 Lektionen sichern lassen (Konto oder Magic Link) | Nur 2 Konten in 14 Tagen | ⏳ |
| 7 | „Lektion verlassen“-Gründe erfassen (eine Frage, optional) | `lesson_left` zeigt Abbrüche, nicht den Grund | ⏳ |
| 8 | Grammar DNA v2: Fehlerquote je Regel aus `learn_answers` | Daten liegen schon vor | ⏳ |
| 9 | Fokus-Runde mischt fremde Übungen derselben Regel | Kompetenz statt Satz wiederholen | ⏳ |
| 10 | Tagesziel nach der ersten Lektion sichtbar machen | Streak-Mechanik greift erst ab Tag 2 | ⏳ |
| 11 | Leerer Zustand „Wiederholen“ erklärt, wann Fehler wiederkommen | Weniger Verwirrung bei neuen Nutzern | ⏳ |
| 12 | Hörübungen: Wiedergabegeschwindigkeit 0,75x | Wunsch aus Lernprinzipien, wenig Aufwand | ⏳ |
| 13 | Lektionen offline vorladen (PWA-Cache für nächste 3 Lektionen) | Pendler, schlechte Verbindung | ⏳ |
| 14 | Grammar Bridge v1: Vergleichskarten ES/IT/FR/PT für 10 Kernthemen | Alleinstellung gegenüber Duolingo | ⏳ |
| 15 | Fehlerkategorien (Flüchtigkeit/Verständnis) im Fehlertrainer | Gezieltere Wiederholung | ⏳ |
| 16 | KI-Erklärung zu einem Fehler, nur auf Basis geprüfter Regeln, mit Kostenlimit | Grammar Coach | 🔒 Kostenfreigabe |
| 17 | Plus/Stripe aktivieren | Einnahmen | 🔒 Stripe-Schlüssel |
| 18 | E-Mail-Erinnerung an fällige Wiederholungen | Zweiter Kanal neben Push | 🔒 Versanddienst/Domain |
| 19 | App-Store-Fassung (TWA für Android) | Sichtbarkeit im Play Store | 🔒 Entwicklerkonto |
| 20 | Nutzerinterviews mit 5 aktiven Lernenden | Echte Gründe für Abbruch | 🔒 Fabio |

## 2. GrammarBay SEO und öffentliche Inhalte

| # | Verbesserung | Warum | Status |
|---|---|---|---|
| 1 | Meta-Beschreibungen ohne Dubletten | War 198 doppelt, jetzt 0 (Runde 14) | ✅ |
| 2 | Google Search Console und Bing Webmaster verbinden | Ohne Daten keine Priorisierung | 🔒 Fabio |
| 3 | „Jetzt üben“-Knopf auf jeder Grammatikseite mit Deep Link in die passende Lektion | SEO-Besucher in die App holen | ⏳ |
| 4 | Interne Verlinkung Grammatik ↔ Verbseiten ↔ Trainer prüfen und lückenlos machen | Crawl-Tiefe, Verweildauer | ⏳ |
| 5 | FAQ-Strukturdaten auf Artikeln mit Fragen | Rich Results | ⏳ |
| 6 | Top-50 Grammatikseiten inhaltlich vertiefen (Beispiele, typische Fehler) | Dünner Inhalt rankt schlecht | ⏳ |
| 7 | Seiten mit sehr wenig Text erkennen und zusammenlegen oder ergänzen | Thin Content vermeiden | ⏳ |
| 8 | Bildsitemap und OG-Bilder je Sprache | Teilen in Messengern | ⏳ |
| 9 | hreflang zwischen Sprachversionen derselben Regel prüfen | Internationale Suche | ⏳ |
| 10 | `llms.txt` um Trainer, Artikel und EWM-Kurs ergänzen | GEO, KI-Suchmaschinen | ⏳ |
| 11 | Ladezeit der statischen Seiten: Inline-CSS entschlacken | Core Web Vitals | ⏳ |
| 12 | Druckversion/Spickzettel-PDF je Grammatikthema | Backlinks von Lehrkräften | ⏳ |
| 13 | Verbseiten: Konjugationstabellen für weitere 200 Verben | Hohes Suchvolumen | ⏳ |
| 14 | Lernpfad-Seiten für Geflüchtete in weiteren Sprachen (Tigrinya, Somali) | Echter Bedarf, wenig Konkurrenz | ⏳ |
| 15 | Artikel-Hub nach Sprache und Niveau filtern | Nutzerführung | ⏳ |
| 16 | 404-Seite mit Suche und beliebten Seiten | Verlorene Besucher halten | ⏳ |
| 17 | Strukturierte Daten `Quiz` für Trainer | Rich Results | ⏳ |
| 18 | Monatlicher Link-Check aller öffentlichen Seiten in der CI | Kaputte Links früh sehen | ⏳ |
| 19 | Gastbeiträge/Backlinks bei Sprachschulen und Integrationsprojekten | Autorität | 🔒 Fabio |
| 20 | Wettbewerbsvergleich Suchbegriffe (Lingolia, Deutsch-perfekt) | Lücken finden | 🔒 SEO-Tool-Zugang |

## 3. Technik, Qualität und Betrieb

| # | Verbesserung | Warum | Status |
|---|---|---|---|
| 1 | Sprachpakete werden bei Bedarf geladen | Kleineres Start-Bundle (Runde 14) | ✅ |
| 2 | Tracking ohne Sitzung puffern | Events gingen verloren (Runde 14) | ✅ |
| 3 | Live-Domain-Check nach jedem Deploy (HTTP 200 für 20 Schlüsselseiten) | Lehre aus 08.12. | ⏳ |
| 4 | Fehler-Logging im Client mit Rate-Limit nach Supabase | Fehler sehen, bevor Nutzer melden | ⏳ |
| 5 | Supabase Advisors (Sicherheit/Performance) regelmäßig prüfen | RLS-Lücken früh finden | ⏳ |
| 6 | Lighthouse-Lauf in der CI für 5 Seiten | Ladezeit messbar halten | ⏳ |
| 7 | Bundle-Analyse: große Abhängigkeiten finden | `__common` ist 5,8 MB | ⏳ |
| 8 | Bilder in WebP/AVIF | Ladezeit | ⏳ |
| 9 | Alte, nicht mehr verlinkte Dateien im Repo aufräumen (Release-Notes V5x) | Übersicht | ⏳ |
| 10 | `ship.sh` mit Zusammenfassung am Ende (was live ist) | Weniger Rätselraten | ⏳ |
| 11 | Automatische Datenbank-Backups prüfen | Datensicherheit | 🔒 Supabase-Plan |
| 12 | Edge Functions: Timeouts und Fehlerantworten vereinheitlichen | Stabilität | ⏳ |
| 13 | E2E-Test für Onboarding → erste Lektion → Abschluss | Wichtigster Pfad abgesichert | ⏳ |
| 14 | Barrierefreiheit: Kontraste und Screenreader-Labels prüfen | Inklusion, Pflicht für Förderprojekte | ⏳ |
| 15 | Abhängigkeiten aktualisieren (Expo, React Native Web) | Sicherheit | ⏳ |
| 16 | Datenschutz: Events ohne personenbezogene Inhalte dokumentieren | DSG/DSGVO | ⏳ |
| 17 | Rate-Limits für Forum/Chat gegen Spam | Moderationsaufwand | ⏳ |
| 18 | Status-Seite (einfach, statisch) | Vertrauen | ⏳ |
| 19 | Vercel-Analytics oder Plausible | Seitenaufrufe der statischen Seiten | 🔒 Kosten |
| 20 | Zweiter Admin-Zugang/Notfallplan | Ausfallsicherheit | 🔒 Fabio |

## 4. SAP EWM Kurs und Lernpfad Supply Chain Designer

| # | Verbesserung | Warum | Status |
|---|---|---|---|
| 1 | Persönliche Ebene: Startlektion, Lernplan, 90-Tage-Plan, Brückenlektion | Auf Fabios Vorwissen zugeschnitten | ✅ |
| 2 | 23 öffentliche EWM-Lektionen, Abschlusstest mit 16 Fragen, PDFs | Kurs vollständig | ✅ |
| 3 | Lernplan-Tabelle nach Lektionsnummer sortieren | Lesbarkeit | ⏳ |
| 4 | Fortschritt im Lernpfad auch auf dem Handy synchron (Export/Import-Code) | Lernen auf mehreren Geräten | ⏳ |
| 5 | Abschlusszertifikat (PDF) nach bestandenem Test im öffentlichen Kurs | Teilbar auf LinkedIn, Backlinks | ⏳ |
| 6 | Diagramme (Prozessflüsse Wareneingang/Warenausgang) als SVG | Verständnis | ⏳ |
| 7 | Glossar-Seite mit Ankern je Begriff | Direkt verlinkbar | ⏳ |
| 8 | FAQ-Strukturdaten auf der Kursübersicht | Rich Results | ⏳ |
| 9 | Englische Fassung des öffentlichen Kurses | Größere Zielgruppe | ⏳ |
| 10 | Übungsfälle mit Lösung (Mini-Fallstudien je Modul) | Anwenden statt lesen | ⏳ |
| 11 | Karteikarten nach Lektion filtern | Gezielt lernen | ⏳ |
| 12 | Kursseite im SAP-Blog verlinken und umgekehrt | Interne Links | ⏳ |
| 13 | Lektion zu EWM in S/4HANA Cloud Public Edition | Aktuelles Thema | ⏳ |
| 14 | Lektion Stammdaten in EWM (Produkt, Packspezifikation, Lagerplatz-Upload) | Häufige Projektfrage | ⏳ |
| 15 | Spickzettel als einseitiges PDF | Downloadmagnet | ⏳ |
| 16 | Stellenbeschreibung in den privaten Lernpfad einarbeiten | Noch genauer zugeschnitten | 🔒 Text von Fabio |
| 17 | Persönlichen Überblick (verschlüsselt) aktualisieren | Aktueller Stand | 🔒 Passwort |
| 18 | Newsletter-Anmeldung für Kursupdates | Leads für SAP-Beratung | 🔒 Versanddienst |
| 19 | Fachliche Prüfung durch einen zweiten EWM-Berater | Qualität | 🔒 Fabio |
| 20 | Video-Kurzerklärungen je Modul | Andere Lerntypen | 🔒 Fabio |

## 5. Fabio Witt Website und SAP-Beratung

| # | Verbesserung | Warum | Status |
|---|---|---|---|
| 1 | Datenschutz-Links direkt statt über Weiterleitung (44 Links) | Weniger Redirects, sauberer Crawl | ✅ |
| 2 | FAQ-Strukturdaten auf der SAP-FAQ-Seite | Rich Results | ✅ |
| 3 | Person-Strukturdaten auf `/fabio/erfahrung` (Zertifikate, Fähigkeiten) | Wissensgraph, E-E-A-T | ⏳ |
| 4 | Doppelte Inline-Styles (8 bis 10 Blöcke pro Seite) zusammenführen | Ladezeit, Wartbarkeit | ⏳ |
| 5 | Referenzfälle mit Zahlen (anonymisiert) | Vertrauen | 🔒 Fabio |
| 6 | Kontaktformular mit Bestätigungsmail | Leads nicht verlieren | 🔒 Versanddienst |
| 7 | Branchenseiten mit konkreten SAP-Prozessbeispielen ergänzen | Relevanz je Branche | ⏳ |
| 8 | SAP-Glossar mit Ankern und Querverweisen zum EWM-Kurs | Interne Links | ⏳ |
| 9 | Blogartikel zu PP/DS, DDMRP, EWM-Produktionsversorgung | Fabios Kernkompetenz sichtbar | ⏳ |
| 10 | Breadcrumb-Strukturdaten auf Unterseiten | Rich Results | ⏳ |
| 11 | Lebenslauf-PDF aktualisieren (EWM-Kurs als Projekt) | Aktualität | 🔒 Fabio |
| 12 | LinkedIn-Beiträge aus Blogartikeln vorbereiten | Reichweite | ⏳ |
| 13 | Projekt-Check: Ergebnis als PDF zum Mitnehmen | Lead-Qualität | ⏳ |
| 14 | 404-Seite mit Navigation | Verlorene Besucher | ⏳ |
| 15 | Mobile Navigation: Untermenüs per Tastatur bedienbar | Barrierefreiheit | ⏳ |
| 16 | Englische Kurzfassung der SAP-Seiten | Internationale Kunden | ⏳ |
| 17 | Kundenstimmen | Vertrauen | 🔒 Fabio |
| 18 | Terminbuchung (Kalenderlink) | Weniger Hürden | 🔒 Fabio |
| 19 | Download-Center: Readiness-Checkliste aktualisieren | Lead-Magnet | ⏳ |
| 20 | Google Business Profil | Lokale Suche Zürich | 🔒 Fabio |

## 6. Sprachschule (persönliches Sprachcoaching)

| # | Verbesserung | Warum | Status |
|---|---|---|---|
| 1 | Kursfinder-Ergebnis mit passender GrammarBay-Lektion verknüpfen | Brücke App ↔ Coaching | ⏳ |
| 2 | Preise als strukturierte Daten (Offer) | Rich Results | ⏳ |
| 3 | Probestunde als klarer Einstieg | Conversion | 🔒 Fabio (Angebot) |
| 4 | FAQ-Bereich mit echten Fragen und Strukturdaten | Einwände klären | ⏳ |
| 5 | Lehrkraft-Profil mit Sprachen und Methode | Vertrauen | ⏳ |
| 6 | Sprachblog-Artikel mit GrammarBay-Trainern verlinken | Interne Links | ⏳ |
| 7 | Firmenkurs-Seite mit Ablauf und Ergebnis | B2B-Leads | ⏳ |
| 8 | Erfolgsgeschichten | Vertrauen | 🔒 Fabio |
| 9 | Anfrageformular mit Niveau-Einstufung (Link auf Einstufungstest) | Bessere Leads | ⏳ |
| 10 | Seiten auf Englisch für Expats in Zürich | Zielgruppe | ⏳ |
| 11 | Zürichdeutsch-Angebot prominent | Alleinstellung | ⏳ |
| 12 | Lernplan-Vorlage als PDF | Downloadmagnet | ⏳ |
| 13 | Bewertungen auf Google | Lokale Suche | 🔒 Fabio |
| 14 | Gutscheine | Geschenkverkäufe | 🔒 Zahlungsabwicklung |
| 15 | Integrationskurs-Hinweise für Geflüchtete verlinken | Sinnvolle Verbindung zu `/learn-german` | ⏳ |
| 16 | Ladezeit der Startseite (48 KB HTML, 8 Style-Blöcke) | Core Web Vitals | ⏳ |
| 17 | Verfügbarkeiten/Kalender | Weniger Rückfragen | 🔒 Fabio |
| 18 | Breadcrumbs und Strukturdaten auf Blogartikeln | Rich Results | ⏳ |
| 19 | Kontaktweg per WhatsApp/Telegram | Niedrige Hürde | 🔒 Fabio |
| 20 | Stundenpakete für Firmen als PDF-Angebot | B2B | 🔒 Fabio |
