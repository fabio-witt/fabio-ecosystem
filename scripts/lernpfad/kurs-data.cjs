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
<h3>Programme, die du kennen solltest</h3>
<p>In den Geschäftsberichten nennt METTLER TOLEDO seit Jahren eigene Programme. Die Namen fallen intern oft, darum lohnt es sich, sie zu kennen (Details am besten intern nachfragen):</p>
<ul>
<li><b>Spinnaker:</b> Vertriebs- und Marketingprogramm, datengetriebene Kundenansprache</li>
<li><b>Stern Drive:</b> Programm für Produktivität und Kosten in Produktion und Supply Chain</li>
<li><b>Blue Ocean:</b> globales Programm für gemeinsame Prozesse und Shared Services auf Basis einer einheitlichen SAP-Vorlage</li>
</ul>
<p>Für ein EWM-Projekt heißt das: Es gibt vermutlich eine globale SAP-Vorlage (Template), an der sich ein Standort orientieren muss. Frag früh, wie stark lokale Abweichungen erlaubt sind.</p>
<div class="tip"><b>Für deinen Start:</b> Frag in den ersten Wochen, welche Produktlinien in Greifensee gefertigt werden, wie viele Materialnummern im Lager sind und ob mit Chargen oder Serialnummern gearbeitet wird. Das bestimmt das EWM-Design stark.</div>
`,
        quiz: [
          ['Welche drei Geschäftsbereiche hat METTLER TOLEDO?', 'Laboratory, Industrial und Food Retail. Laboratory ist der größte.'],
          ['Warum sind Chargen und Serialnummern hier besonders wichtig?', 'Präzisionsmessgeräte unterliegen hohen Qualitäts- und Compliance-Anforderungen; man muss jedes Gerät und seine Komponenten zurückverfolgen können.'],
        ],
        mc: [
          ['Welcher Geschäftsbereich ist bei METTLER TOLEDO der größte?', ['Food Retail', 'Industrial', 'Laboratory'], 2, 'Laboratory macht gut die Hälfte des Umsatzes aus.'],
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
        mc: [
          ['Woran scheitern Projekte laut Merksatz meistens?', ['Am Standardfall', 'An Ausnahmeprozessen wie Retouren und Fehlmengen', 'An der Farbe der Oberfläche'], 1, 'Wer die Ausnahmen kennt, gewinnt auf Kundenseite.'],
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
        mc: [
          ['Welche fünf Prozesse kennt das klassische SCOR-Modell?', ['Plan, Source, Make, Deliver, Return', 'Buy, Store, Sell, Ship, Pay', 'Plan, Do, Check, Act, Run'], 0, 'Neuere Versionen ergänzen Orchestrate.'],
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
        mc: [
          ['Was ist safety stock auf Deutsch?', ['Meldebestand', 'Sicherheitsbestand', 'Höchstbestand'], 1, 'Reorder point ist der Meldebestand.'],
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
        mc: [
          ['Warum misst du vor dem Go-live eine Baseline?', ['Damit du später den Nutzen des Projekts zeigen kannst', 'Weil SAP das verlangt', 'Damit die Lagerplätze stimmen'], 0, 'Ohne Ausgangswerte lässt sich keine Verbesserung belegen.'],
        ],
      },
      {
        id: 'lean',
        title: 'Lean und kontinuierliche Verbesserung',
        minutes: 12,
        body: `
<p>In Produktion und Lager hörst du ständig Lean-Begriffe. Viele Hersteller haben eigene Verbesserungsprogramme, und ein EWM-Design muss dazu passen statt dagegen zu arbeiten.</p>
<h3>Grundbegriffe</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th><th>Kurz erklärt</th></tr>
<tr><td>Kontinuierliche Verbesserung</td><td>continuous improvement / kaizen</td><td>Viele kleine Verbesserungen statt einem großen Wurf</td></tr>
<tr><td>Verschwendung</td><td>waste / muda</td><td>Alles, was keinen Wert schafft: Warten, Suchen, unnötige Wege, Bestände</td></tr>
<tr><td>Wertstromanalyse</td><td>value stream mapping</td><td>Material- und Informationsfluss vom Lieferanten bis zum Kunden aufzeichnen</td></tr>
<tr><td>Vor Ort gehen</td><td>gemba walk</td><td>Probleme dort ansehen, wo sie entstehen</td></tr>
<tr><td>Fehlervermeidung</td><td>poka-yoke</td><td>Prozess so gestalten, dass Fehler gar nicht passieren können</td></tr>
<tr><td>Taktzeit</td><td>takt time</td><td>Verfügbare Zeit geteilt durch Kundenbedarf</td></tr>
<tr><td>Arbeitsplatzorganisation</td><td>5S</td><td>Sortieren, Setzen, Säubern, Standardisieren, Selbstdisziplin</td></tr>
</table>
<h3>Lean trifft EWM</h3>
<ul>
<li>Ein Scan ersetzt Papier und Suchen: das ist Verschwendungsabbau, aber nur, wenn der Scan nicht mehr Zeit kostet als vorher.</li>
<li>Kanban und Supermarkt sind Lean-Werkzeuge. EWM kann sie abbilden, soll sie aber nicht verkomplizieren.</li>
<li>Poka-yoke im System: Scan des Platzes und der HU verhindert Fehlgriffe.</li>
<li>Vor jedem Workshop: Gemba. Einen Tag im Lager mitarbeiten bringt mehr als drei Wochen Folien.</li>
</ul>
<div class="tip"><b>Für deinen Start:</b> Frag nach, welche Verbesserungsprogramme am Standort laufen und wer sie verantwortet. Diese Personen sind wichtige Verbündete für das EWM-Projekt.</div>
`,
        mc: [
          ['Was ist ein Gemba Walk?', ['Ein Rundgang vor Ort, wo die Arbeit passiert', 'Ein Management-Meeting', 'Ein Report in SAP'], 0, 'Gemba heißt sinngemäß der Ort des Geschehens.'],
          ['Wie berechnet sich die Taktzeit?', ['Verfügbare Zeit geteilt durch Kundenbedarf', 'Kundenbedarf mal Schichten', 'Durchlaufzeit minus Rüstzeit'], 0, 'Die Taktzeit gibt den Rhythmus vor, in dem produziert werden muss.'],
        ],
      },
      {
        id: 'beschaffung-transport',
        title: 'Beschaffung, Transport und Außenhandel',
        minutes: 14,
        body: `
