/*
 * Persönliche Ebene des Lernpfads: zugeschnitten auf Fabios Vorwissen
 * (SAP PP, MM, Inventory Management, 3PL, MRP/DDMRP, Signavio, Cloud ALM, SAP Activate,
 * Microsoft Dynamics NAV / Business Central) und auf die Rolle Supply Chain Designer.
 *
 * Alles hier ist privat:
 *   - Lektionen im Modul "mettler-toledo" erscheinen nur im privaten Lernpfad,
 *   - die Brückenlektion im EWM-Modul trägt privateOnly und fehlt im öffentlichen Kurs,
 *   - die "Für dich"-Hinweise stehen in <mt>…</mt> und werden öffentlich entfernt.
 * Grundlage ist nur das öffentliche Profil (/fabio/erfahrung). Keine internen Firmendaten.
 * Hausregel: keine Gedankenstriche.
 */

const BASE = '/fabio/lernpfad';

// ---- Neue Lektionen ----------------------------------------------------------

const deinStart = {
  id: 'dein-start',
  title: 'Dein Startpunkt und dein Lernplan',
  minutes: 10,
  body: `
<p>Dieser Lernpfad ist auf dich zugeschnitten. Du kommst nicht von null: Du bringst mehrere S/4HANA-Projekte in PP, MM und Inventory Management mit, kennst SAP Activate, Signavio und Cloud ALM und hast vor SAP mit Microsoft Dynamics NAV gearbeitet. Neu sind vor allem drei Dinge: SAP EWM in der Tiefe, der Blick aus der Lagerhalle und die Arbeit auf Kundenseite.</p>
<h3>Was du mitbringst und wofür du es brauchst</h3>
<table>
<tr><th>Aufgabe in der Rolle</th><th>Deine Erfahrung</th><th>So setzt du sie ein</th></tr>
<tr><td>Workshops leiten</td><td>Fit-to-Standard Workshops und Show and Tell Sessions mit Key Usern (Baustoffindustrie)</td><td>Lagerworkshops nach demselben Muster: erst SAP-Standard zeigen, dann Abweichungen begründen lassen</td></tr>
<tr><td>Ist- und Soll-Prozesse</td><td>Signavio L3 Prozessmodelle (Baustoffindustrie, Uhrenindustrie)</td><td>Wareneingang, Produktionsversorgung und Versand als L3 modellieren, bevor über Customizing gesprochen wird</td></tr>
<tr><td>Anforderungen und Konzepte</td><td>Functional Design Documents, RICEFW Management, Functional Specifications</td><td>Konzepte des Implementierungspartners prüfen: Ist jede Eigenentwicklung begründet?</td></tr>
<tr><td>Testen und Abnahme</td><td>SIT, UAT, Testskripte, Defect Management in SAP Cloud ALM</td><td>Abnahmekriterien für EWM festlegen, inklusive Etikettendruck, RF-Geräten und Ausnahmen</td></tr>
<tr><td>Partner steuern</td><td>Change Request Management in mehreren Projekten</td><td>Change Requests jetzt als Kosten bewerten, nicht als Umsatz</td></tr>
<tr><td>Bestand und externe Lager</td><td>Inventory Management und 3PL Stream (S/4HANA Public Cloud, Elektrifizierung)</td><td>Die Lieferlogik ist dieselbe wie in EWM; neu ist, dass du die Lagerschritte selbst gestaltest</td></tr>
<tr><td>Produktion versorgen</td><td>PP, MRP, Fertigungsaufträge, DDMRP und Level-3-Support (Halbleiter)</td><td>Dein stärkster Hebel: EWM-Produktionsversorgung und Supermarkt mit PP-Verständnis gestalten</td></tr>
<tr><td>Systemlandschaft</td><td>Public und Private Cloud, Clean Core, LeanIX, BTP</td><td>Die EWM-Variante (embedded oder dezentral) sauber in die S/4-Roadmap einordnen</td></tr>
</table>
<h3>Wo du gezielt aufholst</h3>
<ul>
<li><b>EWM-Tiefe:</b> Lagerstruktur, Lagerprozessarten, Strategien, POSC, Wellen und Lageraufträge. Das ist der Kern dieses Lernpfads.</li>
<li><b>Die Halle:</b> Laufwege, Geräte, Etiketten, Schichtbetrieb. Das lernst du nicht im System, sondern beim Mitlaufen im Lager.</li>
<li><b>Die Kundenseite:</b> Budget, Betrieb nach dem Go-live, Abhängigkeit vom Partner. Siehe Lektion Rolle und deine ersten 90 Tage.</li>
<li><b>METTLER TOLEDO selbst:</b> Produktlinien, Varianten, Serialnummern und das globale SAP-Template.</li>
</ul>
<h3>Dein Lernplan</h3>
<p>Die Lektionen sind nach deinem Vorwissen sortiert. <b>Fokus</b> heißt gründlich lesen und Quiz machen, <b>kurz wiederholen</b> heißt mit Blick auf EWM lesen, <b>überfliegen</b> heißt: kennst du, nur Begriffe und Merksätze mitnehmen.</p>
{{PLAN}}
<div class="tip du"><b>Für dich:</b> Wenn du nur eine Woche Zeit hast, lies die Fokus-Lektionen im EWM-Modul in der angegebenen Reihenfolge und mach am Ende den Abschlusstest. Ab zwölf von sechzehn Punkten bist du gesprächsfähig mit jedem Implementierungspartner.</div>
`,
  mc: [
    ['Wo liegt laut deinem Profil dein stärkster Hebel im EWM-Projekt?', ['Fördertechnik und SPS', 'Produktionsversorgung mit PP-Verständnis', 'Yard Management'], 1, 'PP, Fertigungsaufträge und DDMRP sind deine Stärken; genau dort setzt die EWM-Produktionsversorgung an.'],
  ],
};

