## Projekte planen, Praxisziele entdecken und Umsetzungen festhalten

Als Entwickler möchte ich vor einer KI-unterstützten Änderung passende Praktiken
auswählen, bei Bedarf im Thema nachlesen und später festhalten, was ich tatsächlich
umgesetzt habe. Beim nächsten Projekt möchte ich sehen, wo ich damit schon Erfahrung habe.

Voraussetzung sind die Praxisziele mit Schwerpunkt und Rang
sowie die Themenliste mit Schwerpunktfilter.

### Ein gemeinsamer Bestand

Ein Thema enthält Teilthemen mit je einem Praxisziel. Das Praxisziel ist die
kleinste abhakbare Einheit. In der GUI reichen Thema und Praxisziel. Keine weitere
Hierarchie, keine Kopien je Projekt und keine Haken für ganze Themen.
Die Zuordnung bleibt über Themen-ID und Teilthemen-ID stabil.

Im [Glossar](../../product/glossary.md) bei Umsetzung ergänzen bzw. präzisieren
`Projekt / Project`, `Teilthema / Subtopic`, `Praxisziel / Practice goal`,
`vorgesehen / planned`, `umgesetzt / implemented` und `erreicht / completed`.
„Umgesetzt“ gilt in einem bestimmten Projekt, „erreicht“ für das Praxisziel
insgesamt. „Gelernt“ bleibt dem bestandenen Lerncheck vorbehalten.

### Projektübersicht und Auswahl

- Neuer Tab „Projekte“. Ohne Projekte direkt „Projekt anlegen“ anbieten.
  Pflichtfelder sind Name (nach Trimmen nicht leer) und Startdatum (lokal heute
  vorbelegt, ohne Uhrzeit). Nach dem Anlegen direkt die Planung öffnen.
- Projektliste nach Startdatum absteigend, bei Gleichstand nach Name.
  Je Zeile Name, Startdatum und z. B. „3 offen · 2 umgesetzt“. Name und Datum
  lassen sich bearbeiten. Löschen nach Bestätigung mit Projektname und Hinweis
  auf den Verlust seiner Zuordnungen. Abbrechen erhält alle Angaben.
- Im Projekt zuerst die eigene Liste. Im leeren Projekt „Praxisziele auswählen“
  direkt öffnen, später über dieselbe Aktion ergänzen. Keine Vorauswahl.
  Eine Auswahl wirkt sofort und lässt sich an Ort und Stelle zurücknehmen.
- „Für dich vorgeschlagen“ zeigt bis zu sechs Ziele nach dem
  [redaktionellen Rang](../../product/praxisziele-vorschlaege.md). Bei leerem Lernstand
  zuerst Rang 1–6. Die Rangfolge bevorzugt „Mit KI entwickeln“ und umfasst
  alle drei Schwerpunkte. Ab Rang 7 innerhalb der jeweiligen Gruppe
  (7–42, 43–92, 93–116) pro Runde zunächst verschiedene Themen zeigen,
  dann übrige Plätze nach Rang füllen. Kein Zufall, keine Nutzungsprofile.
- Bereits im aktuellen Projekt enthaltene, manuell angewendete oder irgendwo
  umgesetzte Ziele überspringen. Eine bloße Planung in einem anderen Projekt
  schließt nichts aus. Nach Wegfall des letzten Ausschlussgrunds ist das Ziel
  beim nächsten Öffnen wieder vorschlagsberechtigt.
- Pro Vorschlag Alltagsanker, Praxisziel, „Mehr erfahren“ und beide Haken.
  „Weitere Vorschläge“ blättert ohne Wiederholungen durch die verbleibenden
  Ziele. Gewählte Zeilen bleiben bis zum Weiterblättern stabil. Am Ende
  „Von vorn“ anbieten. Ist alles angewendet, Erfolg würdigen und zu „Bereits
  angewendet“ führen. Sind nur alle übrigen Ziele eingeplant, zur Planung führen.
- „Alle Praxisziele“ zeigt den gesamten Bestand nach Thema oder Alltagsanker.
  Suche über Anker, Thema, Teilthema und Ziel wechselt sichtbar in diese Ansicht.
  Filter „Noch nie angewendet“ und „Bereits angewendet“ berücksichtigen
  manuelle Haken und alle Projektumsetzungen. Bei letzteren die bisherigen
  Projekte anzeigen. Erneute Verwendung ist immer möglich.
