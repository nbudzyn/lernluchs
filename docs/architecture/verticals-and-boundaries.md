# Vertikalen und Grenzen

Für die folgenden Verträge gelten die
[Architekturregeln](../governance/durable-rules.md#architektur-und-änderungen).

## Bestehende Vertikale: Themen

Themen besitzt öffentliche versionierte Themen, Quellen, Aktualitätsmetadaten
und deren Anzeige, keine Fragen oder persönlichen Lernstände.
Lokale Präferenzen bleiben vom Lernstand getrennt:
- `lernluchs.topic-list-view.v1`: zuerst Alltagsanker, danach ausdrückliche Auswahl wiederherstellen.

Öffentliche `index.ts` ist nach Adressat gruppiert: `TopicBrowser`, die
Ziel-Suchfabriken `createGoalFilterClient` und `createGoalSearch`,
`practiceReferences`, `learningPaths` und die Props-Bausteine für App sowie
unveränderliche `topicReferences` (IDs, Titel, Quellen-URLs) zur Check-Verbindung
und Inhaltsprüfung.
`data.ts` bietet dieselben Referenzen ohne CSS-/React-Abhängigkeit.
Verfügbare Check-IDs und gelernte Themen-IDs kommen über die Komponentenschnittstelle.
Manuelle Quellenmarkierungen kommen ebenfalls über Props: abgeschlossene Quellen-URLs
und ein Callback `(url, completed)`. Themen besitzt die medienabhängige Anzeige
Gelesen/Gehört/Gesehen, App verbindet sie mit der Persistenz im Lernstand.
Audio-Zusammenfassungen nutzen einen stabilen relativen Folgenschlüssel,
eine Zuordnung zum versionierten öffentlichen GitHub Release Asset, ein eigenes Veröffentlichungsdatum und einen optionalen
bisherigen Markierungsschlüssel. Themen zeigt Download und Wiedergabeaktion
und übergibt Titel und URL über seinen Callback an App.

Hilfe/Impressum kommen als `supplementaryViews`-JSX. Themen steuert deren Ansicht
und Browser-Rückweg aus schmalen Themen-/Hilfe-/Impressumansichten.
Über `TopicBrowser.layout` erhält App die Themenansicht, den aktiven Bereich
und die Aktion zum Anzeigen von Themen, Hilfe oder Impressum. App verbindet
sie mit `AdventureStudio` und dem Projektzugang. Das Studio zeigt die gemeinsame
Leiste in der Reihenfolge Themenübersicht, Projekte, Architektur-Abenteuer,
Hilfe und Impressum. Die Themenübersicht enthält keine Hilfs- oder
Impressumsinhalte; ohne sichtbare Auswahl steht dort die Einladung, links ein
Thema zu wählen, auch nach dem Herausfiltern einer Auswahl. Erst das
ausdrückliche Öffnen aktiviert den Bereich Hilfe oder Impressum, der die
gesamte Seitenbreite füllt und Themenliste, Filter, Themendetails und
Lerncheck-Starts nicht rendert. Sein Zurück-Knopf stellt Auswahl, Filter und
die beiden Scrollpositionen der verlassenen Stelle wieder her.
Bei einem Bereichswechsel aus Projekten schließt das Studio über die von App
übergebene Aktion zuerst einen etwaigen Themenbesuch, dann die Projektansicht.
Die Projektansicht hat keinen allgemeinen Zurück-Knopf; der Bereichswechsel
läuft über die gemeinsame Leiste. Aus einem Praxisziel geöffnet stellt ein
gerichteter Rückweg die Themenansicht wieder her.
Für Checks liefert App explizit
`learningCheck: { status: "closed" } | { status: "open"; onExit: () => void }`;
fehlend bedeutet geschlossen. Bei offenem Check zeigt Browser-Zurück in jeder
Breite die Liste und ruft `onExit` auf. In Hilfe und Impressum löst
Browser-Zurück in jeder Breite dasselbe aus wie der sichtbare Zurück-Knopf.
Tabwechsel erzeugen keine Verlaufseinträge. Einzelne Fragen erzeugen keine
Verlaufseinträge, Browser-Vorwärts bleibt nativ.

## Bestehende Vertikale: Filter

Filter besitzt die Kriterien eines Wirkungsbereichs und deren Bedienung, nicht die
Treffermenge. Der Vertrag in Shared verwendet Themen-IDs und eindeutige Ziel-IDs.
Nur ein Ziel, das alle Kriterien erfüllt, kann sein Thema sichtbar machen.

Zwei öffentliche Einstiege über `index.ts`:
- `createGoalFilterStore({ paths, createClient, persistence })` legt einen Wirkungsbereich an. `persistence: "stored"` liest und schreibt die gemeinsamen Einträge, `"visit"` berührt sie nicht; die `stored`-Rolle eines Aufrufers schreibt nie in einen `"visit"`-Bereich. Der Store hält unveränderliche Zustandsmomente, bietet `subscribe`/`getSnapshot` für `useSyncExternalStore`, getrennte `stored`- und `visit`-Aktionen sowie `dispose` für die Suchlaufzeit. Welche Einträge treffen, berechnet jeder Leser aus seinen eigenen; der Store kennt keine Einträge des Aufrufers.
- `useGoalFilter` ist die GUI-Anpassung: sie hängt eine Ansicht an einen Wirkungsbereich, liefert Bedienelemente, sichtbare Themen-IDs und Aktionen für die Listensteuerung. Ohne `store` gehört der Wirkungsbereich der Ansicht selbst; `temporaryFilters` schaltet sie auf die besuchsbegrenzte Aktionenrolle.

`TopicBrowser` erhält beides als Props und reicht `createClient` selbst durch.
`showsGoalFilterControls` entscheidet, welche Ansicht die Filterelemente anzeigt;
nur diese schreibt. App legt die Wirkungsbereiche an und verbindet sie mit den
Ansichten, ohne gegenseitige Imports der Vertikalen.

Zwei weitere Bausteine für Vertikalen ohne Themenliste, von App als Props gereicht:
- `GoalFilterControls` ist die kompakte Filterbedienung mit Chip-Leiste: Schnellfilter, „Schwerpunkte“, „Suche mit KI“, die gemeinsame KI-Statuszeile und ein Chip pro Kriterium mit Einzel-Rückbau sowie „Alle Filter aufheben“. Der Aufrufer liefert Zähltext, eigene Knöpfe und eigene Kriterien als Chips; `temporary` stellt sie auf die besuchsbegrenzte Aktionenrolle.
- `matchingGoals` entscheidet, welche Einzelziele die Kriterien treffen; die Reihenfolge der Eingabe bleibt. Der Vertrag (`FilterGoal`: Kennung, Schwerpunkt, Suchfelder) liegt in Shared.

- `lernluchs.practice-focus-filter.v1` speichert die gewählten Schwerpunkte.
- `lernluchs.learning-path-filter.v1`: gewählte Pfadnamen; unbekannte ignorieren, ohne gültige Auswahl ungefiltert. Keine Auswahl und bewusste Vollauswahl unterscheiden.

Die Filterelemente sind instanzsicher: `useId` trägt jede DOM-Kennung und jedes
`aria-controls`/`aria-labelledby`, zusätzlich stabile `data-goalfilter`-Merkmale
für Prüfskripte. Mehrere gleichzeitige Ansichten desselben Wirkungsbereichs
verletzen damit keine HTML-ID-Eindeutigkeit.

## Bestehende Vertikale: Hilfe

Hilfe besitzt den Hilfetext: zuerst die Symbole, die mehrfach auftauchen, dann
je ein Abschnitt zu Themenübersicht, Projekten und Architektur-Abenteuer. Er
beschreibt fremde Bereiche nur und importiert keine fremde Vertikale.
Öffentlich: präsentierendes `TopicHelp` ohne
Themen-Daten/Rückrufvertrag. App importiert über `index.ts` und übergibt JSX an Themen;
Ansicht und Rückweg liegen bei Themen.
Tests: `tests/verticals/help/`, `e2e/verticals/help/`.

## Bestehende Vertikale: Impressum

`imprint` besitzt abgestimmte Autor-/Projekthinweise und Präsentation sowie den
Verweis auf den eigenen Quellcode. Der Verweis ist ein einfacher Link ohne
eigene Skripte; das Anzeigen der Ansicht ruft keine fremden Dienste auf.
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

Instanzierung ist keine Organisationsfrage der Vertikalen:
- **Vertikale** ist eine Code-Organisation (Ordner mit öffentlicher Grenze in `index.ts`). Sie wird nicht instanziiert; ihre fachliche Laufzeit hat genau einen Ort, an dem App sie anlegt.
- **Instanziiert** werden Zustands-Träger (je Wirkungsbereich einer, von App oder der besitzenden Ansicht explizit erzeugt) und UI-Träger (pro sichtbarem Bereich einmal, instanzsicher über `useId`).
- Der Zustands-Träger erhält fremde Daten nur als Eingabe und rechnet selbst nicht gegen fremde Bestände; ein zweiter Wirkungsbereich entsteht durch einen weiteren Aufruf derselben Fabrik, nie durch das Importieren einer fremden Vertikalen.
- `src/shared` hält Datentypen, Kennungen und Validierung — keine Umsetzung, damit jede Instanz ihre Daten selbst hereinreicht bekommt.
- Öffentliche Verträge stehen im jeweiligen Abschnitt und in `index.ts`, der nach Adressat gruppiert: „für App“, „als Props-Wert für eine Vertikale“, „UI-freie Daten für Prüfungen“. Alles außerhalb von `index.ts` und `data.ts` ist privat und ohne Nachweis änderbar.

## Praxisziel-Verbindung

App reicht die umgesetzten Zielreferenzen ohne Projektnamen an
`usePracticeGoalCompletion`. Lernstand vereinigt sie über Themen- und
Teilthemen-ID mit den manuellen Markierungen. App übergibt das Ergebnis
`completedPracticeGoals` an Themen und Architektur-Abenteuer und nur
`manualPracticeGoals` an die Projektauswahl. Themen sperrt Haken mit
Projektverweisen. Lernstand lehnt manuelle Änderungen an diesen Zielen auch
über ältere Rückrufe ab. Projektänderungen lösen keine Speicherung im Lernstand aus.

Themen besitzt öffentliche Teilthemen und deren Praxisziele sowie Checkboxen und
anteilige Listensymbole. `TopicBrowser` konsumiert `completedPracticeGoals`
(`{ topicId, subtopicId }[]`) und `onPracticeGoalCompletedChange(topicId, subtopicId,
completed)`. App verbindet diese Props mit `usePracticeGoalCompletion` aus Lernstand.
Lernstand besitzt dafür `lernluchs.practice-goal-completion.v1` (`version: 1`,
`completedPracticeGoals`, nur manuell). Der Hook liefert Markierungen, explizite Speicheraktion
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

Beim Anlegen einer Geschichte stehen Support-Assistent, Lagerverwaltung und
„Der Messingautomat“ zur Wahl. Steampunk besitzt einen eigenen Handlungsbaum
mit drei Rettungsaufgaben und sechs Bewährungswegen; die Praxisziele sind
unabhängig von den anderen Abenteuern angeordnet.
Der interne Katalog kapselt Inhalte, Fassungen und Quellen je Abenteuer.
Die UI-freien Praxiszielbezüge tragen ihre Abenteuerkennung; die vollständige
Deckungsprüfung vergleicht alle aktuellen Abenteuer gemeinsam mit den öffentlichen Themenreferenzen. Jede Entscheidung verweist auf ein gültiges Ziel.

Geschichten liegen getrennt vom Lernstand in `lernluchs.architecture-adventure.v1`
mit `version: 1`, `treeVersion: 1` und `stories` (ID, Name, Entscheidungs-IDs,
optionale `contentVersion` und `adventureId`). Fehlende `adventureId` bedeutet
Support; Lagergeschichten verwenden `adventureId: "warehouse"`, Steampunk-Geschichten
`adventureId: "steampunk"`, ursprünglich jeweils mit Inhaltsfassung 1.
Inhaltsfassungen gelten je Abenteuer. Alte Daten brauchen keine Migration.
Neue Geschichten verwenden Fassung 4 für Support, 2 für Lager und 3 für den Messingautomaten. Bei Support gilt:
fehlend oder `1` verwendet die bisherigen kurzen Inhalte. Alle früheren Fassungen bleiben mit ihrem bestehenden Verlauf fortsetzbar. `contentBlocks.ts`
hält Kapitel- und Ergänzungsbausteine mit Kennung und Revision, `editions.ts`
ordnet jedem Abenteuer append-only Fassungen aus diesen Bausteinrevisionen zu;
unveränderte Bausteine behalten dabei ihre Revision. Eine Digest-Wacht unter
`tests/verticals/architecture-adventure` vergleicht jede veröffentlichte
Bausteinrevision und jede Fassung mit der Prüfvorlage
`publishedContentDigests.json`; neue Inhalte brauchen eine eigene Revision und
Fassung. Bei Abweichung nennt die Wacht je Bausteinrevision und Fassung den
erwarteten und den berechneten Wert; die berechneten Werte werden bei einer
geplanten Veröffentlichung in die Prüfvorlage übernommen. Fassung 3 unterscheidet mehrere echte
Optionen, lineare Erzählereignisse und Abschlüsse. Ein Ereignis hat eine explizite
Fortsetzung mit eigener stabiler ID; sein Besuch wird im bestehenden Verlaufsfeld
`decisions` gespeichert und braucht keine Lernmarkierung. Zukünftige Praxisziele fallen in der vollständigen
Deckungsprüfung gegen die öffentlichen Themenreferenzen als redaktionelle Lücke auf.
Jede Geschichte wird einzeln zugeordnet. Einträge mit unbekanntem Abenteuer,
unbekannter Fassung, nicht auflösbarem Weg, doppelter ID oder ungültiger Struktur
bleiben mit Grund als Rohdaten erhalten, werden sichtbar beschrieben und sperren
die übrigen Geschichten nicht; `saveStories` schreibt sie unverändert zurück.
`tests/app` verlangt deshalb zu jeder Voraussetzung jeder veröffentlichten Fassung
das lebende Praxisziel oder eine eingefrorene Bezeichnung. Strukturiert unlesbare
Ablagen und unbekannte Hauptversionen bleiben abgewiesen und werden nicht
überschrieben; ausdrücklich bestätigtes Zurücksetzen betrifft nur diesen Eintrag.
Fehlt Thema oder Praxisziel einer Wahl im aktuellen Themenbestand, bleibt die Wahl
spielbar und weist auf das entfallene Praxisziel hin; `retiredRequirementLabels`
friert für diesen Fall die damalige Bezeichnung ein. Aktuelle Lernmarkierungen
bleiben unverändert.
Speicherfehler übernehmen keine ungespeicherten Änderungen in die Anzeige.
Ein gespeicherter Weg bleibt bei später entfernten Lernmarkierungen erhalten.
Frühere Entscheidungen und zukünftige Kapitel sind nicht neu auswählbar.

Das Lesestudio besitzt während Geschichten und zugehöriger Themenbesuche die
Browsernavigation für Ansicht, Geschichten-ID und besuchten Schritt. Browser-Zurück
und -Vorwärts ändern ausschließlich die Ansicht. App verbindet dafür
`AdventureStudio.onNavigationOwnershipChange` mit
`TopicBrowser.browserNavigationEnabled`. Die unabhängige Themennavigation pausiert
währenddessen; ein aktiver Lerncheck übernimmt seine vorhandene Zurück-Funktion.
Jeder neue Verlaufseintrag erhält eine eigene gemeinsame Eintrags-ID. Kopierte
ansichtsspezifische Marker gelten nur bei passender Eintrags-ID als eigener Eintrag.
Der Fortschritt zeigt die mögliche Gesamtlänge des gewählten Verlaufs als Zahl
oder Spanne, ohne zukünftige Kapiteltexte offenzulegen.

## Bestehende Vertikale: Projekte

Projekte besitzt die lokale Liste unter `lernluchs.projects.v1` mit Name,
Startdatum und Zuordnungen über stabile ID-Paare. Es liefert über
`useProjects` die umsetzenden Projekte je Ziel in Listenreihenfolge mit
ID und Name sowie separat eindeutige umgesetzte Zielreferenzen ohne Namen.
Themen zeigt die Verweise am Praxisziel und öffnet Projekte über ihre ID.
Die Übersicht ist eine benannte Region ohne eigene Bereichsüberschrift; die
Ansichten nutzen die gemeinsame Seiteneinrückung `--page-gutter` ohne
zusätzliche Breitenbegrenzung. Aus einem Thema geöffnet liefert Projekte einen
gezielten Rückweg dorthin, sonst keinen allgemeinen Zurück-Schalter.
Projektumsetzungen ändern die manuellen Markierungen nicht.
App verbindet die schmalen Zielreferenzen und den Themenwechsel von Themen mit
den manuellen Markierungen aus Lernstand.

Die Zielauswahl ist eine Kartenliste in einer Spalte, in jeder Breite gleich:
Projektkopf als Abschnittszeile, darunter die Filterbedienung der Filter-Vertikale
(`GoalFilterControls`) mit Chip-Leiste, darunter die Karten. Ein Praxisziel ist
eine Karte mit Zieltext, Thema, den beiden Umschaltern „Vorgesehen“ und
„Umgesetzt“ (`input[type="checkbox"]` mit Namen `Vorgesehen: …` bzw.
`Umgesetzt: …`) und dem Knopf „Kurzinfo“, der die Kurzinfo innerhalb der Karte
aufklappt. Kurzinfo und Auswahl hängen an der Zielkennung (`key` über Themen-
und Teilthemen-ID) und an der Treffermenge, die sie geöffnet hat: Jede Änderung
eines Kriteriums schließt die Kurzinfo, kein Häkchen wandert auf ein anderes Ziel.
Gruppen: „Für dich vorgeschlagen“ und „Weitere Praxisziele“ ohne Kriterium,
„Treffer“ mit Kriterium, darüber „Für dieses Projekt vorgesehen“ für gesetzte
Zuordnungen, die der aktuelle Filter nicht trifft. Der Anwendungsstatus
(„Alle“, „Noch nie angewendet“, „Bereits angewendet“) ist dritter Knopf derselben
Zeile und erscheint als Chip; er ist ein Kriterium des Projektbereichs, nicht der
Filter-Vertikale. Lernpfade gibt es hier nicht.
Projekte rechnet die Treffer selbst gegen seine Ziele (`matchingGoals` aus Filter
über Kennung, Schwerpunkt und Suchfeldern) und erhält Reihenfolge und
Vorschlagsgruppe aus `orderedGoals`.
Der Wirkungsbereich der Projekte ist ein eigener Store (`paths: []`,
`persistence: "visit"`) von App; er liest und schreibt die gemeinsamen Einträge
der Themen nicht und bedient sich ausschließlich der `visit`-Aktionen.
Die Themensuche ruft weiterhin nur das lokale Modell auf; ihr Build-Index enthält
zusätzlich getrennte Vektoren für öffentliche Praxisziele.