const ersteTage = {
  id: 'erste-90-tage',
  title: 'Deine ersten 90 Tage',
  minutes: 10,
  body: `
<p>Auf Kundenseite misst man dich nicht an Konzepten, sondern daran, ob du das Lager und die Menschen verstehst. Ein Plan für die ersten drei Monate, abgestimmt auf das, was du schon kannst.</p>
<h3>Monat 1: verstehen</h3>
<ul>
<li><b>Mitlaufen:</b> Je eine Schicht im Wareneingang, in der Kommissionierung für die Produktion und im Versand. Notiere jeden Medienbruch: Zettel, Excel, doppelte Eingaben.</li>
<li><b>Landschaft klären:</b> ERP-Release (ECC oder S/4HANA), heutige Lagerlösung (IM, WM, dezentrales EWM oder Fremdsystem), MES, Fördertechnik, Drucker und Handscanner.</li>
<li><b>Menschen kennenlernen:</b> Lagerleitung, Produktionsplanung, Qualität, IT, Key User und der Ansprechpartner beim Implementierungspartner. Eine einfache {{Stakeholder-Übersicht|stakeholder map}} reicht.</li>
<li><b>Template verstehen:</b> Gibt es eine globale SAP-Vorlage? Was ist fest vorgegeben, was darf ein Standort selbst entscheiden?</li>
</ul>
<h3>Monat 2: messen und modellieren</h3>
<ul>
<li>Ist-Prozesse als Signavio L3 Modelle, abgestimmt mit den Key Usern. Das ist dein Heimspiel.</li>
<li>Die wichtigsten Kennzahlen mit echten Zahlen: Durchlaufzeit Wareneingang, Kommissionierleistung, Bestandsgenauigkeit, Fehlteile an der Linie (siehe Lektion Lager, Bestand und Kennzahlen).</li>
<li>Eine Liste der Ausnahmen mit Häufigkeit: Retouren, Fehlmengen, Eilaufträge, Sperrbestand. Hier entscheidet sich später das Projekt.</li>
</ul>
<h3>Monat 3: Zielbild vorschlagen</h3>
<ul>
<li>Soll-Prozesse gegen den EWM-Standard, Abweichungen mit Begründung.</li>
<li>Eine erste {{Roadmap|roadmap}} mit Abhängigkeiten zur S/4-Planung.</li>
<li>Eine {{Entscheidungsvorlage|decision paper}} für den {{Lenkungsausschuss|steering committee}}: Variante, grober Aufwand, Nutzen, Risiken.</li>
</ul>
<h3>Fragen, die du in den ersten Wochen stellen solltest</h3>
<ul>
<li>Welche Produktlinien werden hier gefertigt, und wie viele aktive Materialnummern liegen im Lager?</li>
<li>Wird mit Chargen, Serialnummern oder beidem gearbeitet, und ab welchem Schritt?</li>
<li>Wie wird die Montage heute versorgt: Kommissionierung pro Auftrag, Kanban oder Supermarkt?</li>
<li>Welche Probleme haben die Lagermitarbeiter selbst? Sie kennen die Ausnahmen besser als jedes Konzept.</li>
<li>Was ist beim letzten Projekt am Standort schiefgelaufen?</li>
</ul>
<div class="tip du"><b>Für dich:</b> Aus der Beratung bist du gewohnt, nach wenigen Wochen ein Konzept zu liefern. Auf Kundenseite lohnt es sich, im ersten Monat mehr zu fragen als vorzuschlagen. Vertrauen in der Halle ist später dein wichtigstes Werkzeug gegenüber dem Partner.</div>
`,
  quiz: [
    ['Warum lohnt es sich, im ersten Monat Schichten im Lager mitzulaufen?', 'Weil man nur dort Medienbrüche, Ausnahmen und echte Laufwege sieht. Diese Details entscheiden später, ob ein EWM-Design im Betrieb funktioniert.'],
  ],
};