- Pro Ziel zwei unabhängig bedienbare Checkboxen. „Vorgesehen“ beantwortet,
  was ich plane, „Umgesetzt“, was ich tatsächlich getan habe. Ein spontaner
  Einsatz erfordert keine nachträgliche Planung. Ein Haken ändert nie den anderen.

  | Vorgesehen | Umgesetzt | In der Projektliste der Ziele |
  | --- | --- | --- |
  | nein | nein | Nur in der Auswahl auffindbar |
  | ja | nein | Offen |
  | ja | ja | Umgesetzt |
  | nein | ja | Umgesetzt, zählt ebenfalls genau einmal |

- Beim Öffnen offene Ziele zuerst, umgesetzte darunter. Beim Abhaken bleiben
  Zeilenposition und Fokus erhalten, Zähler aktualisieren sich sofort.
  Entfällt der letzte Haken, bleibt die Zeile bis zum Verlassen der Ansicht
  zum Rückgängigmachen verfügbar. In der Auswahl bleiben alle Treffer sichtbar.
- Am Desktop stehen die Haken in beschrifteten Spalten, mobil mit sichtbaren
  Beschriftungen unter dem Ziel. Kein horizontales Scrollen. Jede Checkbox
  ist per Tastatur erreichbar und mit Ziel und Aktion eindeutig benannt.
  Ein eigener Themenlink öffnet das passende Thema bei den Praxiszielen.
  Auch bei aktivem Schwerpunktfilter ist das Ziel über den Themenlink
  erreichbar. Dafür gilt dieselbe Filteraufhebung wie beim Abenteuer.
  Zurück führt zum selben Projekt mit Auswahl, Suchtext und Leseposition.

### Schreibrechte und Abnahme

Nur **Themen und Projekte** ändern. Themen pflegt als einzige Vertikale die
öffentlichen Ziele, Schwerpunkte, Alltagsanker und Ränge. App übergibt die schmalen, nur
lesbaren Referenzen und die schon verfügbaren manuellen Markierungen an Projekte.
Projekte besitzt die Auswahl und schreibt ausschließlich seine lokalen Projekte
und Zuordnungen. Es stellt für den Wiederverwendungsfilter eine nur lesbare
Übersicht je Ziel mit den umsetzenden Projekten in Listenreihenfolge bereit.
Diese enthält auch Ziele ohne manuelle Markierung. Keine Kopien von Zieltexten
oder manuellen Haken speichern. In dieser Story bleiben Themendetails,
Lernstand und Abenteuer unverändert in ihrer bisherigen Fortschrittslogik.

1. Ohne Vorerfahrung erscheinen 1–6. Rang 1 in Projekt A umsetzen, Rang 2
   nur vorsehen, Rang 3 im Thema manuell anwenden. In B erscheinen 2, 4, 5,
   6, 7 und 8. Weitere Vorschläge wiederholen keinen Treffer.
2. Rang 1 über den Alltagsanker und „Bereits angewendet“ mit Projekt A finden,
   in B erneut vorsehen, trotz ausschließendem Schwerpunktfilter das Thema
   öffnen und zur selben Auswahl zurückkehren.
   Spontane Umsetzung, Rücknahme und beide Zähler nach Neuladen prüfen.
3. Bearbeiten, Löschabbruch und bestätigtes Löschen lassen andere Projekte
   und manuelle Haken unberührt. Bei Speicherfehlern bleibt der letzte
   gespeicherte Stand erhalten und die fehlgeschlagene Änderung wird erklärt.
   Entfallene Ziele zählen nicht mehr. Alles bleibt lokal.

Zieltermine, Erfolgsbewertungen, eigene Zielkataloge und Synchronisation sind
außerhalb dieser Story.

### GUI
Die GUI soll die professionelle Designsprache von Lernluchs konsequent fortführen. Besonderen Wert lege ich auf visuelle Konsistenz, klare Informationshierarchie, ausgewogene Proportionen, typografische Präzision, harmonisches Spacing und eine durchgängige Ikonografie. Die Oberfläche soll hochwertig, intuitiv bedienbar und platzsparend sein. Desktop- und Mobilansicht sollen wie aus einem Guss wirken.

Lass vor der Implementierung drei unabhängige Subagenten jeweils einen eigenständigen Designvorschlag als realistische High-Fidelity-Mockups (Fake-Screenshots) erstellen. Die Entwürfe sollen sich konzeptionell unterscheiden und jeweils nahtlos in die bestehende Anwendung einfügen.

Präsentiere die drei Varianten zum direkten Vergleich mit einer kurzen Bewertung und deiner Empfehlung.

