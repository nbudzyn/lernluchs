## Fachliche Schwerpunkte an Praxiszielen erkennen und Themen danach filtern

Als Lernender möchte ich sofort erkennen, wozu eine Praktik dient, und die
Themenliste auf meine Arbeitssituation eingrenzen. Die 116 Praxisziele tragen bereits jeweils einen der drei
[fachlichen Schwerpunkte](../../product/praxisziele-vorschlaege.md#fachliche-schwerpunkte).
Nur **Themen und Hilfe** ändern. Themen besitzt Symbole, Anzeige, Auswahl
und Filterlogik. Hilfe erklärt die Symbole und zeigt ein Filterbeispiel.

### Symbole in den Themendetails

- Vor jedem Praxisziel steht zwischen Checkbox und Zieltext genau ein Symbol.
  Stift mit Funkeln steht für „Mit KI entwickeln“, ein Chip in Codeklammern
  für „KI-Anwendungen entwickeln“, ein Zahnrad mit Schild für „KI auswählen,
  betreiben und verantworten“. Die Formen bleiben einfarbig unterscheidbar.
  Im Filter dieselben Symbole mit ausgeschriebenen Namen verwenden.
- Für Praxisziele und Quellen gilt von links nach rechts immer **Medientyp →
  fachlicher Schwerpunkt → Etabliertheit**. Nur vorhandene Angaben anzeigen,
  ohne freie Plätze. Checkboxen und Abspielaktionen sind Bedienelemente.
  Auch bei lokal abspielbaren Podcasts steht das Mediensymbol vor der
  Etabliertheit und erscheint nur einmal. Quellen erhalten keinen aus dem
  Thema geratenen Schwerpunkt. Das Fortschrittssymbol der Themenliste bleibt.
- Schwerpunkt als Text für Screenreader und über eine über Tastatur und Touch
  erreichbare Legende erklären. Die Erklärung darf keinen Haken umschalten.

### Mehrfachfilter ohne zusätzliche Zeile

- Den bisherigen Einstieg „Lernpfade“ am selben Platz zu „Filter“ erweitern.
  Im geöffneten Auswahlbereich „Schwerpunkte“ und „Lernpfade“ mit separaten
  Checkboxgruppen und Zählern anbieten. Keine neue dauerhafte Leiste.
  Aktive Schwerpunkte kompakt am Einstieg kenntlich machen. Auf Desktop und
  Mobilgerät darf der geschlossene Filterbereich bei gleicher Pfadauswahl
  weder höher werden noch horizontal scrollen, auch bei drei ausgewählten Werten.
- Ein Thema passt, wenn mindestens eines seiner Praxisziele einen der
  ausgewählten Schwerpunkte hat. Keine Auswahl und Vollauswahl zeigen alle.
  Innerhalb der Gruppe gilt ODER, mit Lernpfaden, Schnellfilter und KI-Suche
  gilt UND. Themen bleiben einmalig und in bisheriger Reihenfolge sichtbar.
  Die Detailansicht zeigt weiterhin sämtliche Ziele eines passenden Themas.
- Auswahl wie die Lernpfade lokal erhalten. Zurücksetzen je Gruppe getrennt,
  „Filter aufheben“ löscht alle Filter. Escape schließt die Auswahl mit Fokus
  am Einstieg. Ein Themenlink aus dem Abenteuer öffnet auch ein durch
  die Schwerpunktwahl ausgeblendetes Thema und hebt die Filter wie bisher auf.
- Abnahme mit dem Thema zu Agentenläufen. Es erscheint bei Auswahl von
  „Mit KI entwickeln“ (74a) oder „KI-Anwendungen entwickeln“ (74b) und bei
  gemeinsamer Auswahl genau einmal. Zusätzlich einen reinen Schwerpunkt,
  leere Schnittmenge, Reload, Rücksetzen und die drei Symbolpositionen
  einschließlich Podcast auf schmalem und breitem Bildschirm prüfen.

### Umsetzung und Nachweise

Ziel und Abnahme wie oben. Keine Änderungen an Inhalten, Lernstand oder Suchmodell.
Themen hält die Auswahl unabhängig von Pfaden lokal. Hilfe erläutert die Formen in Worten.
Risiken sind Platzbedarf, unbeabsichtigtes Abhaken und verdeckte Treffer beim Einstieg aus dem Abenteuer.
Der Einstieg zeigt die Anzahl gewählter Schwerpunkte und nennt die Auswahl in
der zugänglichen Beschreibung. Der lokale Schlüssel `lernluchs.practice-focus-filter.v1`
enthält die ausgewählten Schwerpunktwerte. Die aufklappbare Legende steht
außerhalb der Labels. Die Checkboxen verweisen auf die erklärenden Texte.

### Nachweise

- RED vor Umsetzung für fehlenden Filtereinstieg, Hilfetext und Symbolreihenfolge
  beim lokalen Podcast. GREEN nach Umsetzung mit 67 gezielten Komponentenfällen
  und sechs Browserfällen. Die zusätzliche Prüfung der zugänglichen Beschreibung
  schlug zunächst fehl und ist mit dem Verweis auf die Legende grün.
- Ein fokussiertes Subagentenreview des Diffs einschließlich neuer Dateien in
  Themen und Hilfe, Tests, CSS und Dokumentation gegen `d133db96`. Beide
  Empfehlungen umgesetzt. Der relative Link führt wieder zum Produktdokument
  und die Checkboxen vermitteln den Schwerpunkt auch bei Tastaturfokus.
- Chromium auf Desktop und Mobilgerät, schmal bis 320 px. Einzel- und
  Mehrfachwahl für das Agenten-Harness, reine Schwerpunktzuordnung, Vollauswahl,
  Reload, Rücksetzen, Escape, Listenhöhe und Überlauf, vollständige Ziele,
  Beschreibungen für 74a und 74b, Legende und Podcastreihenfolge geprüft.
  Der Abspielknopf berücksichtigt beide vorangestellten Symbole auch mobil.
  Komponentenfälle prüfen zusätzlich die leere Schnittmenge mit Pfad und
  KI-Suche sowie das Aufheben der Auswahl beim Themenaufruf aus dem Abenteuer.
- Node 24, abschließend alle lokalen Prüfungen mit Exitcode 0.
  `npm run check` einschließlich 397 Unit- und Komponentenfällen, 47 Fällen
  der Inhaltsprüfung, Runner- und Architekturtests, Lizenzen und Build.
  Separat 42 Modelltests, ein Dokumentationstest und 125 Chromium-Fälle
  bestanden, ein mobiler Abenteuerfall auf Desktop übersprungen.
  Offline-OSV mit npm-Datenbank vom 18.12.2026 für 253 Pakete ohne Befund.
  Pfadprüfung, Whitespace und Vertikalumfang (Hilfe und Themen) bestanden.
- Manuelle Abnahme und Commit-Freigabe erfolgt.