const bruecke = {
  id: 'bruecke',
  privateOnly: true,
  title: 'Brücke: von MM, PP, 3PL und Business Central zu EWM',
  minutes: 15,
  body: `
<p>Vieles in EWM kennst du schon unter anderem Namen. Diese Lektion übersetzt dein Vorwissen, damit du die folgenden Lektionen schneller durcharbeitest.</p>
<h3>Der wichtigste Unterschied zu Inventory Management</h3>
<p>Im Inventory Management bucht eine Warenbewegung den Bestand sofort auf Lagerortebene, zum Beispiel per MIGO. Ist ein Lagerort EWM-verwaltet, kennt das ERP nur noch die Summe pro Lagerort. Wo genau die Ware liegt, auf welchem Platz und in welcher Handling Unit, weiß nur EWM. Bewegungen laufen deshalb über Lieferungen und Lageranforderungen, nicht mehr direkt per MIGO.</p>
<h3>Übersetzungstabelle MM und PP</h3>
<table>
<tr><th>Das kennst du</th><th>In EWM</th><th>Was anders ist</th></tr>
<tr><td>Werk und Lagerort</td><td>Lagernummer</td><td>Werk und Lagerort werden einer Lagernummer zugeordnet; darunter beginnt die EWM-Struktur</td></tr>
<tr><td>Bewegungsart</td><td>Lagerprozessart</td><td>Steuert, welche Art von Bewegung entsteht; gefunden über Belegart, Positionsart und weitere Merkmale</td></tr>
<tr><td>Wareneingang per MIGO 101</td><td>Anlieferung, Lageranforderung, Einlagerung per Lageraufgabe</td><td>Der Wareneingang wird in EWM gebucht und ans ERP zurückgemeldet</td></tr>
<tr><td>Auslieferung mit Kommissionierung</td><td>Auslieferungsauftrag, Welle, Lageraufgabe, Warenausgang in EWM</td><td>Kommissionieren, Packen und Laden sind eigene Schritte mit Belegen</td></tr>
<tr><td>Bestandsart frei, Q, gesperrt</td><td>Lagerbestandsart</td><td>Wird auf die IM-Bestandsart abgebildet; Umbuchungen laufen in EWM</td></tr>
<tr><td>Inventur mit MI01, MI04, MI07</td><td>Platzgenaue Inventur in EWM</td><td>Differenzen gehen über den Differenzanalysator ins ERP</td></tr>
<tr><td>Komponenten des Fertigungsauftrags</td><td>Produktionsmaterialanforderung (PMR)</td><td>EWM stellt die Komponenten an den Produktionsversorgungsbereich (PSA)</td></tr>
<tr><td>Regelkreis und Kanban</td><td>Bereitstellung als Kistenteil, Supermarkt</td><td>Nachschub in ganzen Behältern, ausgelöst durch Kanban oder Verbrauch</td></tr>
<tr><td>Retrograde Entnahme</td><td>Verbrauch aus dem PSA-Platz</td><td>Funktioniert nur, wenn die Bereitstellung vorher korrekt gebucht wurde</td></tr>
<tr><td>DDMRP-Puffer</td><td>Min/Max-Nachschub, Supermarkt</td><td>DDMRP plant die Beschaffung, der Nachschub in EWM bewegt Ware innerhalb des Lagers</td></tr>
</table>
<h3>Deine 3PL-Erfahrung</h3>
<p>Im Public-Cloud-Projekt hast du ein externes Lager angebunden: Das ERP schickt eine Lieferung an den Dienstleister, der kommissioniert und meldet zurück. EWM funktioniert nach derselben Logik, nur liegt die Ausführung jetzt im eigenen System. Die Lieferung im ERP wird zur Lageranforderung in EWM, und alles danach, Platzfindung, Kommissionierung, Packen, gestaltest du selbst. Dein Wissen über Nachrichten, Rückmeldungen und Fehlerfälle in der Schnittstelle ist dabei direkt übertragbar, etwa beim dezentralen EWM.</p>
<h3>Falls du in Business Central Lagerfunktionen kennst</h3>
<p>Microsoft Dynamics NAV und Business Central haben für Lagerorte mit gesteuerter Einlagerung und Kommissionierung ein ähnliches Modell. Die Zuordnung ist nicht eins zu eins, hilft aber beim Einordnen:</p>
<table>
<tr><th>Business Central</th><th>SAP EWM</th></tr>
<tr><td>Lagerort mit gesteuerter Einlagerung und Kommissionierung</td><td>Lagernummer</td></tr>
<tr><td>Zone</td><td>Lagertyp, teilweise Lagerbereich</td></tr>
<tr><td>Lagerplatzart mit den Funktionen Empfangen, Einlagern, Kommissionieren, Versenden</td><td>Rolle des Lagertyps und Lagerplatztyp</td></tr>
<tr><td>Einlagerungsvorlage</td><td>Lagertypfindung und Einlagerungsregeln</td></tr>
<tr><td>Wareneingang und Warenausgang (Lagerbelege)</td><td>Anlieferung und Auslieferungsauftrag</td></tr>
<tr><td>Einlagerung und Kommissionierung (Lageraktivitäten)</td><td>Lageraufgaben</td></tr>
<tr><td>Kommissionierarbeitsblatt, das mehrere Belege bündelt</td><td>Am ehesten Welle und Lagerauftrag</td></tr>
<tr><td>Lagerplatzauffüllung</td><td>Nachschub</td></tr>
</table>
<h3>Dein Methodenwissen</h3>
<ul>
<li><b>Fit-to-Standard:</b> SAP liefert für EWM Best-Practice-Prozesse. Starte jeden Workshop damit, statt mit dem heutigen Ablauf.</li>
<li><b>Signavio:</b> Modelliere pro Lagerprozess eine L3-Sicht und hänge die Lagerprozessart als Attribut an. So bleibt die Verbindung von Prozess und Customizing sichtbar.</li>
<li><b>Cloud ALM:</b> Lege für jeden Ausnahmecode und jedes Etikett einen eigenen Testfall an. Genau dort entstehen im EWM-UAT die meisten Defects.</li>
</ul>
<div class="tip du"><b>Für dich:</b> Wenn du in einem Gespräch hängen bleibst, übersetze zurück: Welche Bewegungsart wäre das in MM, und welcher Beleg in EWM ersetzt die Buchung? Mit dieser Frage findest du dich in fast jedem EWM-Thema zurecht.</div>
`,
  mc: [
    ['Ein Lagerort ist EWM-verwaltet. Wo siehst du, auf welchem Platz die Ware liegt?', ['Im ERP mit MMBE', 'Nur in EWM', 'In MIGO'], 1, 'Das ERP kennt nur die Summe pro Lagerort; die Platzebene führt EWM.'],
    ['Welches EWM-Objekt entspricht am ehesten der Bewegungsart aus MM?', ['Lagerprozessart', 'Lagertyp', 'Welle'], 0, 'Die Lagerprozessart steuert, welche Art von Bewegung entsteht.'],
    ['Was verbindet deine 3PL-Erfahrung mit EWM?', ['Beide arbeiten ohne Lieferungen', 'Beide sind lieferbasiert: das ERP schickt eine Lieferung, die Ausführung meldet zurück', 'Beide brauchen Fördertechnik'], 1, 'Mit EWM liegt die Ausführung im eigenen System statt beim Dienstleister.'],
  ],
};

