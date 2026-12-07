# Vertikalen und Grenzen

Für die folgenden Verträge gelten die
[Architekturregeln](../governance/durable-rules.md#architektur-und-änderungen).

## Bestehende Vertikale: Themen

Themen besitzt öffentliche versionierte Themen, Quellen, Aktualitätsmetadaten
und deren Anzeige, keine Fragen oder persönlichen Lernstände.
Lokale Präferenzen bleiben vom Lernstand getrennt:
- `lernluchs.topic-list-view.v1`: zuerst Alltagsanker, danach ausdrückliche Auswahl wiederherstellen.
- `lernluchs.learning-path-filter.v1`: gewählte Pfadnamen; unbekannte ignorieren, ohne gültige Auswahl ungefiltert. Keine Auswahl und bewusste Vollauswahl unterscheiden.

Öffentlicher `index.ts` exportiert Themenliste und unveränderliche `topicReferences`
(IDs, Titel, Quellen-URLs) zur Check-Verbindung und Inhaltsprüfung.
`data.ts` bietet dieselben Referenzen ohne CSS-/React-Abhängigkeit.
Verfügbare Check-IDs und gelernte Themen-IDs kommen über die Komponentenschnittstelle.
Manuelle Quellenmarkierungen kommen ebenfalls über Props: abgeschlossene Quellen-URLs
und ein Callback `(url, completed)`. Themen besitzt die medienabhängige Anzeige
Gelesen/Gehört/Gesehen, App verbindet sie mit der Persistenz im Lernstand.
Mitgelieferte Audio-Zusammenfassungen nutzen einen relativen Audiopfad im
statischen Build, ein eigenes Veröffentlichungsdatum und einen optionalen
bisherigen Markierungsschlüssel. Themen zeigt Download und Wiedergabeaktion
und übergibt Titel und URL über seinen Callback an App.

Hilfe/Impressum kommen als `supplementaryViews`-JSX. Themen steuert deren Ansicht
und Browser-Rückweg aus schmalen Themen-/Hilfe-/Impressumansichten.
Für Checks liefert App explizit
`learningCheck: { status: "closed" } | { status: "open"; onExit: () => void }`;
fehlend bedeutet geschlossen. Bei offenem Check zeigt Browser-Zurück in jeder
Breite die Liste und ruft `onExit` auf. Einzelne Fragen erzeugen keine
Verlaufseinträge, Browser-Vorwärts bleibt nativ.

## Bestehende Vertikale: Hilfe

Hilfe besitzt die Einführung zu Symbolen, Alltagsankern, Listenumschaltung,
Schnellfilter und Pfadfilter. Öffentlich: präsentierendes `TopicHelp` ohne
Themen-Daten/Rückrufvertrag. App importiert über `index.ts` und übergibt JSX an Themen;
Ansicht und Rückweg liegen bei Themen.
Tests: `tests/verticals/help/`, `e2e/verticals/help/`.

## Bestehende Vertikale: Impressum

`imprint` besitzt abgestimmte Autor-/Projekthinweise und Präsentation.
Öffentlich: `Imprint` ohne Themen-Daten/Rückrufvertrag; App übergibt JSX an Themen.
Positionierung, Ansichtswechsel, Scrollwiederherstellung und Rückweg liegen bei Themen.
Inhaltstests beim Impressum, gemeinsame Navigation unter `e2e/app/`.

## Bestehende Vertikale: Lernchecks

Lernchecks besitzt quellengebundene Fragenpools/Validierung. Öffentliche Verträge:
verfügbare Themen-IDs, Fragenabfrage je dauerhafter Themen-ID und Poolvalidierung
gegen übergebene Themen-Quellen; zusätzlich UI-frei über `data.ts` für Node-Prüfungen.
Keine internen Themen-Daten importieren; IDs/Quellen sind schmale Eingaben.

Ein Check wählt fünf verschiedene Fragen, mischt Optionen und hält Antworten/Ergebnis
flüchtig. Fünf richtige Antworten melden Bestehen über einen kleinen Speichervertrag
an Lernstand; Speichererfolg oder -fehler wird angezeigt.

## Bestehende Vertikale: Lernstand

`learning-state` besitzt gelernte Themen-IDs in einem eigenen versionierten
`localStorage`-Eintrag. App erhält gelernte IDs, Speicherfunktion für Bestehen und
Hinweise auf beschädigte Daten. Ungültige Daten nur im eigenen Eintrag zurücksetzen;
andere lokale Daten erhalten. Fehlgeschlagene Speicherung erzeugt keinen neuen gespeicherten Bestehensstand.

Quellenmarkierungen besitzt Lernstand unabhängig davon in
`lernluchs.source-completion.v1` (`version: 1`, `completedSourceUrls`).
`useSourceCompletion` liefert markierte URLs, eine explizite Speicheraktion und
verständliche Fehlerhinweise. Die exakte URL identifiziert eine Quelle über
Themen hinweg; unbekannte oder entfernte Quellen bleiben harmlose lokale Einträge.
Öffnen einer Quelle markiert sie nicht. Beschädigte Daten werden nur im eigenen
Eintrag zurückgesetzt, fehlgeschlagene Schreibvorgänge gelten nicht als gespeichert.

## Bestehende Vertikale: Audioplayer

`audio-player` kapselt den nativen Audioplayer, die ausgewählte Folge und
Medienfehler. Der öffentliche Einstieg `useAudioPlayer` stellt nur
`play(title, url)` und die Playeransicht bereit. App verbindet den Startaufruf
mit der Themenansicht und hält die Playeransicht im unteren App-Layout über
Ansichtswechsel hinweg eingehängt. Der untere Layoutbereich reserviert Platz,
sobald das Wurzelelement der Ansicht sichtbar ist. Die Playeransicht setzt
`hidden` am Wurzelelement, solange keine Folge ausgewählt ist. Das App-Layout
stellt verschachtelten Scrollbereichen die verfügbare Inhaltshöhe bereit.

## Übergreifende Grenzen

App gibt verfügbare Check-IDs an die Liste, fragt beim Start Fragen nach gewählter
ID ab und hält den aktuellen Check, ohne Fragenlogik zu übernehmen.
Weitere Vertikalen werden im [Backlog](../product/story-backlog.md) geplant.

## Praxisziel-Verbindung

Die Praxisziele werden ebenfalls mit dem Architektur-Abenteuer verbunden.

Themen besitzt öffentliche Teilthemen und deren Praxisziele sowie Checkboxen und
anteilige Listensymbole. `TopicBrowser` konsumiert `completedPracticeGoals`
(`{ topicId, subtopicId }[]`) und `onPracticeGoalCompletedChange(topicId, subtopicId,
completed)`. App verbindet diese Props mit `usePracticeGoalCompletion` aus Lernstand.
Lernstand besitzt dafür `lernluchs.practice-goal-completion.v1` (`version: 1`,
`completedPracticeGoals`). Der Hook liefert Markierungen, explizite Speicheraktion
und verständliche Hinweise. Fehlerbehandlung und isoliertes Zurücksetzen entsprechen
den Quellenmarkierungen. Entfernte IDs bleiben lokal erhalten, zählen aber nicht zum
aktuellen Anteil. Neue Ziele sind offen; Quellen und Lernchecks bleiben unabhängig.

## Bestehende Vertikale: Architektur-Abenteuer

`architecture-adventure` besitzt den redaktionellen Entscheidungsbaum, persönliche
Geschichten und das Lesestudio. `AdventureStudio` konsumiert Themenansicht als JSX,
schmale Themen-/Teilthemenreferenzen, gelernte Themen-IDs und erledigte Praxisziele.
Ein Callback meldet die gewünschte Themen-ID. App verbindet diese mit
`TopicBrowser.requestedTopic` (`id`, fortlaufende `request`-Nummer). Ein solcher
Einstieg öffnet das Thema auch bei aktiven Filtern und hebt dafür die Filter auf.
Themen exportiert in `topicReferences` zusätzlich Teilthemen-ID, Titel und Praxisziel.
`data.ts` des Abenteuers exportiert ausschließlich die für die Prüfung benötigten
Teilthemenbezüge; keine Navigation importiert fremde Vertikalinterna.

Geschichten liegen getrennt vom Lernstand in `lernluchs.architecture-adventure.v1`
mit `version: 1`, `treeVersion: 1` und `stories` (ID, Name, Entscheidungs-IDs).
Nur gültige Wege werden geladen. Beschädigte/inkompatible Daten werden nicht
überschrieben; ausdrücklich bestätigtes Zurücksetzen betrifft nur diesen Eintrag.
Speicherfehler übernehmen keine ungespeicherten Änderungen in die Anzeige.
Ein gespeicherter Weg bleibt bei später entfernten Lernmarkierungen erhalten.
Frühere Entscheidungen und zukünftige Kapitel sind nicht neu auswählbar.