Erst nach meiner ausdrücklichen Designfreigabe implementieren.

### Verbindliche Präzisierung nach Designfreigabe B

Diese Festlegungen ersetzen die abweichenden GUI- und Blätterregeln oben.
Eine Liste mit sechs Vorschlägen und unmittelbar folgenden restlichen Zielen,
ohne Wiederholung. Weitere Runden bestimmen deren Reihenfolge. Suche ersetzt
die Gruppen durch Treffer, Löschen stellt sie wieder her. Fixierte Spaltenköpfe,
nur Zieltext, Info und Haken pro Zeile, mobil kurze Köpfe. Kurzinfo mit Anker
und Überblick rechts, mobil unten. Von dort zum Thema bei den Praxiszielen.
Die lokale Themensuche indiziert auch Ziel, Teilthema, Anker und Auszüge des
Kernkonzepts. Texte bleiben öffentlich, Suchanfragen lokal. Bei Modellausfall
bleibt die Textsuche verfügbar. Keine neuen Abhängigkeiten.

Risiken sind veraltete Treffer, Fokusverlust, beschädigter Speicher und
Navigation zwischen Projekt und Thema. Abnahme anhand der drei Abläufe oben,
einschließlich Rückweg auf beiden Bildschirmgrößen. Vertikalen und Nicht-Ziele
wie oben. Prüfplan für Chromium umfasst Anlegen, Haken, Info, Suche, Themenwechsel,
Rückweg, Neuladen und Löschen.

### Nachweise

- Eigener isolierter Codex-Worktree auf 69bf2da. Keine neuen Abhängigkeiten.
- RED → GREEN für fehlenden Projektzugang und projektübergreifende Haken,
  für die thematisch gemischten Runden sowie den Index aller 116 Ziele.
- Chromium Desktop und Mobil zeigten zunächst das Thema außerhalb der
  Zielposition. Nach Trennung von Auswahl und Fokus bestanden beide Abläufe
  einschließlich echtem lokalem Modell, Schwerpunktfilter, manueller Markierung,
  beiden Rückwegen, Neuladen, Umbenennen und Löschbestätigung.
- Ein fokussiertes Subagentenreview von App, Projekten, Themen, Suchindex,
  Tests und Styles. Alle fünf Hinweise umgesetzt. Der zusätzliche rote Test
  zum Formularwechsel ist nach Bindung an die Projekt-ID grün. Themenauftrag
  stabilisiert, konkurrierenden Rückweg entfernt, Styles auf Projekte begrenzt
  und Zielzeile sowie Kurzinfo extrahiert.
- Lokale Abnahme des Produktionsbuilds in Chromium bei 1440 × 960 und
  390 × 844 mit Anlegen, Planen, spontaner Umsetzung, Kurzinfo und Zählern.
  npm run check grün mit 408 Unit-/Komponentenfällen, 47 Inhaltsprüfungen,
  12 Runner- und vier Vertikalprüfungen sowie Produktionsbuild. Dokumentation
  separat grün. 42 echte Modelltests grün. Chromium 129 bestanden, ein
  mobil beschränkter Abenteuerfall auf Desktop planmäßig übersprungen.
- Ergänzung zur Abnahme: Im Dunkelmodus müssen beide Gruppenüberschriften
  und die primäre Formularaktion lesbar sein. Kontrast beider Farbschemata
  im Browser prüfen. Sicherheitskorrektur der bestehenden transitiven
  Testabhängigkeit parse5 im selben Commit gemäß aktualisierter Vorgabe.
  Keine zusätzliche Bibliothek und keine Änderung der Laufzeitabhängigkeiten.
- RED im Dunkelmodus für „Weitere Praxisziele“ mit 1,07:1. GREEN mit
  11,74:1 und geprüften Kontrasten beider Gruppen und der primären Aktion
  im hellen und dunklen Modus auf Desktop und Mobil. Vertikale unter
  `project-planning` abgelegt, damit die unveränderte Pfadprüfung echte
  lokale Verzeichnisse von relativen Imports unterscheidet.
- parse5 8.1.1 mit entities 9.0.0. Lokaler Offline-OSV-Scan des Lockfiles
  mit aktueller npm-Datenbank ohne Befund für 253 Pakete. Die oben genannten
  erfolgreichen Prüfungen gelten für den finalen Stand. Manuelle funktionale
  Abnahme und Commitfreigabe erfolgt. Firefox ist Teil der nachgelagerten CI.