// ---- Hinweise "Für dich" in bestehenden Lektionen -------------------------------

const FUER_DICH = {
  'mettler-toledo/rolle': 'Fast alle Aufgaben dieser Rolle hast du als Berater schon gemacht: Workshops, Konzepte, Tests, Change Requests. Neu ist die Seite des Tisches. Die Tabelle unten ist deshalb wichtiger als die Aufgabenliste.',
  'supply-chain/planung': 'Kennst du aus PP und dem DDR-Projekt. Lies die Lektion nur auf die Frage hin, welche Planungsergebnisse im Lager ankommen: Fertigungsaufträge, Bestellungen, Umlagerungen.',
  'supply-chain/lager-kpis': 'Diese Kennzahlen brauchst du im zweiten Monat für die Ist-Aufnahme. Notiere zu jeder, wo die Daten heute herkommen.',
  'sap/mm-pp-integration': 'Den MM- und PP-Teil kennst du. Achte auf die Stellen, an denen das Lager eingreift: Bereitstellung, Wareneingang aus Produktion und Umlagerung.',
  'ewm/architektur': 'Aus der Public Cloud kennst du S/4HANA mit festem Funktionsumfang. Bei METTLER TOLEDO klärst du als Erstes, ob heute ECC oder S/4HANA läuft und ob EWM dezentral oder embedded geplant ist. Davon hängen Stammdatenverteilung, Schnittstellen und die S/4-Roadmap ab.',
  'ewm/lagerstruktur': 'Das Prinzip kennst du aus Werk und Lagerort, nur eine Ebene tiefer. Lies dazu in der Brückenlektion die Zuordnung von Business Central auf EWM, falls dir Zonen und Lagerplatzarten vertraut sind.',
  'ewm/belege': 'Denk an die Bewegungsart: In MM gibt es eine Buchung, in EWM gibt es Anforderung (Lageranforderung), Ausführung (Lageraufgabe) und Bündelung (Lagerauftrag). Wer diese drei Ebenen trennt, versteht jedes EWM-Monitoring.',
  'ewm/customizing': 'Lies das Customizing wie eine Kette von Findungen, ähnlich wie Bewegungsart und Kontenfindung in MM. Für jede Abweichung vom Standard brauchst du ein Konzeptdokument; du hast genug Functional Designs geschrieben, um gute von schlechten sofort zu unterscheiden.',
  'ewm/wareneingang': 'Statt Bestellung und MIGO 101 läuft hier Bestellung, Anlieferung, Lageranforderung, Entladen, Wareneingangsbuchung und Einlagerung. Kläre im Workshop, wo die Anlieferung entsteht: per Lieferavis vom Lieferanten oder manuell mit Bezug zur Bestellung.',
  'ewm/warenausgang': 'Die Lieferlogik kennst du aus dem 3PL-Stream. Neu ist, dass du Welle, Kommissionierung, Packen und Laden selbst gestaltest. Frag früh, wie viele Versandarten und Spediteure es gibt.',
  'ewm/wellen-kommissionierung': 'Das ist eines deiner neuen Themen. Lies die Lektion gründlich, denn Wellen und Lagerauftragserstellungsregeln bestimmen die Kommissionierleistung stärker als jede andere Einstellung.',
  'ewm/produktionsversorgung': 'Dein Heimspiel. Du kennst Fertigungsauftrag, Komponenten, Regelkreise und retrograde Entnahme aus PP. In EWM wird aus dem freigegebenen Auftrag eine PMR, und die Bereitstellungsart entscheidet, ob pro Auftrag kommissioniert, in ganzen Kisten nachgeschoben oder auf Abruf geliefert wird. Bei konfigurierten Geräten mit vielen Varianten ist das die zentrale Designfrage.',
  'ewm/supermarkt': 'Aus dem DDR-Projekt kennst du entkoppelte Puffer mit roten, gelben und grünen Zonen. Ein Supermarkt ist dieselbe Idee eine Ebene tiefer: ein fester Puffer nah an der Linie, aufgefüllt nach Verbrauch. Gute Frage im Workshop: Welche Teile sind DDMRP-Puffer in der Planung, und welche liegen zusätzlich im Supermarkt?',
  'ewm/interne-prozesse': 'Inventur kennst du aus dem Inventory Management. Bei EWM-verwalteten Lagerorten läuft sie platzgenau in EWM, und Differenzen gehen über den Differenzanalysator. Kläre mit dem Controlling, ab welchem Wert eine Differenz freigegeben werden muss.',
  'ewm/chargen-serial-qualitaet': 'Präzisionsgeräte bei METTLER TOLEDO brauchen Rückverfolgbarkeit. Die wichtigste Frage: Ab welchem Schritt muss die Serialnummer erfasst werden, schon im Lager oder erst im Versand? Das bestimmt Scanaufwand und Customizing stark.',
  'ewm/hu-packen-druck': 'Etiketten und Drucker sind in fast jedem EWM-UAT ein Defect-Treiber. Plane Drucktests mit echten Druckern und Etiketten früh ein und leg in Cloud ALM pro Etikett einen Testfall an.',
  'ewm/ausnahmen': 'Hier zahlt sich deine Testerfahrung aus. Jeder Ausnahmecode wird ein eigener Testfall. Die Liste der Ausnahmen aus deiner Ist-Aufnahme ist die Grundlage.',
  'ewm/projekt': 'SAP Activate, Fit-to-Standard, RICEFW, SIT, UAT und Cutover kennst du. Überfliege den Methodikteil und lies genau, was EWM-spezifisch ist: Lagerplatzmigration, Etiketten, RF-Geräte und ein Lasttest mit realistischen Mengen.',
  'ewm/betrieb': 'Aus dem Level-3-Support kennst du Ticketarbeit. Leg dir für EWM eine eigene Liste typischer Fehlerbilder an; nach dem Go-live wirst du sie in der Hypercare jeden Tag brauchen.',
  'ewm/migration-wm': 'Kläre zuerst, was am Standort heute läuft. Modelliere dann die Ist-Prozesse als L3 in Signavio, bevor jemand über Customizing spricht. Das verhindert, dass alte Sonderlösungen eins zu eins nachgebaut werden.',
  'ewm/fallstudie': 'Löse die Fallstudie zweimal: einmal als Berater und einmal als Supply Chain Designer mit Blick auf Kosten, Betrieb und die Leute in der Halle.',
  's4-transformation/vorgehen': 'Readiness Check, Clean Core und Fit-to-Standard kennst du aus Projekten und Presales. Lies vor allem die EWM-Szenarien am Ende.',
};

