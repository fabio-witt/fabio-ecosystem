/*
 * Inhalte des Lernpfads "Supply Chain Designer" (/fabio/lernpfad/).
 * Öffentlich: nur allgemeines Fachwissen und öffentlich bekannte Firmenfakten.
 * Interne Infos gehören in die verschlüsselte Übersicht (build-ueberblick.cjs).
 *
 * Schreibweise:  {{Deutsch|English}}  wird als Begriff mit englischer Übersetzung
 * angezeigt und landet automatisch im Glossar.
 * Hausregel: keine Gedankenstriche im Text.
 */

module.exports = [
  {
    id: 'mettler-toledo',
    nr: 1,
    title: 'Mettler Toledo verstehen',
    en: 'Understanding the company',
    icon: '🏭',
    summary: 'Was das Unternehmen herstellt, wie es aufgestellt ist und warum Supply Chain dort so wichtig ist.',
    lessons: [
      {
        id: 'unternehmen',
        title: 'Das Unternehmen auf einen Blick',
        minutes: 10,
        body: `
<p>METTLER TOLEDO ist ein weltweit tätiger Hersteller von {{Präzisionsinstrumenten|precision instruments}}. Die Firma ist an der New York Stock Exchange gelistet (Kürzel MTD), hat Wurzeln in der Schweiz und große Standorte in Greifensee und im direkt benachbarten Nänikon bei Uster (Kanton Zürich), mit Büros, Produktion und Lager.</p>
<h3>Zahlen aus dem Geschäftsbericht 2025</h3>
<ul>
<li>Umsatz rund 4,0 Mrd. USD, etwa 18'100 Mitarbeitende</li>
<li>Umsatz nach Region: 42 % Amerika, 29 % Europa, 29 % Asien und übrige Welt</li>
<li>Etwa die Hälfte der Mitarbeitenden arbeitet in Verkauf, Marketing und Service in rund 40 Ländern</li>
</ul>
<h3>Die drei {{Geschäftsbereiche|business segments}}</h3>
<table>
<tr><th>Bereich</th><th>Was dazugehört</th><th>Anteil (Q4 2025)</th></tr>
<tr><td><b>Laboratory</b></td><td>Laborwaagen, Titratoren, Pipetten, pH-Messung, Analytik, Software LabX</td><td>ca. 56 %</td></tr>
<tr><td><b>Industrial</b></td><td>Industriewaagen, Wägeterminals, {{Produktinspektion|product inspection}} (Metalldetektion, Röntgen, Kontrollwaagen), Fahrzeugwaagen</td><td>ca. 39 %</td></tr>
<tr><td><b>Food Retail</b></td><td>Waagen und Software für den Lebensmittelhandel</td><td>ca. 5 %</td></tr>
</table>
<h3>Was das für die Supply Chain bedeutet</h3>
<ul>
<li><b>Viele Varianten, kleine Lose:</b> Präzisionsgeräte werden oft {{kundenspezifisch konfiguriert|configured to order}}. Das bedeutet viele Materialnummern, {{Stücklisten|bills of materials}} mit Varianten und eine anspruchsvolle {{Materialbereitstellung|material staging}} für die Montage.</li>
<li><b>Hohe Qualitätsanforderungen:</b> Messgeräte brauchen {{Rückverfolgbarkeit|traceability}}, also {{Chargen|batches}} und {{Serialnummern|serial numbers}}.</li>
<li><b>Globales Netzwerk:</b> Produktion an mehreren Standorten weltweit, Verkauf in über 140 Ländern. {{Umlagerungen|stock transfers}} zwischen Werken und Verteilzentren sind Alltag.</li>
<li><b>Service und Ersatzteile:</b> Ein großer Servicebereich braucht ein gutes {{Ersatzteilmanagement|spare parts management}}.</li>
</ul>
<div class="tip"><b>Für deinen Start:</b> Frag in den ersten Wochen, welche Produktlinien in Greifensee gefertigt werden, wie viele Materialnummern im Lager sind und ob mit Chargen oder Serialnummern gearbeitet wird. Das bestimmt das EWM-Design stark.</div>
`,
        quiz: [
          ['Welche drei Geschäftsbereiche hat METTLER TOLEDO?', 'Laboratory, Industrial und Food Retail. Laboratory ist der größte.'],
          ['Warum sind Chargen und Serialnummern hier besonders wichtig?', 'Präzisionsmessgeräte unterliegen hohen Qualitäts- und Compliance-Anforderungen; man muss jedes Gerät und seine Komponenten zurückverfolgen können.'],
        ],
      },
      {
        id: 'rolle',
        title: 'Die Rolle Supply Chain Designer',
        minutes: 8,
        body: `
<p>Ein Supply Chain Designer gestaltet, wie Material, Informationen und Systeme zusammenspielen. Im Unterschied zum {{operativen Einkäufer|operational buyer}} oder {{Disponenten|MRP controller}} arbeitest du nicht im Tagesgeschäft, sondern an der {{Prozess- und Systemgestaltung|process and solution design}}.</p>
<h3>Typische Aufgaben</h3>
<ul>
<li>{{Ist-Prozesse aufnehmen|map the as-is processes}} und {{Soll-Prozesse definieren|define the to-be processes}}</li>
<li>{{Anforderungen erheben|gather requirements}} und dokumentieren</li>
<li>{{Workshops leiten|run workshops}} mit Logistik, Produktion, IT und Qualität</li>
<li>{{Implementierungspartner steuern|manage the implementation partner}}</li>
<li>{{Testfälle|test cases}} und {{Abnahmekriterien|acceptance criteria}} festlegen</li>
<li>{{Produktivstart|go-live}} und {{Nachbetreuung|hypercare}} begleiten</li>
</ul>
<h3>Vom Berater zur Kundenseite</h3>
<table>
<tr><th>Als Berater</th><th>Auf Kundenseite</th></tr>
<tr><td>Du lieferst ein Konzept und ein System</td><td>Du lebst danach mit dem System</td></tr>
<tr><td>Du verteidigst den Projektumfang</td><td>Du prüfst, ob der Umfang dem Geschäft wirklich hilft</td></tr>
<tr><td>Du kennst SAP Standard</td><td>Du kennst zusätzlich die Menschen, das Lager und die Ausnahmen</td></tr>
<tr><td>Change Requests sind Umsatz</td><td>Change Requests sind Kosten</td></tr>
</table>
<div class="tip"><b>Merksatz:</b> Auf Kundenseite gewinnt, wer die {{Ausnahmeprozesse|exception processes}} kennt. Der Standardfall läuft fast immer; Projekte scheitern an Retouren, Fehlmengen und Sonderfällen.</div>
`,
        quiz: [
          ['Was ist der wichtigste Perspektivwechsel von der Beratung zur Kundenseite?', 'Du trägst die Folgen des Designs selbst und musst Kosten, Nutzen und Betrieb im Blick haben, nicht nur die Lieferung.'],
        ],
      },
    ],
  },

  {
    id: 'supply-chain',
    nr: 2,
    title: 'Supply Chain Grundlagen',
    en: 'Supply chain fundamentals',
    icon: '🔗',
    summary: 'Das Fachvokabular auf Deutsch und Englisch: Planung, Beschaffung, Produktion, Lager, Versand und Kennzahlen.',
    lessons: [
      {
        id: 'scor',
        title: 'Die Supply Chain im Überblick',
        minutes: 12,
        body: `
<p>Das bekannteste Modell ist das {{SCOR-Modell|Supply Chain Operations Reference model}}. Es teilt die Kette in Prozesse auf, die du in jedem Workshop wiedererkennst.</p>
<table>
<tr><th>Prozess</th><th>Englisch</th><th>Typische SAP-Belege</th></tr>
<tr><td>{{Planen|Plan}}</td><td>Plan</td><td>Primärbedarf, Planauftrag, Bestellanforderung</td></tr>
<tr><td>{{Beschaffen|Source}}</td><td>Source</td><td>Bestellung, Wareneingang, Rechnungsprüfung</td></tr>
<tr><td>{{Herstellen|Make}}</td><td>Make</td><td>Fertigungsauftrag, Materialbereitstellung, Rückmeldung</td></tr>
<tr><td>{{Liefern|Deliver}}</td><td>Deliver</td><td>Kundenauftrag, Auslieferung, Warenausgang</td></tr>
<tr><td>{{Rückführen|Return}}</td><td>Return</td><td>Retoure, Rücklieferung an Lieferanten</td></tr>
</table>
<h3>Die drei Flüsse</h3>
<ul>
<li>{{Materialfluss|material flow}}: physische Ware vom Lieferanten zum Kunden</li>
<li>{{Informationsfluss|information flow}}: Bedarfe, Aufträge, Bestände</li>
<li>{{Geldfluss|cash flow}}: Rechnungen und Zahlungen</li>
</ul>
<h3>Wichtige Grundbegriffe</h3>
<ul>
<li>{{Lieferant|supplier}} (in älteren SAP-Texten <i>vendor</i>) und {{Kunde|customer}}</li>
<li>{{Beschaffungslogistik|inbound logistics}}, {{Produktionslogistik|production logistics}}, {{Distributionslogistik|outbound logistics}}</li>
<li>{{Intralogistik|intralogistics}}: alle Material- und Warenflüsse innerhalb eines Standorts, also genau das Feld von EWM</li>
<li>{{Durchlaufzeit|lead time}} bzw. {{Wiederbeschaffungszeit|replenishment lead time}}</li>
<li>{{Engpass|bottleneck}} und {{Fehlteil|missing part}}</li>
</ul>
`,
        quiz: [
          ['Wie heißen die fünf SCOR-Prozesse auf Englisch?', 'Plan, Source, Make, Deliver, Return (neuere Versionen ergänzen Orchestrate).'],
          ['Was bedeutet Intralogistik auf Englisch und welches SAP-Modul deckt sie ab?', 'Intralogistics; in SAP vor allem EWM (früher WM).'],
        ],
      },
      {
        id: 'planung',
        title: 'Planung und Disposition',
        minutes: 15,
        body: `
<p>Hier bist du zuhause: PP und MM. Wichtig ist, die Begriffe sicher auf Englisch zu benutzen, weil Meetings bei einem globalen Konzern oft auf Englisch laufen.</p>
<h3>Planungsebenen</h3>
<ul>
<li>{{Absatz- und Produktionsgrobplanung|Sales and Operations Planning (S&amp;OP)}}: Abgleich von Vertrieb und Produktion auf Monatsebene</li>
<li>{{Programmplanung|demand management}} mit {{Primärbedarf|planned independent requirement (PIR)}}</li>
<li>{{Bedarfsplanung|Material Requirements Planning (MRP)}} erzeugt {{Planaufträge|planned orders}} und {{Bestellanforderungen|purchase requisitions}}</li>
<li>{{Sekundärbedarf|dependent requirement}}: entsteht aus der Stücklistenauflösung</li>
<li>{{Kapazitätsplanung|capacity planning}}</li>
</ul>
<h3>Dispositionsparameter</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th></tr>
<tr><td>Dispositionsmerkmal</td><td>MRP type</td></tr>
<tr><td>Losgrößenverfahren</td><td>lot sizing procedure</td></tr>
<tr><td>Sicherheitsbestand</td><td>safety stock</td></tr>
<tr><td>Meldebestand</td><td>reorder point</td></tr>
<tr><td>Eigenfertigungszeit</td><td>in-house production time</td></tr>
<tr><td>Planlieferzeit</td><td>planned delivery time</td></tr>
<tr><td>Wareneingangsbearbeitungszeit</td><td>goods receipt processing time</td></tr>
<tr><td>Strategiegruppe</td><td>strategy group</td></tr>
<tr><td>Kundenauftragsfertigung</td><td>make-to-order (MTO)</td></tr>
<tr><td>Lagerfertigung</td><td>make-to-stock (MTS)</td></tr>
<tr><td>Variantenfertigung</td><td>assemble-to-order / configure-to-order</td></tr>
</table>
<h3>ddMRP in einem Satz</h3>
<p>{{Bedarfsgetriebene Disposition|Demand Driven MRP (DDMRP)}} entkoppelt die Kette mit {{Puffern|buffers}} an strategischen {{Entkopplungspunkten|decoupling points}} und steuert über die {{Nettofluss-Gleichung|net flow equation}} statt über Prognose. Dieses Wissen ist bei einem Hersteller mit vielen Varianten ein echtes Plus.</p>
<div class="tip"><b>Brücke zu EWM:</b> MRP plant, <i>was</i> und <i>wann</i> gebraucht wird. EWM entscheidet, <i>wo genau</i> im Lager es liegt und <i>wie</i> es physisch an die Linie kommt.</div>
`,
        quiz: [
          ['Wie sagt man Meldebestand und Sicherheitsbestand auf Englisch?', 'Reorder point und safety stock.'],
          ['Was ist der Unterschied zwischen MTS und MTO?', 'Make-to-stock produziert auf Lager nach Prognose; make-to-order produziert erst auf einen konkreten Kundenauftrag.'],
        ],
      },
      {
        id: 'lager-kpis',
        title: 'Lager, Bestand und Kennzahlen',
        minutes: 12,
        body: `
<h3>Lagerbegriffe</h3>
<ul>
<li>{{Bestand|stock}} bzw. {{Lagerbestand|inventory}}</li>
<li>{{frei verwendbarer Bestand|unrestricted-use stock}}, {{Qualitätsprüfbestand|quality inspection stock}}, {{gesperrter Bestand|blocked stock}}</li>
<li>{{Einlagerung|putaway}} und {{Auslagerung|stock removal}}</li>
<li>{{Kommissionierung|picking}} und {{Verpackung|packing}}</li>
<li>{{Hochregallager|high-bay warehouse}}, {{Kleinteilelager|small parts warehouse}}, {{Blocklager|bulk storage}}, {{Fachbodenregal|shelf storage}}</li>
<li>{{automatisches Kleinteilelager|automated small parts storage (AKL / miniload)}}</li>
<li>{{Ladungsträger|load carrier}}, {{Palette|pallet}}, {{Behälter|container / tote}}</li>
<li>{{Wareneingangszone|goods receipt area}}, {{Warenausgangszone|goods issue area}}, {{Bereitstellungszone|staging area}}, {{Tor|door / dock}}</li>
<li>{{Stichtagsinventur|annual physical inventory}}, {{permanente Inventur|continuous inventory}}, {{Cycle Counting|cycle counting}}</li>
<li>{{FIFO|first in, first out}} und {{FEFO|first expired, first out}}</li>
</ul>
<h3>Kennzahlen, die Management hören will</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th><th>Bedeutung</th></tr>
<tr><td>Liefertreue / Termintreue</td><td>on-time delivery (OTD), OTIF</td><td>Anteil pünktlich und vollständig gelieferter Aufträge</td></tr>
<tr><td>Lagerumschlag</td><td>inventory turnover</td><td>Wie oft der Bestand pro Jahr umgeschlagen wird</td></tr>
<tr><td>Reichweite</td><td>days of supply / range of coverage</td><td>Wie lange der Bestand bei aktuellem Verbrauch reicht</td></tr>
<tr><td>Bestandsgenauigkeit</td><td>inventory accuracy</td><td>Übereinstimmung System gegen Realität</td></tr>
<tr><td>Kommissionierleistung</td><td>picks per hour</td><td>Produktivität im Lager</td></tr>
<tr><td>Kommissionierfehlerquote</td><td>picking error rate</td><td>Falsch oder unvollständig kommissionierte Positionen</td></tr>
<tr><td>Durchlaufzeit Wareneingang</td><td>dock-to-stock time</td><td>Zeit vom LKW bis zum verfügbaren Bestand</td></tr>
<tr><td>Liniestillstand durch Fehlteile</td><td>line stoppage due to shortages</td><td>Wie oft die Produktion auf Material wartet</td></tr>
</table>
<div class="tip"><b>Für das EWM-Projekt:</b> Miss vor dem Go-live die Ausgangswerte (Baseline) von dock-to-stock, Bestandsgenauigkeit und Fehlteilen. Nur so kannst du später zeigen, dass das Projekt etwas gebracht hat.</div>
`,
        quiz: [
          ['Was ist dock-to-stock time?', 'Die Zeit vom Eintreffen der Ware am Tor bis sie eingelagert und als Bestand verfügbar ist.'],
          ['Wie heißt Kommissionierung auf Englisch?', 'Picking.'],
        ],
      },
    ],
  },

  {
    id: 'sap',
    nr: 3,
    title: 'SAP Systemlandschaft',
    en: 'SAP landscape: ECC, S/4HANA, MM, PP',
    icon: '🧩',
    summary: 'ECC gegen S/4HANA, Organisationsstrukturen, wie MM, PP und Lager zusammenhängen und was sich mit S/4 ändert.',
    lessons: [
      {
        id: 'ecc-s4',
        title: 'ECC und S/4HANA',
        minutes: 15,
        body: `
<p>Bei Mettler Toledo läuft heute {{SAP ECC|SAP ERP Central Component}}. Später soll es Richtung S/4HANA gehen. Du musst beide Welten verstehen.</p>
<h3>Wartungsfristen</h3>
<ul>
<li>Die {{Standardwartung|mainstream maintenance}} für SAP ECC 6.0 (EHP 6 bis 8) läuft Ende 2027 aus.</li>
<li>Gegen Aufpreis gibt es eine {{erweiterte Wartung|extended maintenance}} bis Ende 2030.</li>
<li>Darum planen fast alle ECC-Kunden jetzt ihre {{Transformation|transformation}}.</li>
</ul>
<h3>Die wichtigsten Unterschiede</h3>
<table>
<tr><th>Thema</th><th>ECC</th><th>S/4HANA</th></tr>
<tr><td>Datenbank</td><td>beliebig (Oracle, DB2, ...)</td><td>nur SAP HANA</td></tr>
<tr><td>Geschäftspartner</td><td>Kreditor und Debitor getrennt</td><td>{{Geschäftspartner|Business Partner (BP)}} ist Pflicht</td></tr>
<tr><td>Bestandsbuchungen</td><td>viele Summentabellen (MKPF, MSEG, ...)</td><td>eine Tabelle MATDOC</td></tr>
<tr><td>Materialnummer</td><td>18 Zeichen</td><td>bis 40 Zeichen</td></tr>
<tr><td>Disposition</td><td>klassischer MRP-Lauf</td><td>{{MRP Live|MRP Live}} (MD01N), schneller auf HANA</td></tr>
<tr><td>Oberfläche</td><td>SAP GUI</td><td>{{SAP Fiori|SAP Fiori}} Apps und SAP GUI</td></tr>
<tr><td>Lager</td><td>WM (LE-WM) oder dezentrales EWM</td><td>{{Embedded EWM|embedded EWM}} oder dezentrales EWM; klassisches WM nur noch über das Kompatibilitätspaket, Nachfolger sind EWM oder Stock Room Management</td></tr>
</table>
<h3>Wege nach S/4HANA</h3>
<ul>
<li>{{Neuimplementierung|greenfield}}: neues System, Prozesse neu gestalten, Daten migrieren</li>
<li>{{Systemkonvertierung|brownfield / system conversion}}: bestehendes ECC technisch umwandeln, Customizing bleibt</li>
<li>{{Selektive Datenübernahme|selective data transition / bluefield}}: Mischform, ausgewählte Daten und Prozesse</li>
</ul>
<div class="tip"><b>Warum das für EWM wichtig ist:</b> Wenn jetzt ein dezentrales EWM an ECC angebunden wird, muss klar sein, was damit bei der S/4-Umstellung passiert: bleibt es dezentral, wird es auf embedded migriert oder neu gebaut? Das ist eine der wichtigsten Architekturfragen für dich.</div>
`,
        quiz: [
          ['Wann endet die Standardwartung für SAP ECC 6.0?', 'Ende 2027, erweiterte Wartung gegen Aufpreis bis Ende 2030.'],
          ['Was ist der Unterschied zwischen greenfield und brownfield?', 'Greenfield ist eine Neuimplementierung mit neuen Prozessen; brownfield ist die technische Konvertierung des bestehenden Systems.'],
        ],
      },
      {
        id: 'orgstruktur',
        title: 'Organisationsstruktur und Stammdaten',
        minutes: 12,
        body: `
<h3>Organisationseinheiten</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th><th>Kurz erklärt</th></tr>
<tr><td>Mandant</td><td>client</td><td>Oberste Ebene im System</td></tr>
<tr><td>Buchungskreis</td><td>company code</td><td>Rechtlich selbstständige Einheit mit eigener Bilanz</td></tr>
<tr><td>Werk</td><td>plant</td><td>Produktions- oder Logistikstandort, Ebene der Disposition</td></tr>
<tr><td>Lagerort</td><td>storage location</td><td>Bestandsführung in MM innerhalb eines Werks</td></tr>
<tr><td>Lagernummer</td><td>warehouse number</td><td>Das Lager in WM oder EWM, mit eigener detaillierter Struktur</td></tr>
<tr><td>Einkaufsorganisation</td><td>purchasing organization</td><td>Verhandelt mit Lieferanten</td></tr>
<tr><td>Verkaufsorganisation</td><td>sales organization</td><td>Verantwortlich für den Verkauf</td></tr>
<tr><td>Versandstelle</td><td>shipping point</td><td>Ort, von dem aus ausgeliefert wird</td></tr>
</table>
<p><b>Merke:</b> Eine EWM-Lagernummer wird im ERP über die Kombination aus Werk und Lagerort angesprochen. Die Zuordnung {{Werk/Lagerort zu Lagernummer|plant/storage location to warehouse number}} ist eine der ersten Designentscheidungen im Projekt.</p>
<h3>Stammdaten</h3>
<ul>
<li>{{Materialstamm|material master}} mit Sichten (views): Grunddaten, Einkauf, Disposition, Arbeitsvorbereitung, Lagerverwaltung, Qualität, Buchhaltung</li>
<li>{{Stückliste|bill of materials (BOM)}}</li>
<li>{{Arbeitsplan|routing}} und {{Arbeitsplatz|work center}}</li>
<li>{{Produktionsversion|production version}}</li>
<li>{{Einkaufsinfosatz|purchasing info record}} und {{Orderbuch|source list}}</li>
<li>{{Versorgungsbereich|production supply area (PSA)}}: der Ort an der Linie, an den Material bereitgestellt wird</li>
</ul>
<div class="tip"><b>Erfahrungswert:</b> In EWM-Projekten sind Stammdaten fast immer der größte Zeitfresser: Lagerplätze, Packspezifikationen, Gewichte und Maße der Materialien. Plane dafür früh Verantwortliche ein.</div>
`,
        quiz: [
          ['Wie heißen Werk und Lagerort auf Englisch?', 'Plant und storage location.'],
          ['Was ist ein Versorgungsbereich (PSA)?', 'Production supply area: der definierte Bereich in der Produktion, an den Komponenten bereitgestellt werden.'],
        ],
      },
      {
        id: 'mm-pp-integration',
        title: 'Wie MM, PP und Lager zusammenhängen',
        minutes: 12,
        body: `
<h3>Beschaffungsprozess (Procure to Pay)</h3>
<ol>
<li>{{Bestellanforderung|purchase requisition}} aus MRP</li>
<li>{{Bestellung|purchase order}} an den Lieferanten</li>
<li>{{Lieferavis|advanced shipping notification (ASN)}} vom Lieferanten</li>
<li>{{Anlieferung|inbound delivery}} im ERP</li>
<li>{{Wareneingang|goods receipt}}, mit EWM: Einlagerung im Lager</li>
<li>{{Rechnungsprüfung|invoice verification}}</li>
</ol>
<h3>Produktionsprozess (Plan to Produce)</h3>
<ol>
<li>{{Planauftrag|planned order}} wird in einen {{Fertigungsauftrag|production order}} umgesetzt</li>
<li>{{Auftragsfreigabe|order release}}</li>
<li>{{Materialbereitstellung|material staging}} an die Linie, mit EWM über die {{Produktionsmaterialanforderung|production material request (PMR)}}</li>
<li>{{Warenausgang zum Auftrag|goods issue for the order}} bzw. {{retrograde Entnahme|backflush}}</li>
<li>{{Rückmeldung|confirmation}}</li>
<li>{{Wareneingang aus Produktion|goods receipt from production}} und Einlagerung des Fertigprodukts</li>
</ol>
<h3>Vertriebsprozess (Order to Cash)</h3>
<ol>
<li>{{Kundenauftrag|sales order}}</li>
<li>{{Auslieferung|outbound delivery}}</li>
<li>Kommissionierung, Verpackung, {{Verladung|loading}} in EWM</li>
<li>{{Warenausgang|goods issue}}</li>
<li>{{Faktura|billing}}</li>
</ol>
<div class="tip"><b>Deine Stärke:</b> Du kennst PP und MM. Viele EWM-Berater kennen das Lager sehr gut, aber nicht die Produktion. Gerade die Produktionsversorgung ist bei einem Hersteller der heikelste Teil. Hier kannst du sofort Mehrwert bringen.</div>
`,
        quiz: [
          ['Welcher EWM-Beleg steuert die Bereitstellung für einen Fertigungsauftrag?', 'Die Production Material Request (PMR, Produktionsmaterialanforderung).'],
          ['Was heißt retrograde Entnahme auf Englisch?', 'Backflush.'],
        ],
      },
    ],
  },

  {
    id: 'ewm',
    nr: 4,
    title: 'SAP EWM Kurs',
    en: 'SAP Extended Warehouse Management',
    icon: '📦',
    summary: 'Der Hauptkurs: Architektur, Lagerstruktur, Wareneingang, Warenausgang, Produktionsversorgung, Inventur, Integration und Projektvorgehen.',
    lessons: [
      {
        id: 'architektur',
        title: 'EWM Architektur: embedded oder dezentral',
        minutes: 18,
        body: `
<p>{{SAP Extended Warehouse Management|SAP EWM}} ist die Lagerverwaltung von SAP für komplexe Läger. Es ersetzt das alte {{SAP WM|SAP Warehouse Management (LE-WM)}}.</p>
<h3>Die Varianten</h3>
<table>
<tr><th>Variante</th><th>Beschreibung</th><th>Passt zu</th></tr>
<tr><td><b>Dezentrales EWM auf SCM</b></td><td>Älteres eigenständiges EWM (SCM EWM 9.x), angebunden an ECC</td><td>Bestandslandschaften</td></tr>
<tr><td><b>Dezentrales EWM auf S/4HANA</b></td><td>Eigenes S/4HANA-System nur für das Lager, kann an ECC oder S/4HANA angebunden werden</td><td>Große, hochautomatisierte Läger, die unabhängig vom ERP laufen müssen</td></tr>
<tr><td><b>Embedded EWM</b></td><td>EWM als Teil des S/4HANA-ERP, gleiche Datenbank, kein Belegaustausch über Schnittstellen</td><td>Die meisten Produktionsläger nach der S/4-Umstellung</td></tr>
</table>
<p><b>Wichtig:</b> Embedded EWM geht nur, wenn das ERP selbst S/4HANA ist. Solange Mettler Toledo auf ECC ist, bedeutet EWM fast zwangsläufig ein {{dezentrales System|decentralized system}}.</p>
<h3>Integration ECC mit dezentralem EWM</h3>
<ul>
<li><b>Stammdaten</b> (Material, Werk, Lieferanten, Kunden) kommen klassisch über das {{Core Interface (CIF)|Core Interface (CIF)}} aus ECC.</li>
<li><b>Belege</b> wie Anlieferungen und Auslieferungen laufen über {{qRFC-Warteschlangen|qRFC queues}}. Aus der ERP-Anlieferung wird im EWM eine Anlieferung, nach dem Wareneingang geht die Buchung zurück ins ERP.</li>
<li><b>Produktion:</b> Fertigungsaufträge erzeugen über die Integration eine Produktionsmaterialanforderung im EWM.</li>
<li><b>Monitoring:</b> {{hängende Queues|stuck queues}} (SMQ1, SMQ2) sind im Betrieb ein klassisches Thema. Plane ein Monitoring dafür ein.</li>
</ul>
<h3>Basic und Advanced</h3>
<p>Bei EWM auf S/4HANA unterscheidet SAP {{Basic Warehouse Management|basic warehouse management}} (in der S/4-Lizenz enthalten) und {{Advanced Warehouse Management|advanced warehouse management}} (zusätzliche Lizenz). Advanced umfasst unter anderem Funktionen wie {{Materialflusssystem|Material Flow System (MFS)}} für Fördertechnik, {{Yard Management|yard management}}, {{Arbeitsmanagement|labor management}}, {{Cross-Docking|cross-docking}}, {{Kitting|kitting}} und {{Value-Added Services|value-added services (VAS)}}. Dezentrales EWM wird in der Regel wie Advanced lizenziert. Die genaue Abgrenzung immer mit SAP oder dem Partner anhand der aktuellen Lizenzbedingungen prüfen.</p>
<div class="tip"><b>Fragen für deinen Einstieg:</b> Welches EWM-Release? Dezentral auf S/4 oder noch SCM? Welche Funktionen brauchen wir wirklich (Fördertechnik, Yard)? Was passiert mit dem EWM bei der S/4-Transformation?</div>
`,
        quiz: [
          ['Warum ist embedded EWM mit ECC nicht möglich?', 'Embedded EWM ist Teil des S/4HANA-ERP selbst. Ein ECC-System hat kein EWM eingebaut, also muss EWM dort dezentral angebunden werden.'],
          ['Über welche Mechanismen sind ECC und dezentrales EWM klassisch verbunden?', 'Stammdaten über CIF, Belege wie Lieferungen über qRFC-Queues.'],
        ],
      },
      {
        id: 'lagerstruktur',
        title: 'Lagerstruktur',
        minutes: 18,
        body: `
<p>Die Lagerstruktur ist das Fundament. Wer sie falsch schneidet, kämpft das ganze Projekt mit Workarounds.</p>
<h3>Die Hierarchie</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th><th>Beispiel</th></tr>
<tr><td>Lagernummer</td><td>warehouse number</td><td>GR01 Greifensee Hauptlager</td></tr>
<tr><td>Lagertyp</td><td>storage type</td><td>Hochregal, Fachboden, Wareneingangszone, Produktionsversorgung</td></tr>
<tr><td>Lagerbereich</td><td>storage section</td><td>Schnelldreher vorne, Langsamdreher hinten</td></tr>
<tr><td>Lagerplatz</td><td>storage bin</td><td>HR-01-03-02</td></tr>
<tr><td>Quant</td><td>quant</td><td>Bestand eines Produkts mit gleichen Eigenschaften auf einem Platz</td></tr>
<tr><td>Aktivitätsbereich</td><td>activity area</td><td>Gruppe von Plätzen für eine Tätigkeit, z. B. Kommissionierung Gang 1 bis 5</td></tr>
<tr><td>Lagerplatztyp</td><td>storage bin type</td><td>Platzgröße, steuert, welche HU passt</td></tr>
<tr><td>Arbeitsplatz</td><td>work center</td><td>Packtisch, Dekonsolidierungsplatz, Qualitätsprüfplatz</td></tr>
<tr><td>Tor</td><td>door</td><td>Rampe für LKW</td></tr>
<tr><td>Bereitstellungszone</td><td>staging area</td><td>Fläche vor dem Tor für Ware zum Verladen</td></tr>
</table>
<h3>Lagertyprollen</h3>
<p>Jeder Lagertyp hat eine {{Rolle|storage type role}}, zum Beispiel Standardlagertyp, Arbeitsplatz, Bereitstellungszone oder Produktionsversorgung. Daran erkennt EWM, wie es mit Plätzen dieses Typs umgehen soll.</p>
<h3>Strategien</h3>
<ul>
<li>{{Einlagerungsstrategie|putaway strategy}}: z. B. {{Fixplatz|fixed bin}}, {{freier Platz|empty bin / next empty bin}}, {{Zulagerung|addition to existing stock}}</li>
<li>{{Auslagerungsstrategie|stock removal strategy}}: z. B. FIFO, FEFO, {{Mengenoptimierung|quantity optimization}}</li>
<li>{{Lagertypfindung|storage type search sequence}}: in welchen Lagertypen in welcher Reihenfolge gesucht wird</li>
</ul>
<h3>Wichtige Stammdaten in EWM</h3>
<ul>
<li>{{Produkt|product}}: EWM-Sicht des Materials (Transaktion /SCWM/MAT1)</li>
<li>{{Handling Unit (HU)|handling unit}}: physische Einheit aus Packmittel und Inhalt, z. B. eine Palette mit Barcode</li>
<li>{{Packspezifikation|packaging specification}}: wie ein Produkt verpackt wird, wie viele Stück pro Karton und Palette</li>
<li>{{Verfügungsberechtigter|party entitled to dispose}} und {{Eigentümer|owner}}: meist das Werk</li>
<li>{{Bestandsart|stock type}}: z. B. F1/F2 frei verwendbar, Q-Bestand, gesperrt</li>
</ul>
<div class="tip"><b>Praxis:</b> Lagerplätze werden in der Regel per Massenanlage erzeugt (/SCWM/LS10 Platzanlage nach Schema, /SCWM/SBUP Upload). Lass im Projekt früh eine Lagerplatzliste mit Maßen und Tragkraft erstellen.</div>
`,
        quiz: [
          ['Was ist der Unterschied zwischen Lagertyp und Lagerbereich?', 'Der Lagertyp ist eine physisch oder organisatorisch abgegrenzte Lagerart (z. B. Hochregal). Der Lagerbereich unterteilt einen Lagertyp weiter, etwa nach Umschlagshäufigkeit.'],
          ['Was ist eine Handling Unit?', 'Eine physische Einheit aus Packmittel und Inhalt mit eindeutiger Nummer, z. B. eine Palette mit Etikett.'],
        ],
      },
      {
        id: 'belege',
        title: 'Lageraufgaben, Lageraufträge und Prozesssteuerung',
        minutes: 15,
        body: `
<h3>Die zentralen Belege</h3>
<ul>
<li>{{Lageranforderung|warehouse request}}: Oberbegriff für Anlieferung, Auslieferung, Umbuchung oder interne Anforderung in EWM</li>
<li>{{Lageraufgabe|warehouse task (WT)}}: eine einzelne Bewegung von Platz A nach Platz B. Das ist die kleinste ausführbare Einheit.</li>
<li>{{Lagerauftrag|warehouse order (WO)}}: bündelt Lageraufgaben zu einem Arbeitspaket für einen Mitarbeiter, gebildet über {{Lagerauftragserstellungsregeln|warehouse order creation rules (WOCR)}}</li>
<li>{{Welle|wave}}: bündelt Auslieferpositionen, die zusammen freigegeben werden, z. B. alle Aufträge für die 14-Uhr-Tour</li>
<li>{{Lagerprozessart|warehouse process type}}: steuert, wie eine Lageraufgabe erzeugt und quittiert wird</li>
</ul>
<h3>Prozessorientierte und layoutorientierte Lagersteuerung</h3>
<ul>
<li>{{Prozessorientierte Lagersteuerung|process-oriented storage control (POSC)}}: Ware durchläuft definierte Prozessschritte, z. B. Entladen, Qualitätsprüfung, Dekonsolidieren, Einlagern</li>
<li>{{Layoutorientierte Lagersteuerung|layout-oriented storage control (LOSC)}}: Ware muss über einen Zwischenplatz, weil das Layout es verlangt, z. B. über einen Übergabepunkt vor dem Hochregal</li>
</ul>
<h3>Ausführung</h3>
<ul>
<li>{{Quittieren|confirm}} einer Lageraufgabe: Bestand ist physisch bewegt</li>
<li>{{Funkterminal / mobile Datenerfassung|radio frequency (RF)}}: Mitarbeiter scannen mit Handgeräten (/SCWM/RFUI); in neueren Releases auch Fiori-Apps</li>
<li>{{Ressource|resource}}: Mitarbeiter oder Gerät, das Lageraufträge abarbeitet</li>
<li>{{Queue|queue}}: Warteschlange von Lageraufträgen für Ressourcen</li>
<li>{{Ausnahmecode|exception code}}: z. B. Platz leer oder Differenzmenge beim Kommissionieren</li>
</ul>
<h3>Das wichtigste Werkzeug: der Lagerverwaltungsmonitor</h3>
<p>Mit {{Lagerverwaltungsmonitor|warehouse management monitor}} (Transaktion /SCWM/MON) siehst du Bestände, offene Lageraufgaben, Lieferungen, Wellen und Ressourcen. Wer den Monitor beherrscht, versteht das Lager.</p>
`,
        quiz: [
          ['Was ist der Unterschied zwischen Lageraufgabe und Lagerauftrag?', 'Die Lageraufgabe ist eine einzelne Bewegung. Der Lagerauftrag bündelt mehrere Lageraufgaben zu einem Arbeitspaket für eine Ressource.'],
          ['Was ist POSC?', 'Process-oriented storage control: die Steuerung von Ware über mehrere Prozessschritte, z. B. Entladen, Prüfen, Einlagern.'],
        ],
      },
      {
        id: 'wareneingang',
        title: 'Wareneingang und Einlagerung',
        minutes: 15,
        body: `
<h3>Ablauf mit dezentralem EWM</h3>
<ol>
<li>Bestellung im ERP, Lieferant schickt ein Lieferavis</li>
<li>{{Anlieferung im ERP|inbound delivery in ERP}} (VL31N oder automatisch aus dem Avis)</li>
<li>Verteilung ins EWM: {{Anlieferung im EWM|inbound delivery in EWM}} (/SCWM/PRDI)</li>
<li>Optional: {{Ankunft am Tor|arrival at door}} und {{Entladen|unloading}}</li>
<li>{{Wareneingang buchen|post goods receipt}}: Bestand wird im EWM und im ERP gebucht</li>
<li>Optional: {{Dekonsolidierung|deconsolidation}} gemischter Paletten</li>
<li>Optional: {{Qualitätsprüfung|quality inspection}} über QM oder die {{Qualitätsprüfungsengine|Quality Inspection Engine (QIE)}}</li>
<li>{{Einlagern|putaway}} über Lageraufgaben auf den Zielplatz</li>
</ol>
<h3>Typische Designfragen</h3>
<ul>
<li>Kommen Lieferungen mit Avis und SSCC-Etiketten oder ohne?</li>
<li>Wird bei Ankunft oder erst nach der Prüfung gebucht?</li>
<li>Gehen Teile direkt an die Linie ({{Direktanlieferung an die Produktion|direct delivery to production}}) oder immer erst ins Lager?</li>
<li>Wie werden {{Mengenabweichungen|quantity differences}} und beschädigte Ware behandelt?</li>
<li>{{Wareneingang aus Produktion|goods receipt from production}}: Fertigprodukte werden ebenfalls über eine Anlieferung eingelagert.</li>
</ul>
<h3>Retouren</h3>
<p>{{Kundenretoure|customer return}} und {{Rücklieferung an den Lieferanten|return to supplier}} sind eigene Prozesse mit eigener Prüfung. Im Workshop fast immer vergessen, im Go-live fast immer ein Thema.</p>
`,
        quiz: [
          ['Welche EWM-Transaktion verarbeitet Anlieferungen?', '/SCWM/PRDI.'],
          ['Was ist Dekonsolidierung?', 'Das Aufteilen gemischter Ladungsträger auf mehrere Ziel-HUs, bevor eingelagert wird.'],
        ],
      },
      {
        id: 'warenausgang',
        title: 'Warenausgang und Versand',
        minutes: 15,
        body: `
<h3>Ablauf</h3>
<ol>
<li>{{Kundenauftrag|sales order}} oder {{Umlagerungsbestellung|stock transport order}} im ERP</li>
<li>{{Auslieferung im ERP|outbound delivery in ERP}} (VL01N)</li>
<li>Verteilung ins EWM als {{Auslieferungsauftrag|outbound delivery order}} (/SCWM/PRDO)</li>
<li>{{Wellenbildung|wave management}}: Positionen bündeln und freigeben</li>
<li>{{Kommissionierung|picking}} über Lageraufträge, mit RF</li>
<li>{{Verpacken|packing}} am Packplatz (/SCWM/PACK), Etiketten drucken</li>
<li>{{Bereitstellen|staging}} in der Bereitstellungszone</li>
<li>{{Verladen|loading}}, optional mit {{Transporteinheit|transportation unit (TU)}}</li>
<li>{{Warenausgang buchen|post goods issue}}, Rückmeldung ans ERP</li>
</ol>
<h3>Kommissionierverfahren</h3>
<ul>
<li>{{Einzelkommissionierung|single-order picking}}</li>
<li>{{Mehrauftragskommissionierung|multi-order picking}}</li>
<li>{{zweistufige Kommissionierung|two-step picking}}: erst Sammelentnahme, dann Verteilung auf Aufträge</li>
<li>{{Pick-by-Voice|pick-by-voice}}, {{Pick-by-Light|pick-by-light}}</li>
</ul>
<h3>Typische Designfragen</h3>
<ul>
<li>Wie viele Versandarten (Paket, Spedition, Expressdienst) und welche Systeme drucken die Labels?</li>
<li>Wird {{Packen nach Kontrolle|pack and check}} gebraucht, etwa wegen Seriennummern?</li>
<li>Welche {{Exportdokumente|export documents}} braucht der Versand?</li>
</ul>
`,
        quiz: [
          ['Wofür ist eine Welle da?', 'Sie bündelt Auslieferpositionen, die gemeinsam freigegeben und kommissioniert werden, z. B. für dieselbe Tour.'],
          ['Wie heißt die EWM-Transaktion für Auslieferungsaufträge?', '/SCWM/PRDO.'],
        ],
      },
      {
        id: 'produktionsversorgung',
        title: 'Produktionsversorgung',
        minutes: 18,
        body: `
<p>Für einen Hersteller ist das der wichtigste EWM-Prozess, und genau hier verbinden sich EWM und PP. Hier hast du mit deinem PP-Wissen einen Vorsprung.</p>
<h3>Grundbegriffe</h3>
<ul>
<li>{{Produktionsversorgungsbereich|production supply area (PSA)}}: Bereitstellplatz an der Linie</li>
<li>{{Produktionsmaterialanforderung|production material request (PMR)}}: EWM-Beleg aus dem Fertigungsauftrag, enthält die bereitzustellenden Komponenten</li>
<li>{{Bereitstellung|staging}}: Material vom Lager zur PSA bringen</li>
<li>{{Verbrauchsbuchung|consumption posting}}: Bestand an der PSA wird für den Auftrag verbraucht</li>
</ul>
<h3>Bereitstellungsarten</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th><th>Typisch für</th></tr>
<tr><td>Kommissionierteile</td><td>pick parts</td><td>Genau die Auftragsmenge wird kommissioniert und bereitgestellt</td></tr>
<tr><td>Kistenteile</td><td>crate parts</td><td>Ganze Behälter, Nachschub über Kanban oder Bedarf</td></tr>
<tr><td>Abrufteile</td><td>release order parts</td><td>Mengen werden manuell oder über mehrere Aufträge abgerufen</td></tr>
</table>
<h3>Weitere Varianten</h3>
<ul>
<li>{{Kanban|kanban}}: Behälter wird leer gemeldet, Nachschub kommt automatisch</li>
<li>{{Nachschub|replenishment}} auf {{Fixplätze|fixed bins}} in der Linie, planmäßig oder bei Unterschreiten eines Mindestbestands</li>
<li>{{Kitting|kitting}}: Komponenten werden als Set für einen Montageauftrag zusammengestellt</li>
<li>{{Just-in-Time-Versorgung|just-in-time supply}}</li>
</ul>
<h3>Verbrauch buchen</h3>
<ul>
<li>{{Warenausgang zum Auftrag|goods issue for production order}} direkt im EWM</li>
<li>{{Retrograde Entnahme|backflush}} bei der Rückmeldung</li>
<li>Rest- und Mehrmengen zurück ins Lager ({{Rücklagerung|return to warehouse}})</li>
</ul>
<div class="tip"><b>Designfragen:</b> Welche Komponenten werden wie bereitgestellt? Wem gehört der Bestand an der Linie, EWM oder nur IM? Wann wird verbraucht? Was passiert bei Auftragsänderungen nach der Bereitstellung? Diese Fragen entscheiden über Akzeptanz in der Produktion.</div>
`,
        quiz: [
          ['Was ist der Unterschied zwischen Kommissionierteilen und Kistenteilen?', 'Kommissionierteile werden genau in Auftragsmenge bereitgestellt. Kistenteile werden in ganzen Behältern bereitgestellt und über Bedarf oder Kanban nachgefüllt.'],
          ['Welcher Beleg verbindet Fertigungsauftrag und EWM?', 'Die Production Material Request (PMR).'],
        ],
      },
      {
        id: 'supermarkt',
        title: 'Das Supermarkt-Konzept in der Produktionsversorgung',
        minutes: 14,
        body: `
<p>Viele Hersteller versorgen ihre Montage über einen {{Supermarkt|supermarket}}: ein kleines, produktionsnahes Lager mit festen Plätzen, aus dem die Linie Material zieht wie ein Kunde aus dem Regal. Das Konzept stammt aus dem {{Lean Management|lean management}} und dem Toyota-Produktionssystem.</p>
<h3>Die Idee</h3>
<ul>
<li>{{Zentrallager|central warehouse}}: großes Lager mit Paletten und ganzen Gebinden</li>
<li>{{Supermarkt|supermarket}}: kleines Pufferlager nahe der Produktion, jedes Teil hat einen {{festen Platz|fixed location}} mit Mindest- und Höchstmenge</li>
<li>{{Verbauort / Linie|point of use / line}}: dort wird das Material verbraucht</li>
<li>{{Routenzug|tugger train / milk run}}: fährt im festen Takt Runden und versorgt die Linie aus dem Supermarkt</li>
<li>{{Zugprinzip|pull principle}}: Nachschub wird durch tatsächlichen Verbrauch ausgelöst, nicht durch Prognose</li>
</ul>
<h3>Zwei Nachschubkreise</h3>
<table>
<tr><th>Kreis</th><th>Von, nach</th><th>Auslöser</th></tr>
<tr><td>1</td><td>Zentrallager zum Supermarkt</td><td>Mindestbestand am Supermarktplatz unterschritten oder Kanban-Karte</td></tr>
<tr><td>2</td><td>Supermarkt zur Linie</td><td>Leerbehälter, Kanban, Auftragsbedarf oder fester Takt des Routenzugs</td></tr>
</table>
<h3>Abbildung in SAP EWM</h3>
<ul>
<li>Der Supermarkt wird meist als eigener {{Lagertyp|storage type}} mit {{Fixplätzen|fixed bins}} modelliert.</li>
<li>Kreis 1 läuft über {{Nachschub|replenishment}}: {{planmäßiger Nachschub|planned replenishment}} nach Min/Max, {{automatischer Nachschub|automatic replenishment}} bei Entnahme, oder {{bedarfsgesteuerter Nachschub|order-related replenishment}}.</li>
<li>Kreis 2 läuft über die Produktionsversorgung: {{Kistenteile|crate parts}}, {{Kanban|kanban}} oder {{Kommissionierteile|pick parts}} mit einer {{Produktionsmaterialanforderung|production material request (PMR)}}.</li>
<li>Die Linie selbst wird als {{Produktionsversorgungsbereich|production supply area (PSA)}} abgebildet.</li>
<li>Optional werden Routenzugtouren über {{Wellen|waves}} mit festen Freigabezeiten gesteuert.</li>
</ul>
<h3>Integration mit PP</h3>
<ul>
<li>Der PSA ist im Materialstamm, in der Stückliste oder im Arbeitsplan hinterlegt und bestimmt, wohin bereitgestellt wird.</li>
<li>Der Verbrauch wird oft per {{retrograder Entnahme|backflush}} bei der Rückmeldung gebucht.</li>
<li>Kanban kann in ECC über {{PP-Kanban|PP kanban}} laufen; mit EWM muss klar sein, welches System den Nachschub führt.</li>
</ul>
<h3>Designfragen für ein EWM-Projekt</h3>
<ul>
<li>Ist der Supermarkt ein eigener Lagertyp im EWM oder nur ein Lagerort in MM ohne Platzverwaltung?</li>
<li>Welche Teile laufen über den Supermarkt, welche direkt aus dem Zentrallager an die Linie?</li>
<li>Wie werden Min/Max-Mengen festgelegt und wer pflegt sie?</li>
<li>Wird der Routenzug systemseitig gesteuert oder nach Sicht?</li>
<li>Wo und wann wird verbraucht gebucht, damit der Bestand im System stimmt?</li>
</ul>
<div class="tip"><b>Merksatz:</b> Ein gut laufender Supermarkt ist meist ein eingespieltes manuelles System. Ein EWM-Projekt muss ihn abbilden, ohne ihn langsamer zu machen. Nimm dir Zeit, den heutigen Ablauf vor Ort genau aufzunehmen.</div>
`,
        quiz: [
          ['Welche zwei Nachschubkreise gibt es beim Supermarkt-Konzept?', 'Zentrallager zum Supermarkt und Supermarkt zur Linie.'],
          ['Wie wird der Supermarkt in EWM typischerweise abgebildet?', 'Als eigener Lagertyp mit Fixplätzen und Min/Max-Nachschub; die Linie als Produktionsversorgungsbereich (PSA).'],
          ['Was ist ein Routenzug auf Englisch?', 'Tugger train oder milk run.'],
        ],
      },
      {
        id: 'interne-prozesse',
        title: 'Nachschub, Umbuchung und Inventur',
        minutes: 12,
        body: `
<h3>Interne Lagerprozesse</h3>
<ul>
<li>{{Nachschub|replenishment}}: planmäßig, bedarfsgesteuert, automatisch oder per Auftrag</li>
<li>{{Umlagerung|internal stock transfer / ad hoc movement}}: Ware im Lager umsetzen</li>
<li>{{Umbuchung|posting change}}: Bestandsart ändern, z. B. von Qualitätsprüfung auf frei verwendbar</li>
<li>{{Lageroptimierung|warehouse reorganization / slotting}}: Plätze nach Umschlagshäufigkeit neu zuordnen</li>
</ul>
<h3>Inventur</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th></tr>
<tr><td>Stichtagsinventur</td><td>annual physical inventory</td></tr>
<tr><td>Permanente Inventur</td><td>continuous physical inventory</td></tr>
<tr><td>Cycle Counting</td><td>cycle counting</td></tr>
<tr><td>Nullkontrolle</td><td>zero stock check</td></tr>
<tr><td>Niedrigbestandsinventur</td><td>low stock check</td></tr>
<tr><td>Differenzanalysator</td><td>difference analyzer</td></tr>
<tr><td>Inventurbeleg</td><td>physical inventory document</td></tr>
</table>
<p>Differenzen werden in EWM gesammelt und über den {{Differenzanalysator|difference analyzer}} (/SCWM/DIFF_ANALYZER) ins ERP gebucht. Das ist auch eine Finanzfrage: Klär früh mit Controlling, wer Differenzen freigibt.</p>
`,
        quiz: [
          ['Was ist eine Umbuchung in EWM?', 'Posting change: Änderung von Bestandsattributen wie Bestandsart, ohne dass Ware zwingend bewegt wird.'],
        ],
      },
      {
        id: 'projekt',
        title: 'Ein EWM-Projekt steuern',
        minutes: 18,
        body: `
<h3>Phasen nach SAP Activate</h3>
<table>
<tr><th>Phase</th><th>Englisch</th><th>Was du als Kundenvertreter tust</th></tr>
<tr><td>Vorbereiten</td><td>Prepare</td><td>Ziele, Umfang, Team, Partner, Budget klären</td></tr>
<tr><td>Erkunden</td><td>Explore</td><td>{{Fit-to-Standard-Workshops|fit-to-standard workshops}}, {{Gap-Liste|gap list}}, Lösungsdesign abnehmen</td></tr>
<tr><td>Realisieren</td><td>Realize</td><td>Customizing begleiten, Stammdaten aufbauen, Tests (Einzel-, Integrations-, Abnahmetest)</td></tr>
<tr><td>Bereitstellen</td><td>Deploy</td><td>{{Schulung|training}}, {{Umstellung|cutover}}, Go-live</td></tr>
<tr><td>Betreiben</td><td>Run</td><td>{{Hypercare|hypercare}}, Übergabe an den Support</td></tr>
</table>
<h3>Typische Workstreams in einem EWM-Projekt</h3>
<ul>
<li>Wareneingang, Warenausgang, Produktionsversorgung, interne Prozesse</li>
<li>{{Schnittstellen|interfaces}}: ERP, Fördertechnik, Etikettendruck, Versanddienstleister</li>
<li>{{Stammdaten und Datenmigration|master data and data migration}}: Lagerplätze, Produkte, Packspezifikationen, Anfangsbestand</li>
<li>{{Hardware|hardware}}: Scanner, Drucker, WLAN-Abdeckung im Lager</li>
<li>{{Berechtigungen|authorizations}} und {{Rollen|roles}}</li>
<li>{{Veränderungsmanagement|change management}} und Schulung</li>
</ul>
<h3>Teststufen</h3>
<ul>
<li>{{Modultest|unit test}}</li>
<li>{{Integrationstest|system integration test (SIT)}}: inklusive ERP, Fördertechnik und Druck</li>
<li>{{Abnahmetest|user acceptance test (UAT)}}: durch die Key User</li>
<li>{{Lasttest|performance / volume test}}: Spitzenlast im Lager simulieren</li>
<li>{{Generalprobe|dress rehearsal}} des Cutovers</li>
</ul>
<h3>Cutover für ein Lager</h3>
<ul>
<li>Lager vor dem Stichtag leer laufen lassen oder Bestand stark reduzieren</li>
<li>{{Anfangsbestand übernehmen|load initial stock}} auf Plätze, oft mit Zählung</li>
<li>Offene Lieferungen und Aufträge sauber abschließen oder übernehmen</li>
<li>{{Notfallplan|fallback plan}}: was passiert, wenn das System am Montag nicht läuft?</li>
</ul>
<h3>Den Partner steuern</h3>
<ul>
<li>Abnahme von Dokumenten nur gegen klare Kriterien</li>
<li>{{Offene-Punkte-Liste|open items list}} und {{Risikoregister|risk register}} selbst führen</li>
<li>Jede Abweichung vom Standard begründen lassen: Wer zahlt die Wartung dieser Erweiterung?</li>
<li>{{Wissenstransfer|knowledge transfer}} früh vertraglich und zeitlich einplanen, damit ihr nach dem Go-live selbst handlungsfähig seid</li>
</ul>
`,
        quiz: [
          ['Wie heißen die SAP-Activate-Phasen?', 'Prepare, Explore, Realize, Deploy, Run (davor optional Discover).'],
          ['Was ist der Unterschied zwischen SIT und UAT?', 'Im SIT testet das Projekt das Zusammenspiel aller Systeme. Im UAT prüfen die Fachanwender, ob die Lösung ihre Anforderungen erfüllt, und nehmen sie ab.'],
        ],
      },
      {
        id: 'transaktionen',
        title: 'Spickzettel: wichtige EWM-Transaktionen',
        minutes: 6,
        body: `
<table>
<tr><th>Transaktion</th><th>Zweck</th></tr>
<tr><td>/SCWM/MON</td><td>Lagerverwaltungsmonitor (warehouse management monitor)</td></tr>
<tr><td>/SCWM/PRDI</td><td>Anlieferungen bearbeiten</td></tr>
<tr><td>/SCWM/PRDO</td><td>Auslieferungsaufträge bearbeiten</td></tr>
<tr><td>/SCWM/RFUI</td><td>RF-Oberfläche (Scanner) im SAP GUI simulieren</td></tr>
<tr><td>/SCWM/PACK</td><td>Packen am Arbeitsplatz</td></tr>
<tr><td>/SCWM/TO_CONF</td><td>Lageraufgaben quittieren</td></tr>
<tr><td>/SCWM/ADHU, /SCWM/ADPROD</td><td>Lageraufgabe ohne Bezugsbeleg für HU bzw. Produkt anlegen</td></tr>
<tr><td>/SCWM/WAVE</td><td>Wellen bearbeiten</td></tr>
<tr><td>/SCWM/MAT1</td><td>Produkt (EWM-Sicht des Materials)</td></tr>
<tr><td>/SCWM/LS01, /SCWM/LS03</td><td>Lagerplatz anlegen bzw. anzeigen</td></tr>
<tr><td>/SCWM/LS10, /SCWM/SBUP</td><td>Lagerplätze generieren bzw. per Upload anlegen</td></tr>
<tr><td>/SCWM/PI_PROCESS</td><td>Inventur bearbeiten</td></tr>
<tr><td>/SCWM/DIFF_ANALYZER</td><td>Inventurdifferenzen ans ERP buchen</td></tr>
<tr><td>/SCWM/IMG oder SPRO</td><td>Customizing EWM</td></tr>
<tr><td>SMQ1, SMQ2</td><td>Ausgangs- und Eingangsqueues prüfen (Integration)</td></tr>
<tr><td>CFM1, CFM2</td><td>CIF-Integrationsmodell anlegen und aktivieren (ECC zu dezentralem EWM)</td></tr>
</table>
<div class="tip">Transaktionen können sich je nach Release leicht unterscheiden. In S/4HANA ersetzen Fiori-Apps einige davon. Prüf im System, was bei euch aktiv ist.</div>
`,
        quiz: [],
      },
    ],
  },

  {
    id: 's4-transformation',
    nr: 5,
    title: 'S/4HANA Transformation',
    en: 'S/4HANA transformation',
    icon: '🚀',
    summary: 'Was bei einer ECC zu S/4HANA Umstellung auf dich zukommt und wie sie mit EWM zusammenhängt.',
    lessons: [
      {
        id: 'vorgehen',
        title: 'Vorgehen und Themen der Transformation',
        minutes: 15,
        body: `
<h3>Die großen Bausteine</h3>
<ul>
<li>{{Vorstudie|readiness check / discovery}}: SAP Readiness Check zeigt betroffene Funktionen, Eigenentwicklungen und Simplifizierungen</li>
<li>{{Simplifizierungsliste|simplification list}}: Liste aller Funktionen, die sich in S/4 ändern oder wegfallen</li>
<li>{{Eigenentwicklungen bereinigen|custom code adaptation}}: Z-Programme prüfen, viele sind überflüssig</li>
<li>{{Geschäftspartner-Umstellung|customer vendor integration (CVI)}}: Kunden und Lieferanten werden Geschäftspartner</li>
<li>{{Datenbereinigung|data cleansing}} vor der Migration</li>
<li>{{Datenmigration|data migration}} mit dem {{Migration Cockpit|SAP S/4HANA Migration Cockpit}}</li>
<li>{{Prozessharmonisierung|process harmonization}} zwischen Werken und Ländern, gerade bei einem globalen Konzern</li>
<li>{{Clean Core|clean core}}: möglichst Standard, Erweiterungen außerhalb des Kerns (z. B. auf der SAP Business Technology Platform)</li>
</ul>
<h3>Was sich für PP und MM ändert (Auswahl)</h3>
<ul>
<li>MRP Live und neue Fiori-Apps für Disponenten (z. B. Manage Material Coverage)</li>
<li>{{Bestandsbuchung über MATDOC|simplified inventory data model (MATDOC)}}</li>
<li>Materialnummer bis 40 Zeichen</li>
<li>{{Demand-Driven Replenishment|demand-driven replenishment}} als integrierte DDMRP-Funktion, hier hast du Projekterfahrung</li>
<li>{{Advanced Variant Configuration|advanced variant configuration (AVC)}} als neue Variantenkonfiguration, relevant bei konfigurierbaren Geräten</li>
</ul>
<h3>EWM und S/4: die Szenarien</h3>
<table>
<tr><th>Heute</th><th>Nach der Transformation</th><th>Aufwand</th></tr>
<tr><td>Dezentrales EWM an ECC</td><td>Dezentrales EWM bleibt, wird an S/4 umgehängt</td><td>gering bis mittel</td></tr>
<tr><td>Dezentrales EWM an ECC</td><td>Migration auf embedded EWM im S/4</td><td>mittel bis hoch, eigenes Teilprojekt</td></tr>
<tr><td>WM an ECC</td><td>Neuimplementierung EWM im S/4</td><td>hoch</td></tr>
</table>
<div class="tip"><b>Deine Aufgabe:</b> Sorge dafür, dass die EWM-Entscheidung von heute in der S/4-Roadmap dokumentiert ist. Ein Lagerdesign, das sich an embedded EWM orientiert (Standard, wenig Eigenentwicklung), spart später viel Geld.</div>
`,
        quiz: [
          ['Was ist der Clean-Core-Ansatz?', 'Den S/4-Kern möglichst im Standard halten und Erweiterungen außerhalb des Kerns bauen, damit Upgrades einfach bleiben.'],
          ['Was ist CVI?', 'Customer Vendor Integration: die Umstellung von Debitoren und Kreditoren auf das Geschäftspartnermodell.'],
        ],
      },
    ],
  },

  {
    id: 'kommunikation',
    nr: 6,
    title: 'Workshops und Kommunikation',
    en: 'Workshops and communication',
    icon: '🗣️',
    summary: 'Sätze und Vorlagen auf Deutsch und Englisch für Workshops, Statusmeetings und die Arbeit mit dem Partner.',
    lessons: [
      {
        id: 'saetze',
        title: 'Nützliche Sätze für Meetings',
        minutes: 10,
        body: `
<h3>Workshop leiten</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th></tr>
<tr><td>Lassen Sie uns mit dem heutigen Ablauf starten.</td><td>Let's start with how the process works today.</td></tr>
<tr><td>Was passiert, wenn das Material nicht da ist?</td><td>What happens if the material is not available?</td></tr>
<tr><td>Wie oft kommt dieser Sonderfall vor?</td><td>How often does this exception occur?</td></tr>
<tr><td>Können wir das mit dem SAP-Standard abdecken?</td><td>Can we cover this with SAP standard?</td></tr>
<tr><td>Das nehmen wir als offenen Punkt auf.</td><td>Let's capture that as an open item.</td></tr>
<tr><td>Wer ist dafür verantwortlich?</td><td>Who owns this?</td></tr>
<tr><td>Bis wann brauchen wir eine Entscheidung?</td><td>When do we need a decision by?</td></tr>
</table>
<h3>Mit dem Implementierungspartner</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th></tr>
<tr><td>Ist das im vereinbarten Umfang enthalten?</td><td>Is this within the agreed scope?</td></tr>
<tr><td>Bitte schicken Sie uns eine Aufwandsschätzung.</td><td>Please send us an effort estimate.</td></tr>
<tr><td>Welche Risiken sehen Sie für den Go-live?</td><td>What risks do you see for go-live?</td></tr>
<tr><td>Wir brauchen das als Standardlösung, ohne Eigenentwicklung.</td><td>We need a standard solution without custom development.</td></tr>
<tr><td>Wie stellen wir den Wissenstransfer sicher?</td><td>How do we ensure knowledge transfer?</td></tr>
</table>
<h3>Statusbericht</h3>
<ul>
<li>{{im Plan|on track}}, {{gefährdet|at risk}}, {{kritisch|off track}}</li>
<li>{{Meilenstein|milestone}}, {{Abhängigkeit|dependency}}, {{Eskalation|escalation}}</li>
<li>{{Lenkungsausschuss|steering committee}}, {{Entscheidungsvorlage|decision paper}}</li>
<li>{{Projektumfang|scope}}, {{Umfangsausweitung|scope creep}}, {{Änderungsantrag|change request}}</li>
<li>{{Lastenheft|business requirements document}}, {{Pflichtenheft / Fachkonzept|functional specification}}</li>
</ul>
`,
        quiz: [
          ['Wie sagt man "Das nehmen wir als offenen Punkt auf" auf Englisch?', "Let's capture that as an open item."],
          ['Was ist scope creep?', 'Die schleichende Ausweitung des Projektumfangs ohne formale Entscheidung.'],
        ],
      },
    ],
  },
];
