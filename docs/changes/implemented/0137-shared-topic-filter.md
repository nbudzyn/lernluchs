## GUI vereinfachen – Themen mit gemeinsamem Filter finden

Der Filter wird in eine neue Filter-Vertikale ausgelagert (Ziel: Filter-Oberfläche und -Logik von Themen und Projekten gemeinsam genutzt).

Themen und neue Filter-Vertikale bieten Schnellfilter, Suche mit KI, Filter,
Schwerpunkte und Lernpfade.
Ein Thema
erscheint genau einmal, wenn mindestens ein Praxisziel alle aktiven Kriterien
erfüllt. Titel und Alltagsanker gelten für alle Praxisziele des Themas.
Jedes Konzept gehört inhaltlich zu einem oder mehreren passenden Zielen.
Die bisherige Themenliste als Referenz für Schnellfilter und KI-Suche prüfen.
Abweichungen durch Zuordnung, kombinierte Kriterien oder KI-Rangfolge vor der
Übernahme fachlich klären. Sichtbarer Nutzen sind konsistente Trefferzahl, aktive Kriterien
und Rücksetzen auch bei kombinierten Filtern und verspäteten KI-Ergebnissen.

Keine direkten Abhängigkeiten zwischen den Vertikalen, sondern über app oder shared integrieren (was architektonisch besser ist).

Entscheidung: KI je Praxisziel, feste Themenreihenfolge wie bisher. Schnellfilter zusätzlich über Teilthementitel und Zieltext, Textabschnitte nach fachlicher Zugehörigkeit zuordnen.

### Ziel und Grenzen

Themen liefert Ziele und lokale KI, Filter kapselt Bedienung und Schnittmenge je Ziel. App verbindet beide. Projekte bleiben unverändert. Keine neuen Abhängigkeiten oder Übertragung von Suchdaten.

### Risiken und Abnahme

Gegenüber dem bisherigen Themenindex können KI-Treffer abweichen. Die Reihenfolge bleibt fest. Getrennte Ziele dürfen keinen gemeinsamen Treffer ergeben. In Chromium Schnellfilter mit Schwerpunkt, Lernpfad und KI kombinieren, Treffer prüfen und zurücksetzen. Späte Antworten dürfen den Filter nicht reaktivieren.

### Nachweise

- RED im TopicBrowser-Test vor der Umstellung. Shell-Hooks trafen den Schwerpunkt der Evals, Zieltext und Teilthementitel fehlten.
- Vergleich mit der bisherigen Liste. Die sechs Suchfelder bleiben erhalten, Abschnitte werden an Konzeptgrenzen aufgeteilt. Die lokale KI bewertet 116 Ziele anstelle von 51 Themen. Wie bisher bleibt die Listenreihenfolge fest. Die KI-Browserfälle für Spec-driven Development, Ponytail und MCP, fachfremde Eingabe und Fehlerbehandlung bleiben unverändert.

### Review

Ein unabhängiges Review von Themen, Filter, App, Shared, Tests und Dokumentation ergab drei Hinweise. Alle übernommen. Der ergänzte KI-Test zeigte zunächst zwei unwirksame Pfade in der Zusammenfassung. Die Vollauswahl bleibt im Dialog erhalten, nur wirksame Pfade zählen für Zusammenfassung und Treffer. Die Schnittmenge berechnet eine reine Funktion. Die Produktbeschreibung nennt das Rücksetzen aller Filter.

### Abschlussprüfungen

- GREEN für die Zielzuordnung und kombinierte Filter einschließlich Vollauswahl, Reset und überholter KI-Ergebnisse. Der Zähler der Lernpfadauswahl folgt den tatsächlich sichtbaren Themen. Bei alleiniger Schwerpunktwahl halten Badge und zugängliche Beschreibung die Liste an ihrer Position.
- Lokaler Check mit zwei Vitest-Workern bestanden, 440 Tests und 47 Inhaltsprüfungen, einschließlich der vorgesehenen Architektur- und Buildschritte. Beide echten Modellläufe bestanden (41 und 1). Die Modelltests des Themenindex sind kein eigener Qualitätsnachweis für den Zielindex.
- Desktop und Mobil in Chromium mit vier Workern bestanden, 135 erfolgreich und ein plattformabhängiger Fall im Architektur-Abenteuer übersprungen. Browserprüfung in Chrome mit Schnellfilter „OpenSpec“, Schwerpunkt „Mit KI entwickeln“, Grundlagen-Lernpfad und KI-Frage zu Spec-driven Development ergab genau ein Thema. Nach „Filter aufheben“ waren wieder alle 51 Themen sichtbar.
- OSV 2.7.1 offline mit aktueller npm-Datenbank für 253 Pakete ohne Befund. Pfadprüfung und Whitespace-Prüfung bestanden.
- Manuelle Abnahme und Commit-Freigabe erfolgt.