// Reihenfolge und Einstufung für den Lernplan. Jede Lektion muss genau einmal vorkommen.
const PLAN = {
  fokus: [
    'mettler-toledo/unternehmen', 'mettler-toledo/rolle', 'mettler-toledo/erste-90-tage',
    'ewm/bruecke', 'ewm/architektur', 'ewm/lagerstruktur', 'ewm/belege', 'ewm/customizing',
    'ewm/wareneingang', 'ewm/warenausgang', 'ewm/wellen-kommissionierung', 'ewm/produktionsversorgung',
    'ewm/supermarkt', 'ewm/interne-prozesse', 'ewm/chargen-serial-qualitaet', 'ewm/hu-packen-druck',
    'ewm/ausnahmen', 'ewm/migration-wm', 'ewm/betrieb', 'ewm/fallstudie', 'ewm/abschlusstest',
  ],
  kurz: [
    'supply-chain/lager-kpis', 'sap/mm-pp-integration', 'ewm/yard-crossdocking', 'ewm/automatisierung',
    'ewm/kitting-vas-slotting', 'ewm/kennzahlen-labor', 'ewm/transaktionen', 's4-transformation/vorgehen',
  ],
  ueberfliegen: [
    'supply-chain/scor', 'supply-chain/planung', 'supply-chain/lean', 'supply-chain/beschaffung-transport',
    'sap/ecc-s4', 'sap/orgstruktur', 'ewm/projekt', 'kommunikation/saetze',
  ],
};

