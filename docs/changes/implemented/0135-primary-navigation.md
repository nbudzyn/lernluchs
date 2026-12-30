## GUI vereinfachen – Hauptnavigation

Themen und Architektur-Abenteuer verbinden über App die Bereiche Themenübersicht,
Projekte, Architektur-Abenteuer, Hilfe und Impressum in dieser Reihenfolge.
Die Reihenfolge der fünf Bereiche im Navigationstest festhalten.
Die bisherigen Infosymbole entfallen. Im mobilen Hochformat sind weitere Tabs
rechts erkennbar. Tastatur und Scrollen erreichen alle Bereiche. Genau ein
aktiver Bereich passt zur Ansicht, auch nach Zurück, Vorwärts, Themenbesuch
aus einer Geschichte und Lerncheck. Projektwechsel mit der Folgestory abstimmen.

### Umfang und Abnahme

Themen und Architektur-Abenteuer sowie App. Die interaktive Vorschau wurde
vorab gezeigt. Die Hauptleiste ersetzt die separaten Zugänge im Themenkopf
und App-Titel. Die bisherigen zugänglichen Namen bleiben erhalten. Alle
Schalter sind per Tab erreichbar, Pfeiltasten und Pos1/Ende wechseln direkt.
Die Hilfe als Standardinhalt neben der Liste zählt zur Themenübersicht.
Erst explizites Öffnen markiert Hilfe als aktiv. Der gezielte Rückweg zur
Geschichte bleibt erhalten. Der bisherige Projektrückweg bleibt bis zur
eigenen Folgestory verfügbar. Keine Änderungen an Speicherung, Inhalten
oder Abhängigkeiten.

Zur Abnahme ergänzt: Architektur-Abenteuer nutzt auch auf breiten Bildschirmen
dieselben Außenabstände wie Titel und Themenliste. Einleitung und Lesebereich
reichen bis zur rechten Inhaltskante. Erzähltexte behalten ihre Lesebreite.
Die weiteren Änderungen an Themenübersicht, Hilfe, Projekten und Impressum
folgen in zwei getrennten Backlog-Stories.

Auf Desktop und Mobil in Chromium Reihenfolge und horizontales Scrollen,
Aktivmarkierung beim Wechsel der Bereiche, Filtererhalt, Lerncheck,
Browsernavigation und Rückwege prüfen. Risiko sind konkurrierende
Verlaufseinträge und der Wechsel während einer laufenden Rückkehr.

### Nachweise

- RED für die drei fehlenden Bereiche im App-Test und die beiden alten
  Info-Schalter im responsiven Browserfall. GREEN mit vier App-Tests,
  zwei Navigationsfällen und zehn responsiven Fällen.
- Die aufgerufene Themenansicht aus einem Projekt bleibt ein Projektbesuch
  mit eigenem Rückweg. Der Wechsel über die gemeinsame Leiste schließt
  diesen Besuch und bei Bedarf den Projektbereich nacheinander. RED für
  den alten Fokus nach Projektwechsel und den verlorenen Rückweg beim
  erneuten Klick auf den Themenbereich. GREEN nach Trennung von
  kontextbezogener Rückkehr und Bereichswechsel. Die Scrollpfeile behalten
  ihren Platz, damit sich die vertikale Listenposition nicht verschiebt.
- Einmaliges unabhängiges Review von Themen, Architektur-Abenteuer, App,
  Tests und Dokumentation. Alle drei Empfehlungen übernommen. Hilfe und
  Impressum bewahren den Weg zur Geschichte, die letzte Tasteneingabe
  bestimmt das Ziel auch während eines Projektwechsels und ein Wechsel
  über die Leiste übergibt den Fokus nicht an einen früheren Kapitellink.
  Die ersten beiden Fälle im Browser rot nachgewiesen. Die erweiterten
  Navigations- und Abenteuerfälle einschließlich Fokusprüfung sind grün.
- Vier Projektfälle und acht Fälle zur Browsernavigation bestanden.
  Pfadprüfung, Whitespace und Dokumentationstest grün. Unveränderte
  Paketliste per Git mit dem erfolgreichen lokalen OSV-Stand 8252d21
  verglichen. Zwei fachliche Vertikalen. Commitbereich erst nach Commit
  vorhanden.
- Abschließend bestanden der vollständige Check einschließlich Build
  (416 Unit- und Komponentenfälle, 47 weitere Prüfungen), beide separat
  ausgeführten Modelltests mit 42 Fällen und die lokale Chromium-Suite
  mit 135 bestandenen Fällen. Ein ausschließlich mobiler Fall wurde auf
  Desktop planmäßig übersprungen.
- Explorativ in isoliertem Playwright-Chromium bei 1440, 390 und 320 Pixeln
  zwischen Themen, Projekten, Impressum, Hilfe und Abenteuer gewechselt.
  Nach Ende aus dem Projektbereich waren Tastaturfokus und Auswahl auf
  Impressum. Die Sichtprüfung bestätigte die sichtbaren Scrollpfeile und
  den vollständigen Fokusrahmen am rechten Rand.
- RED für die nachträglich gewünschte Ausrichtung der Abenteuerseite bei
  1920 Pixeln. GREEN nach Aufheben der Breitenbegrenzungen für Außenbereich
  und Lesespalte. Die Begrenzung für Erzähltexte bleibt erhalten. Explorativ
  in Chromium die Außenabstände von Titel, Einleitung und Lesespalte mit
  40 Pixeln bei 1920 und 16 Pixeln bei 390 Pixeln bestätigt.
- Nach der Ergänzung bestanden die 19 Abenteuerfälle, Dokumentationstest
  und vollständiger Check inklusive Build. Abschließende Chromium-Suite mit
  zwei Workern grün (135 bestanden, ein reiner Mobilfall planmäßig auf Desktop
  übersprungen). Eingaben der separaten Modellprüfungen unverändert.
- Manuelle Abnahme und Commit-Freigabe erfolgt.