<p>Ein globaler Hersteller kauft weltweit ein und liefert in über hundert Länder. Diese Begriffe brauchst du in fast jedem Supply-Chain-Meeting.</p>
<h3>Beschaffung</h3>
<ul>
<li>{{Lieferantenbewertung|supplier evaluation}} nach Preis, Qualität, Liefertreue</li>
<li>{{Rahmenvertrag|outline agreement / contract}} und {{Lieferplan|scheduling agreement}} mit {{Lieferabrufen|delivery schedules}}</li>
<li>{{Konsignationslager|consignment stock}}: Ware liegt bei dir, gehört aber bis zur Entnahme dem Lieferanten</li>
<li>{{Lieferantengesteuerter Bestand|vendor managed inventory (VMI)}}: der Lieferant überwacht und füllt deinen Bestand selbst auf</li>
<li>{{Wiederbeschaffungszeit|replenishment lead time}}: Grundlage für Sicherheitsbestand und Disposition</li>
</ul>
<h3>Incoterms 2020: die wichtigsten</h3>
<table>
<tr><th>Klausel</th><th>Bedeutung</th><th>Wer trägt das Risiko unterwegs?</th></tr>
<tr><td>EXW</td><td>Ab Werk: Käufer holt ab</td><td>Käufer, ab Bereitstellung im Werk</td></tr>
<tr><td>FCA</td><td>Frei Frachtführer</td><td>Käufer, ab Übergabe an den Frachtführer</td></tr>
<tr><td>DAP</td><td>Geliefert benannter Ort, unverzollt</td><td>Verkäufer bis zum Bestimmungsort</td></tr>
<tr><td>DDP</td><td>Geliefert verzollt</td><td>Verkäufer, inklusive Zoll und Einfuhrabgaben</td></tr>
</table>
<h3>Außenhandel</h3>
<ul>
<li>{{Zolltarifnummer|customs tariff number / HS code}} für jedes exportierte Produkt</li>
<li>{{Präferenzursprung|preferential origin}}: senkt Zölle, z. B. im Handel zwischen der Schweiz und der EU, braucht saubere Stücklisten- und Lieferantendaten</li>
<li>{{Exportkontrolle|export control}}: manche Messgeräte und Komponenten können {{Güter mit doppeltem Verwendungszweck|dual-use goods}} sein und brauchen eine Prüfung oder Genehmigung</li>
<li>{{Sanktionslistenprüfung|sanctioned party screening}} für Kunden und Empfänger</li>
<li>In SAP oft über {{SAP Global Trade Services (GTS)|SAP Global Trade Services}}; Transporte über {{SAP Transportation Management (TM)|SAP Transportation Management}}</li>
</ul>
<div class="tip"><b>Brücke zu EWM:</b> Exportdokumente, Gewichte, Packstücke und Serialnummern entstehen im Lager. Kläre früh, welche Daten der Versand für Zoll und Spedition liefern muss.</div>
`,
        mc: [
          ['Bei welcher Incoterms-Klausel trägt der Verkäufer auch Zoll und Einfuhrabgaben?', ['EXW', 'FCA', 'DDP'], 2, 'DDP heißt Delivered Duty Paid, geliefert verzollt.'],
          ['Was ist ein Konsignationslager?', ['Ware liegt beim Kunden, gehört aber bis zur Entnahme dem Lieferanten', 'Ein Lager nur für Retouren', 'Ein Zolllager'], 0, 'Bezahlt wird erst bei Entnahme.'],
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
        mc: [
          ['Wann endet die Standardwartung für SAP ECC 6.0 (EHP 6 bis 8)?', ['Ende 2025', 'Ende 2027', 'Ende 2035'], 1, 'Erweiterte Wartung gegen Aufpreis gibt es bis Ende 2030.'],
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
    summary: 'Der Hauptkurs: Architektur, Lagerstruktur, Wareneingang, Warenausgang, Produktionsversorgung, Chargen und Serialnummern, Inventur, Projekt, Betrieb, Migration von WM, Fallstudie und Abschlusstest.',
    publicSummary: 'Architektur, Lagerstruktur, Wareneingang, Warenausgang, Produktionsversorgung, Chargen und Serialnummern, Inventur, Projekt, Betrieb, Migration von WM, Fallstudie und Abschlusstest.',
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
<p><b>Wichtig:</b> Embedded EWM geht nur, wenn das ERP selbst S/4HANA ist. Solange <mt>Mettler Toledo</mt><pub>ein Unternehmen</pub> auf ECC ist, bedeutet EWM fast zwangsläufig ein {{dezentrales System|decentralized system}}.</p>
<h3>Integration ECC mit dezentralem EWM</h3>
<ul>
<li><b>Stammdaten</b> (Material, Werk, Lieferanten, Kunden): beim älteren SCM EWM klassisch über das {{Core Interface (CIF)|Core Interface (CIF)}}. Bei dezentralem EWM auf S/4HANA empfiehlt SAP seit Release 1809 die Verteilung per {{ALE und IDocs|ALE / IDocs}} (z. B. MATMAS für Materialien, DEBMAS für Kunden, CREMAS für Lieferanten). Welcher Weg genutzt wird, im Projekt klären.</li>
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
          ['Über welche Mechanismen sind ERP und dezentrales EWM verbunden?', 'Belege wie Lieferungen über qRFC-Queues; Stammdaten beim älteren SCM EWM über CIF, bei dezentralem EWM auf S/4HANA meist per ALE/IDoc.'],
        ],
        mc: [
          ['Welche EWM-Variante ist Teil des S/4HANA-ERP?', ['Dezentrales EWM auf S/4HANA', 'Embedded EWM', 'SCM EWM 9.x'], 1, 'Embedded EWM läuft im selben System und auf derselben Datenbank wie das ERP.'],
          ['Welche Funktion gehört typischerweise zu Advanced Warehouse Management?', ['Lagerplatzverwaltung', 'Materialflusssystem (MFS) für Fördertechnik', 'Wareneingang buchen'], 1, 'MFS, Yard Management, Labor Management, Kitting und VAS zählen zu Advanced. Die genaue Abgrenzung hängt von den aktuellen Lizenzbedingungen ab.'],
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
<tr><td>Lagernummer</td><td>warehouse number</td><td><mt>GR01 Greifensee Hauptlager</mt><pub>W001 Hauptlager</pub></td></tr>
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
        mc: [
          ['Was ist die oberste Ebene der EWM-Lagerstruktur?', ['Lagertyp', 'Lagernummer', 'Aktivitätsbereich'], 1, 'Die Lagernummer steht für das ganze Lager; darunter folgen Lagertyp, Lagerbereich und Lagerplatz.'],
          ['Was beschreibt ein Quant?', ['Den Bestand eines Produkts mit gleichen Eigenschaften auf einem Platz', 'Eine Gruppe von Lagerplätzen', 'Eine Verpackungsstufe'], 0, 'Bestände mit unterschiedlichen Eigenschaften, etwa Chargen, bilden getrennte Quants.'],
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
        mc: [
          ['Wer bündelt Lageraufgaben zu einem Arbeitspaket?', ['Die Welle', 'Der Lagerauftrag', 'Die Lagerprozessart'], 1, 'Der Lagerauftrag wird über Lagerauftragserstellungsregeln (WOCR) gebildet.'],
          ['Welche Transaktion ist der zentrale Monitor in EWM?', ['/SCWM/MON', '/SCWM/PACK', 'MD04'], 0, 'Im Lagerverwaltungsmonitor siehst du Bestände, Lageraufgaben, Lieferungen, Wellen und Ressourcen.'],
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
        mc: [
          ['Was passiert beim Dekonsolidieren?', ['Gemischte Ladungsträger werden auf mehrere Ziel-HUs aufgeteilt', 'Ware wird verschrottet', 'Die Lieferung wird storniert'], 0, 'Dekonsolidierung ist ein typischer Zwischenschritt vor der Einlagerung.'],
          ['Welcher Prozess wird in Workshops fast immer vergessen?', ['Einlagerung', 'Retouren', 'Wareneingang buchen'], 1, 'Kundenretouren und Rücklieferungen brauchen eigene Prozesse und Prüfungen.'],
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
        mc: [
          ['Was ist zweistufige Kommissionierung?', ['Erst Sammelentnahme, dann Verteilung auf Aufträge', 'Zwei Mitarbeiter kommissionieren denselben Auftrag', 'Kommissionieren und Verladen am selben Tag'], 0, 'Sie lohnt sich, wenn viele Aufträge dieselben Produkte enthalten.'],
          ['Wann wird der Warenausgang gebucht?', ['Vor dem Kommissionieren', 'Nach dem Verladen, mit Rückmeldung ans ERP', 'Bei der Wellenfreigabe'], 1, 'Erst mit dem Warenausgang verlässt der Bestand das Lager auch im ERP.'],
        ],
      },
      {
        id: 'produktionsversorgung',
        title: 'Produktionsversorgung',
        minutes: 18,
        body: `