const LABEL = { fokus: '🎯 Fokus', kurz: '🔁 Kurz wiederholen', ueberfliegen: '👀 Überfliegen' };

function apply(modules) {
  const mod = (id) => {
    const m = modules.find((x) => x.id === id);
    if (!m) throw new Error(`Modul fehlt: ${id}`);
    return m;
  };
  const mt = mod('mettler-toledo');
  mt.lessons.unshift(deinStart);
  mt.lessons.splice(mt.lessons.findIndex((l) => l.id === 'rolle') + 1, 0, ersteTage);
  mod('ewm').lessons.unshift(bruecke);

  const all = new Map();
  for (const m of modules) for (const l of m.lessons) all.set(`${m.id}/${l.id}`, { m, l });

  for (const [key, text] of Object.entries(FUER_DICH)) {
    const hit = all.get(key);
    if (!hit) throw new Error(`Für-dich-Hinweis zu unbekannter Lektion: ${key}`);
    hit.l.body = `<mt>\n<div class="tip du"><b>Für dich:</b> ${text}</div></mt>${hit.l.body}`;
  }

  const seen = new Set();
  const rows = [];
  for (const [tier, keys] of Object.entries(PLAN)) {
    let sum = 0;
    const order = (key) => { const h = all.get(key); return h ? h.m.nr * 100 + h.m.lessons.indexOf(h.l) : 0; };
    const items = [...keys].sort((a, b) => order(a) - order(b)).map((key) => {
      const hit = all.get(key);
      if (!hit) throw new Error(`Lernplan: unbekannte Lektion ${key}`);
      if (seen.has(key)) throw new Error(`Lernplan: doppelt ${key}`);
      seen.add(key);
      sum += hit.l.minutes;
      const pos = hit.m.lessons.indexOf(hit.l) + 1;
      return `<tr><td>${hit.m.nr}.${pos}</td><td><a href="${BASE}/${key}">${hit.l.title}</a></td><td>${hit.l.minutes} Min.</td></tr>`;
    });
    const hours = (Math.round(sum / 6) / 10).toLocaleString('de-DE');
    rows.push(`<h4>${LABEL[tier]} <small>(${keys.length} Lektionen, ca. ${hours} Std.)</small></h4>\n<table class="plan">\n${items.join('\n')}\n</table>`);
  }
  for (const key of all.keys()) {
    if (key !== 'mettler-toledo/dein-start' && !seen.has(key)) throw new Error(`Lernplan: Lektion fehlt ${key}`);
  }
  deinStart.body = deinStart.body.replace('{{PLAN}}', rows.join('\n'));
  return modules;
}

module.exports = { apply };
