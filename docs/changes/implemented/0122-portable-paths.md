## Persönliche Dateisystempfade entfernen und dauerhaft verhindern

Lernluchs soll sich unter unterschiedlichen Benutzerkonten und Projektpfaden
einrichten lassen. Persönliche Pfade in versionierten Dateien erfassen und
durch portable Angaben ersetzen. Für archivierte Specs vor der Bereinigung
eine ausdrückliche Ausnahme klären. Vor Änderungen an der Git-Historie gib mir eine Liste und lass mich entscheiden.

Lokale Konfiguration außerhalb von Git halten. Vor dem Commit die tatsächlich
gestagten Inhalte und Dateinamen prüfen, dieselbe Regel in CI durchsetzen.
Trennzeichen \ oder /, auch JSON-Escaping erkennen, ohne Benutzernamen einzubauen oder Treffer im Log
offenzulegen. Teilweise gestagte Dateien, neue Dateien und Umbenennungen
testen. Öffentliche URLs und portable Platzhalter müssen gültig bleiben.

Möglichst statisch testen, nicht (nur) als KI-Vorgaben.

## Entscheidung und Abnahme

Nur Entwicklungswerkzeuge und Dokumentation, keine fachlichen Vertikalen oder neuen Pakete.
Freigegeben ist ausschließlich die Pfadbereinigung in betroffenen Archiven.
Historie und öffentliche Links bleiben erhalten. Git-Index lokal und Git-Snapshot
in CI prüfen. Lokale Git-Einrichtung dokumentieren. Risiken sind Fehlalarme bei URLs,
verdeckte Indexänderungen und Ausgabe sensibler Daten.

## Nachweise

- Bestand bereinigt in AGENTS.md, worktrees.md und den Specs 0056, 0064, 0077,
  0085, 0104 und 0114. Öffentliche URLs bleiben erhalten. Synthetische
  Laufwerkspfade im Test für externe Artefakte aus Pfadteilen gebildet.
- RED fehlende Indexprüfung, GREEN mit temporärem Repository für neue Dateien,
  Teil-Staging in beiden Richtungen, JSON, Umbenennung und neutrale Meldungen.
- Ein fokussiertes Subagentenreview des Story-Diffs gegen 98c1f3c. Alle drei
  Hinweise umgesetzt. RED für URLs mit Klammern, direkt angrenzende Pfade
  und Symlink-Ziele reproduziert. GREEN nach URL-Abgrenzung, Prüfung der
  Link-Blobs und benannten Testfällen.
- Manueller Ablauf für den Hook über git hook run pre-commit am echten Index.
  Browserablauf in Chromium Desktop und Mobil zum Filtern und Zurücksetzen der
  Themen. Keine Änderung der Oberfläche.
- OSV offline mit aktueller npm-Datenbank für 253 Pakete ohne Fund.
  Dokumentationstest, verify-ci und Vertikalgrenze (0) bestanden.
- Ergebnis am Story-Index erfolgreich, Hook rund 0,73 s. Keine Änderung des Builds.
  npm run check grün mit 12 Runner-Tests, 373 Unit-/Komponententests (92,26 s),
  47 Inhaltsprüfungen, 4 Scope-Tests und Produktionsbuild. Modelltests 42 grün
  (16,38 s). Chromium Desktop und Mobil einschließlich Themenfilter erfolgreich,
  119 bestanden, 1 übersprungen (101,95 s). Alle genannten Läufe Exitcode 0.
  Manuelle Nutzerabnahme und Commit-Freigabe erfolgt.