<p>Für einen Hersteller ist das der wichtigste EWM-Prozess, und genau hier verbinden sich EWM und PP.<mt> Hier hast du mit deinem PP-Wissen einen Vorsprung.</mt></p>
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
        mc: [
          ['Was ist ein Produktionsversorgungsbereich (PSA)?', ['Der Bereitstellplatz an der Linie', 'Ein Fertigungsauftrag', 'Eine Welle für die Produktion'], 0, 'Die PSA ist das Ziel der Bereitstellung.'],
          ['Welche Bereitstellungsart passt zu Normteilen in Behältern mit Kanban?', ['Kommissionierteile', 'Kistenteile', 'Exportteile'], 1, 'Kistenteile werden in ganzen Behältern bereitgestellt und über Bedarf oder Kanban nachgefüllt.'],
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
        mc: [
          ['Was löst im Zugprinzip den Nachschub aus?', ['Die Prognose', 'Der tatsächliche Verbrauch', 'Der Monatsabschluss'], 1, 'Pull bedeutet: Nachschub folgt dem Verbrauch.'],
          ['Wie bildest du den Kreis Zentrallager zum Supermarkt in EWM meist ab?', ['Über Nachschub auf Fixplätze nach Min/Max', 'Über Auslieferungsaufträge', 'Über Inventur'], 0, 'Planmäßiger oder automatischer Nachschub füllt die Supermarktplätze.'],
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
        mc: [
          ['Was zeigt der Differenzanalysator?', ['Inventurdifferenzen, die ins ERP gebucht werden', 'Fehler in den Queues', 'Offene Wellen'], 0, 'Über /SCWM/DIFF_ANALYZER werden Differenzen geprüft und gebucht.'],
          ['Was ist Cycle Counting?', ['Regelmäßiges Zählen ausgewählter Plätze oder Produkte über das Jahr', 'Zählen nur am Jahresende', 'Zählen nur leerer Plätze'], 0, 'Häufig nach ABC-Klassen: A-Teile öfter als C-Teile.'],
        ],
      },
      {
        id: 'chargen-serial-qualitaet',
        title: 'Chargen, Serialnummern und Qualitätsprüfung',
        minutes: 16,
        desc: 'Chargen, Serialnummern und Qualitätsprüfung in SAP EWM: Chargenfindung, FEFO, Serialnummernpflicht auf drei Ebenen und die Quality Inspection Engine (QIE).',
        body: `
<p>Bei Herstellern von Messgeräten, Medizintechnik oder Elektronik ist {{Rückverfolgbarkeit|traceability}} Pflicht. In EWM betrifft das drei Themen: Chargen, Serialnummern und die Qualitätsprüfung.<mt> Für Mettler Toledo sind alle drei zentral.</mt></p>
<h3>Chargen in EWM</h3>
<ul>
<li>Ob ein Material {{chargenpflichtig|batch managed}} ist, steht im ERP-Materialstamm. Die {{Chargenklassifizierung|batch classification}} (z. B. Herstelldatum, Verfallsdatum) kommt ebenfalls aus dem ERP.</li>
<li>In EWM ist die Charge Teil des {{Quants|quant}}: Bestände verschiedener Chargen auf demselben Platz bleiben getrennt.</li>
<li>Die Charge kann schon in der ERP-Lieferung stehen oder erst in EWM beim Kommissionieren bestimmt werden ({{Chargenfindung|batch determination}}).</li>
<li>Bei haltbarkeitspflichtiger Ware sorgt {{FEFO|first expired, first out}} mit dem {{Mindesthaltbarkeitsdatum|shelf life expiration date (SLED)}} dafür, dass die älteste Ware zuerst geht.</li>
</ul>
<h3>Serialnummern: drei Ebenen</h3>
<p>Die {{Serialnummernpflicht|serial number requirement}} wird je Produkt und Lagernummer festgelegt. Grob gibt es drei Stufen:</p>
<table>
<tr><th>Ebene</th><th>Was EWM weiß</th><th>Aufwand im Lager</th></tr>
<tr><td>Belegebene</td><td>Welche Serialnummern in einer Lieferung stecken, z. B. für den Lieferschein</td><td>Gering: einmal beim Wareneingang oder Versand erfassen</td></tr>
<tr><td>Lagernummernebene</td><td>Welche Serialnummern in der Lagernummer liegen, aber nicht auf welchem Platz</td><td>Mittel</td></tr>
<tr><td>Bestandsebene</td><td>Jede Serialnummer auf ihrem genauen Platz und in ihrer HU</td><td>Hoch: bei jeder Bewegung scannen</td></tr>
</table>
<p>Die höchste Stufe klingt verlockend, kostet aber bei jedem Griff Zeit. Wähle sie nur, wenn das Geschäft die genaue Platzinformation wirklich braucht.</p>
<h3>Qualitätsprüfung</h3>
<ul>
<li>EWM nutzt die {{Quality Inspection Engine (QIE)|Quality Inspection Engine (QIE)}}. Sie arbeitet mit QM im ERP zusammen, wo die {{Prüflose|inspection lots}} und {{Verwendungsentscheide|usage decisions}} entstehen.</li>
<li>Über {{Prüfregeln|inspection rules}} legst du fest, was geprüft wird: z. B. jede Anlieferung eines neuen Lieferanten, bestimmte Produkte oder eine {{Zählung|counting}} beim Wareneingang.</li>
<li>Ware in Prüfung liegt in einer eigenen {{Bestandsart|stock type}}, z. B. Q-Bestand, oft auf einem {{Prüfplatz|quality inspection work center}}.</li>
<li>Nach dem {{Prüfentscheid|inspection decision}} folgt eine {{Folgeaktion|follow-up action}}: einlagern, sperren, an den Lieferanten zurück oder verschrotten.</li>
</ul>
<h3>Bestandsarten in EWM</h3>
<table>
<tr><th>Deutsch</th><th>Englisch</th><th>Kurz erklärt</th></tr>
<tr><td>Frei verwendbar</td><td>unrestricted use</td><td>F1 noch in Einlagerung, F2 im Lager</td></tr>
<tr><td>Qualitätsprüfung</td><td>quality inspection</td><td>Q1 und Q2, nicht verfügbar für Aufträge</td></tr>
<tr><td>Gesperrt</td><td>blocked</td><td>B1 und B2, z. B. beschädigte Ware</td></tr>
</table>
<div class="tip"><b>Designfragen:</b> Welche Produkte sind chargen- oder serialnummernpflichtig, und auf welcher Ebene? Wer entscheidet über Prüfungen, QM im ERP oder das Lager? Wird erst geprüft und dann eingelagert, oder darf Ware in Prüfung schon auf einen Lagerplatz?</div>
`,
        quiz: [
          ['Warum ist die Serialnummernpflicht auf Bestandsebene teuer?', 'Weil jede Bewegung im Lager das Scannen jeder einzelnen Serialnummer verlangt. Das kostet bei jedem Griff Zeit.'],
        ],
        mc: [
          ['Was bedeutet FEFO?', ['First in, first out', 'First expired, first out', 'Fixed entry, fixed output'], 1, 'FEFO lagert die Ware mit dem frühesten Verfallsdatum zuerst aus.'],
          ['Welche Komponente steuert in EWM die Qualitätsprüfung?', ['Quality Inspection Engine (QIE)', 'Core Interface (CIF)', 'Post Processing Framework (PPF)'], 0, 'Die QIE arbeitet mit den Prüfregeln in EWM und mit QM im ERP zusammen.'],
          ['Auf welcher Serialnummern-Ebene weiß EWM den genauen Lagerplatz jeder Nummer?', ['Belegebene', 'Lagernummernebene', 'Bestandsebene'], 2, 'Nur auf Bestandsebene wird jede Serialnummer mit Platz und HU geführt.'],
        ],
      },
      {
        id: 'hu-packen-druck',
        title: 'Handling Units, Packen, Druck und mobile Geräte',
        minutes: 14,
        desc: 'Handling Units, Packspezifikationen, SSCC, Packen am Arbeitsplatz, Etikettendruck über das PPF und RF-Geräte in SAP EWM.',
        body: `
<h3>Handling Units</h3>
<ul>
<li>Eine {{Handling Unit (HU)|handling unit}} ist Packmittel plus Inhalt, z. B. eine Palette mit drei Kartons. HUs können {{geschachtelt|nested}} sein: Kartons auf einer Palette, Geräte im Karton.</li>
<li>Die HU-Nummer ist oft eine {{SSCC|Serial Shipping Container Code}}, die 18-stellige GS1-Nummer auf dem Versandetikett.</li>
<li>Pro Lagertyp legst du fest, ob dort mit HUs gearbeitet werden muss ({{HU-Pflicht|HU requirement}}). Hochregale sind meist HU-pflichtig, Fachbodenregale mit Kleinteilen oft nicht.</li>
</ul>
<h3>Packspezifikationen</h3>
<p>Die {{Packspezifikation|packaging specification}} beschreibt, wie ein Produkt verpackt wird: Stufe 1 zehn Stück im Karton, Stufe 2 vierzig Kartons auf der Palette. EWM findet die passende Spezifikation über die {{Konditionstechnik|condition technique}} und nutzt sie beim Einlagern, Kommissionieren und Versenden. Fehlen Packspezifikationen, fehlt dem System oft die Grundlage für die Platzfindung.</p>
<h3>Packen</h3>
<ul>
<li>{{Packen am Arbeitsplatz|packing at a work center}} mit /SCWM/PACK: Ware aus Kommissionier-HUs in Versand-HUs umpacken, wiegen, Etikett drucken</li>
<li>{{Packen beim Kommissionieren|pick and pack}}: der Kommissionierer packt direkt in den Versandkarton</li>
<li>{{Packkontrolle|pack check}}: jedes Teil wird gescannt, sinnvoll bei Serialnummern oder Exportware</li>
</ul>
<h3>Druck</h3>
<ul>
<li>Etiketten, Lieferscheine und Packlisten werden über das {{Post Processing Framework (PPF)|Post Processing Framework (PPF)}} ausgelöst: eine {{Aktion|action}} hängt am Beleg und druckt zur richtigen Zeit.</li>
<li>Formulare sind meist {{Adobe Forms|Adobe Forms}} oder Smart Forms; Etikettendrucker arbeiten oft mit ZPL.</li>
<li>Über die {{Druckerfindung|printer determination}} landet das Etikett am Drucker neben dem Packtisch.</li>
</ul>
<h3>Mobile Geräte</h3>
<ul>
<li>Das {{RF-Framework|RF framework}} liefert Scannerdialoge für alle Standardprozesse. Bildschirme lassen sich ohne Programmierung anpassen ({{Personalisierung|personalization}}).</li>
<li>Für einige Prozesse gibt es in S/4HANA auch Fiori-Apps für Smartphones und Tablets.</li>
<li>Plane früh: WLAN-Abdeckung im ganzen Lager, Geräte mit gutem Scanner, Ladestationen und ein Testgerät für jeden Workshop.</li>
</ul>
<div class="tip"><b>Praxis:</b> Teste den Druck im Integrationstest mit den echten Druckern und Etiketten. Ein Etikett, das nicht passt oder sich nicht scannen lässt, kann am Go-live-Tag den ganzen Versand stoppen.</div>
`,
        quiz: [
          ['Wozu braucht EWM Packspezifikationen?', 'Sie beschreiben die Verpackungsstufen eines Produkts und sind Grundlage für Platzfindung, Kommissionierung und Versand.'],
        ],
        mc: [
          ['Was ist eine SSCC?', ['Eine 18-stellige GS1-Nummer für Versandeinheiten', 'Ein Lagertyp für Kleinteile', 'Eine Transaktion zum Packen'], 0, 'Die SSCC (Serial Shipping Container Code) kennzeichnet eine Versandeinheit eindeutig, oft ist sie die HU-Nummer.'],
          ['Welches Framework löst in EWM den Etikettendruck aus?', ['RF-Framework', 'Post Processing Framework (PPF)', 'Core Interface (CIF)'], 1, 'Das PPF steuert Aktionen wie Druck an Belegen.'],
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
        mc: [
          ['In welcher SAP-Activate-Phase finden die Fit-to-Standard-Workshops statt?', ['Prepare', 'Explore', 'Deploy'], 1, 'In Explore wird die Lösung gegen den Standard geprüft und die Gap-Liste erstellt.'],
          ['Was gehört zwingend zu einem Lager-Cutover?', ['Ein Notfallplan für die ersten Tage', 'Ein neues Firmenlogo', 'Eine neue Materialnummernlogik'], 0, 'Was passiert, wenn das System am Montag nicht läuft? Diese Frage muss vor dem Go-live beantwortet sein.'],
        ],
      },
      {
        id: 'betrieb',
        title: 'EWM im Betrieb: Monitoring und typische Fehlerbilder',
        minutes: 14,
        desc: 'SAP EWM im Betrieb: tägliches Monitoring, Queues, Anwendungsprotokoll, Hintergrundjobs, Supportmodell und typische Fehlerbilder mit Lösungsweg.',
        body: `
<p>Nach dem Go-live entscheidet der Betrieb, ob das Lager mit EWM zufrieden ist. Wer die typischen Fehlerbilder kennt, löst die meisten Störungen in Minuten.</p>
<h3>Der tägliche Blick</h3>
<ul>
<li>{{Lagerverwaltungsmonitor|warehouse management monitor}} (/SCWM/MON): offene Lageraufgaben, alte Lieferungen, Wellen, Ressourcen</li>
<li>{{Queues|qRFC queues}} (SMQ1, SMQ2): bei dezentralem EWM die wichtigste Stelle, wenn Belege zwischen ERP und EWM hängen</li>
<li>{{Anwendungsprotokoll|application log}} (SLG1): warum eine Lageraufgabe nicht erzeugt wurde oder eine Buchung scheiterte</li>
<li>{{Hintergrundjobs|background jobs}}: z. B. Wellenfreigabe, Nachschub, Inventur, Bereinigung alter Daten</li>
</ul>
<h3>Typische Fehlerbilder</h3>
<table>
<tr><th>Symptom</th><th>Häufige Ursache</th><th>Wo schauen</th></tr>
<tr><td>Lieferung kommt nicht im EWM an</td><td>Queue hängt, Stammdaten fehlen im EWM</td><td>SMQ1 im ERP, SMQ2 im EWM, Fehlertext der Queue</td></tr>
<tr><td>Keine Lageraufgabe zur Einlagerung</td><td>Kein passender Platz, Lagertypfindung oder Packspezifikation fehlt</td><td>Anwendungsprotokoll, Customizing der Einlagerungsstrategie</td></tr>
<tr><td>Bestand in ERP und EWM verschieden</td><td>Buchung hängt in einer Queue oder wurde manuell nur in einem System gebucht</td><td>Bestandsabgleich ERP und EWM, Queues</td></tr>
<tr><td>Etikett wird nicht gedruckt</td><td>PPF-Aktion fehlerhaft, Drucker nicht gefunden</td><td>PPF-Aktionen am Beleg, Druckerfindung</td></tr>
<tr><td>Scanner zeigt keine Arbeit</td><td>Ressource hängt an falscher Queue oder ist noch angemeldet</td><td>Ressourcen im Monitor</td></tr>
</table>
<h3>Supportmodell</h3>
<ul>
<li>{{Key User|key user}} im Lager lösen einfache Fälle selbst und kennen die Abläufe</li>
<li>{{1st Level Support|first-level support}} nimmt Meldungen auf und priorisiert</li>
<li>{{2nd Level Support|second-level support}} (interne IT oder Partner) analysiert im System</li>
<li>SAP selbst nur bei echten Produktfehlern, über eine {{Meldung an SAP|SAP incident}}</li>
</ul>
<div class="tip"><b>Praxis:</b> Lege für die ersten Wochen nach dem Go-live eine Liste der Top 10 Fehlerbilder mit Lösungsweg an und hänge sie an den Key-User-Arbeitsplatz. Jede neue Störung wird ergänzt. So entsteht dein Betriebshandbuch fast von selbst.</div>
`,
        quiz: [
          ['Wo suchst du zuerst, wenn eine Lieferung nicht im dezentralen EWM ankommt?', 'In den Queues: SMQ1 im ERP (Ausgang) und SMQ2 im EWM (Eingang). Der Fehlertext zeigt meist fehlende Stammdaten oder Customizing.'],
        ],
        mc: [
          ['Welche Transaktion zeigt, warum eine Lageraufgabe nicht erzeugt wurde?', ['SLG1 (Anwendungsprotokoll)', 'VL01N', 'MD04'], 0, 'Im Anwendungsprotokoll stehen die Meldungen der Lageraufgabenerstellung.'],
          ['Ein Bestand stimmt in ERP und EWM nicht überein. Was ist eine häufige Ursache?', ['Eine Buchung hängt in einer Queue', 'Der Lagerplatz ist zu klein', 'Die Welle wurde zu früh freigegeben'], 0, 'Hängende Queues sind bei dezentralem EWM die häufigste Ursache für Bestandsdifferenzen zwischen den Systemen.'],
        ],
      },
      {
        id: 'migration-wm',
        title: 'Von SAP WM nach EWM',
        minutes: 12,
        desc: 'Migration von SAP WM (LE-WM) nach SAP EWM: Begriffe im Vergleich, was neu ist, Vorgehen und typische Stolpersteine.',
        body: `
<p>Viele Unternehmen arbeiten noch mit dem klassischen {{SAP WM|SAP Warehouse Management (LE-WM)}}. In S/4HANA ist WM nur noch über das Kompatibilitätspaket nutzbar; der Nachfolger ist EWM, für einfache Lager auch {{Stock Room Management|stock room management}}.</p>
<h3>Begriffe im Vergleich</h3>
<table>
<tr><th>SAP WM</th><th>SAP EWM</th></tr>
<tr><td>Transportbedarf (transfer requirement)</td><td>Lageranforderung (warehouse request)</td></tr>
<tr><td>Transportauftrag (transfer order)</td><td>Lageraufgabe und Lagerauftrag (warehouse task, warehouse order)</td></tr>
<tr><td>WM-Bewegungsart (WM movement type)</td><td>Lagerprozessart (warehouse process type)</td></tr>
<tr><td>Lagernummer, Lagertyp, Lagerbereich, Lagerplatz</td><td>gleich, plus Aktivitätsbereich und Lagertyprollen</td></tr>
<tr><td>Kommissionierbereich</td><td>Aktivitätsbereich (activity area)</td></tr>
<tr><td>Quant</td><td>Quant</td></tr>
</table>
<h3>Was in EWM neu ist</h3>
<ul>
<li>Durchgängige Arbeit mit {{Handling Units|handling units}}</li>
<li>{{Prozessorientierte Lagersteuerung|process-oriented storage control (POSC)}} für mehrstufige Abläufe</li>
<li>{{Wellen|waves}}, {{Ressourcen|resources}} und {{Queues|queues}} zur Steuerung der Arbeit</li>
<li>{{RF-Framework|RF framework}} statt selbst gebauter Scannerdialoge</li>
<li>Qualitätsprüfung mit der {{QIE|Quality Inspection Engine}}</li>
</ul>
<h3>Vorgehen</h3>
<ul>
<li>Nicht eins zu eins umbauen: Prozesse neu aufnehmen und gegen den EWM-Standard prüfen ({{Fit-to-Standard|fit-to-standard}}).</li>
<li>Eigenentwicklungen aus WM einzeln bewerten. Viele sind in EWM Standard, manche überflüssig.</li>
<li>Daten migrieren: Lagerplätze, Produkte mit Lagerdaten, Packspezifikationen und Bestände. SAP liefert dafür je nach Release Hilfswerkzeuge; prüfe im System, welche verfügbar sind.</li>
<li>Zeit für Schulung einplanen: Die Oberfläche und viele Begriffe sind neu, auch für erfahrene WM-Anwender.</li>
</ul>
<div class="tip"><b>Merksatz:</b> Ein WM-Lager in EWM nachzubauen bringt die Kosten von EWM ohne seinen Nutzen. Nutze die Migration, um Prozesse zu vereinfachen.</div>
`,
        mc: [
          ['Was entspricht dem WM-Transportauftrag in EWM?', ['Lageraufgabe und Lagerauftrag', 'Welle', 'Produktionsmaterialanforderung'], 0, 'Der Transportauftrag aus WM wird in EWM zur Lageraufgabe; mehrere Lageraufgaben bündelt der Lagerauftrag.'],
          ['Was ist die schlechteste Strategie bei einer Migration von WM nach EWM?', ['Prozesse gegen den EWM-Standard prüfen', 'Das WM-Lager eins zu eins nachbauen', 'Eigenentwicklungen einzeln bewerten'], 1, 'Ein Nachbau übernimmt alte Workarounds und verschenkt die Vorteile von EWM.'],
        ],
      },
      {
        id: 'fallstudie',
        title: 'Fallstudie: Lagerdesign für einen Gerätehersteller',
        minutes: 25,
        desc: 'SAP EWM Fallstudie mit Musterlösung: Lagerdesign für einen Hersteller von Präzisionsgeräten, von der Architektur bis zum Cutover.',
        body: `
<p>Jetzt wendest du alles an. Lies den Fall, beantworte jede Aufgabe zuerst selbst (Stichworte reichen) und vergleiche dann mit der Musterlösung. Es gibt nicht nur eine richtige Antwort; wichtig ist die Begründung.</p>
<h3>Der Fall</h3>
<ul>
<li>Ein Hersteller von Präzisionsgeräten hat ein Werk mit Montage auf drei Linien. Das ERP ist heute noch SAP ECC, die Umstellung auf S/4HANA ist in drei Jahren geplant.</li>
<li>Das Hauptlager hat 6'000 Fachbodenplätze für Kleinteile und 800 Palettenplätze. Neben der Montage gibt es einen Supermarkt mit festen Plätzen.</li>
<li>Rund 40 % der Fertigprodukte haben Serialnummern, einige Komponenten sind chargenpflichtig.</li>
<li>Versendet wird weltweit per Paketdienst und Spedition, mit Exportdokumenten.</li>
<li>Heute läuft das Lager mit SAP WM und viel Papier. Bestandsgenauigkeit und Fehlteile an der Linie sind die größten Probleme.</li>
</ul>
<h3>Aufgaben</h3>
<details><summary>1. Welche EWM-Architektur empfiehlst du, und warum?</summary><p>Weil das ERP noch ECC ist, geht embedded EWM heute nicht. Zwei realistische Wege: dezentrales EWM auf S/4HANA jetzt, das später an das neue S/4 umgehängt wird; oder mit EWM warten und es als embedded EWM zusammen mit der S/4-Umstellung einführen. Bei großem Leidensdruck (Fehlteile, Bestand) spricht viel für dezentral jetzt. Entscheidend ist, dass die Entscheidung in der S/4-Roadmap steht und das Design nah am Standard bleibt.</p></details>
<details><summary>2. Wie schneidest du die Lagertypen?</summary><p>Zum Beispiel: Wareneingangszone, Qualitätsprüfplatz, Fachboden Kleinteile (ohne HU-Pflicht), Palettenlager (mit HU-Pflicht), Supermarkt mit Fixplätzen, Produktionsversorgungsbereiche je Linie, Packplatz, Bereitstellzone Versand. Lagerbereiche im Fachboden nach Umschlagshäufigkeit (Schnelldreher vorne).</p></details>
<details><summary>3. Wie läuft der Wareneingang?</summary><p>Anlieferung aus der Bestellung, Wareneingang mit Scan, Prüfregel für neue Lieferanten und kritische Teile mit Zwischenschritt Qualitätsprüfplatz (POSC), danach Einlagerung. Chargen werden beim Wareneingang erfasst. Direktanlieferung an den Supermarkt für ausgewählte Schnelldreher prüfen.</p></details>
<details><summary>4. Wie versorgst du die Montage?</summary><p>Zwei Nachschubkreise: Hauptlager zum Supermarkt über Min/Max-Nachschub auf Fixplätze; Supermarkt zur Linie über Kistenteile oder Kanban für Standardteile und Kommissionierteile mit Produktionsmaterialanforderung für teure oder auftragsspezifische Komponenten. Verbrauch per retrograder Entnahme. Ziel: weniger Fehlteile, messbar über eine Baseline vor dem Go-live.</p></details>
<details><summary>5. Auf welcher Ebene führst du Serialnummern?</summary><p>Wahrscheinlich Belegebene: Serialnummern werden beim Packen bzw. Versand erfasst und stehen auf Lieferschein und Exportdokumenten. Bestandsebene nur, wenn das Geschäft wirklich wissen muss, auf welchem Platz jedes Gerät liegt, denn sie verlangt Scans bei jeder Bewegung.</p></details>
<details><summary>6. Was sind die größten Risiken, und wie sieht der Cutover aus?</summary><p>Risiken: Stammdatenqualität (Packspezifikationen, Plätze), Schnittstellen zu Druck und Versanddienstleistern, Akzeptanz in der Montage, Queues zwischen ECC und EWM. Cutover: Bestand vorher reduzieren, Inventur und Übernahme des Anfangsbestands auf Plätze, offene Lieferungen abschließen, Generalprobe, Notfallplan für die ersten Tage, Hypercare mit Key Usern vor Ort.</p></details>
`,
        mc: [
          ['Im Fall ist das ERP noch ECC. Welche Aussage stimmt?', ['Embedded EWM ist sofort möglich', 'EWM muss heute dezentral laufen oder mit S/4 kommen', 'EWM funktioniert nur mit Fördertechnik'], 1, 'Embedded EWM gibt es nur innerhalb von S/4HANA.'],
          ['Welche Bereitstellungsart passt zu teuren, auftragsspezifischen Komponenten?', ['Kistenteile', 'Kommissionierteile', 'Abrufteile ohne Auftragsbezug'], 1, 'Kommissionierteile werden genau in Auftragsmenge bereitgestellt.'],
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
<tr><td>CFM1, CFM2</td><td>CIF-Integrationsmodell anlegen und aktivieren (älteres SCM EWM)</td></tr>
<tr><td>BD10, BD12, BD14</td><td>Material, Kunde bzw. Lieferant per ALE senden (dezentrales EWM auf S/4HANA)</td></tr>
<tr><td>SLG1</td><td>Anwendungsprotokoll, z. B. warum keine Lageraufgabe entstand</td></tr>
</table>
<div class="tip">Transaktionen können sich je nach Release leicht unterscheiden. In S/4HANA ersetzen Fiori-Apps einige davon. Prüf im System, was bei euch aktiv ist.</div>
`,
        quiz: [],
      },
      {
        id: 'abschlusstest',
        title: 'Abschlusstest SAP EWM',
        minutes: 12,
        exam: true,
        desc: 'Abschlusstest zum SAP EWM Kurs: 12 Fragen zu Architektur, Lagerstruktur, Prozessen, Produktionsversorgung und Projekt, mit sofortiger Auswertung.',
        body: `<p>Zwölf Fragen quer durch den Kurs. Ab neun richtigen Antworten hast du die Grundlagen von SAP EWM sicher im Griff.</p>`,
        mc: [
          ['Was ist die kleinste ausführbare Einheit in EWM?', ['Lagerauftrag', 'Lageraufgabe', 'Welle', 'Lageranforderung'], 1, 'Die Lageraufgabe beschreibt eine einzelne Bewegung von Platz A nach Platz B.'],
          ['Welche Variante setzt voraus, dass das ERP S/4HANA ist?', ['Dezentrales EWM auf S/4HANA', 'SCM EWM 9.x', 'Embedded EWM'], 2, 'Embedded EWM ist Teil des S/4HANA-ERP.'],
          ['Was unterteilt einen Lagertyp weiter, z. B. nach Umschlagshäufigkeit?', ['Lagerbereich', 'Aktivitätsbereich', 'Lagernummer'], 0, 'Der Lagerbereich (storage section) unterteilt einen Lagertyp.'],
          ['Wofür steht POSC?', ['Process-oriented storage control', 'Post-order stock confirmation', 'Production order supply chain'], 0, 'POSC steuert Ware über mehrere Prozessschritte, z. B. Entladen, Prüfen, Einlagern.'],
          ['Welcher Beleg verbindet den Fertigungsauftrag mit EWM?', ['Auslieferungsauftrag', 'Produktionsmaterialanforderung (PMR)', 'Transportauftrag'], 1, 'Die PMR enthält die bereitzustellenden Komponenten.'],
          ['Welche Bereitstellungsart nutzt ganze Behälter und Nachschub über Bedarf oder Kanban?', ['Kommissionierteile', 'Kistenteile', 'Abrufteile'], 1, 'Kistenteile (crate parts) werden in ganzen Behältern bereitgestellt.'],
          ['Wozu dient eine Welle im Warenausgang?', ['Sie bündelt Positionen zur gemeinsamen Freigabe', 'Sie bucht den Warenausgang', 'Sie druckt Etiketten'], 0, 'Eine Welle bündelt z. B. alle Positionen für dieselbe Tour.'],
          ['Wo werden Inventurdifferenzen ins ERP gebucht?', ['Im Differenzanalysator', 'Im RF-Framework', 'In der Packstation'], 0, 'Der Differenzanalysator (/SCWM/DIFF_ANALYZER) bucht Differenzen ins ERP.'],
          ['Was ist eine Umbuchung (posting change)?', ['Eine Platzänderung ohne Beleg', 'Die Änderung von Bestandsattributen wie der Bestandsart', 'Das Stornieren einer Lieferung'], 1, 'Z. B. von Qualitätsprüfung auf frei verwendbar.'],
          ['In welchem Test nehmen die Fachanwender die Lösung ab?', ['Modultest', 'Integrationstest (SIT)', 'Abnahmetest (UAT)'], 2, 'Im User Acceptance Test prüfen die Key User gegen ihre Anforderungen.'],
          ['Ein Beleg hängt zwischen ECC und dezentralem EWM. Wo schaust du?', ['SMQ1 und SMQ2', 'MD04', 'ME21N'], 0, 'Die Belegverteilung läuft über qRFC-Queues.'],
          ['Was ist beim Umstieg von WM auf EWM meist die beste Strategie?', ['WM eins zu eins nachbauen', 'Prozesse gegen den EWM-Standard prüfen und vereinfachen', 'Alle Eigenentwicklungen übernehmen'], 1, 'Fit-to-Standard nutzt die Vorteile von EWM und senkt die Wartungskosten.'],
        ],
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
        mc: [
          ['Was bedeutet Clean Core?', ['Den S/4-Kern im Standard halten, Erweiterungen außerhalb', 'Alle Daten löschen', 'Nur Fiori nutzen'], 0, 'So bleiben Upgrades einfach und günstig.'],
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
