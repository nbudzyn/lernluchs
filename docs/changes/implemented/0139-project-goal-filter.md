## GUI vereinfachen – Praxisziele gezielt auswählen

Projekte verwendet bei „Praxisziele auswählen“ die Filter-Vertikale. Nur einzelne passende
Praxisziele anzeigen. Anwendungsstatus und Zuordnungen erhalten. Nach Filterwechsel,
Projektwechsel und verspäteten Suchantworten dürfen Details und Auswahl nie auf
falsche Ziele verweisen.

Keine direkten Abhängigkeiten zwischen den Vertikalen, sondern über app oder shared integrieren (was architektonisch besser ist).

## Ziel und Umfang

**Ziel**

- Das Projekte-Panel „Praxisziele auswählen“ bedient sich der gemeinsamen Filter-Vertikale. Die
  eigene Minisuche „Mit lokaler KI suchen“ und das Menü „Anwendung“ entfallen.
- Sichtbar sind nur die einzelnen Praxisziele, die alle aktiven Kriterien treffen – nie ganze Themen.
- Anwendungsstatus und die Zuordnungen des Projekts bleiben vollständig erhalten.
- Kurzinfo und Auswahl hängen an der Ziel-Kennung, nie an einer Listenposition. Nach
  Filterwechsel, Projektwechsel oder einer verspäteten KI-Antwort dürfen sie nicht auf ein
  anderes Ziel zeigen.

**Nicht-Ziele**

- Kein Praxisziel aus den Themendetails per Klick einem Projekt zuordnen (eigene Backlog-Story).
- Keine neue Persistenz für die Projekte-Filterung und keine Geräte-Synchronisation.
- Keine Änderung an Lernpfad-Speicherung, Lernstands-Markierungen oder Themeninhalten.

**Vertikale:** Projekte und Filter. App und Shared zählen nicht mit; zwei Commits (siehe Umfang).

**Umfang in zwei Commits**

1. Filter und Themen: Zustand aus der GUI gelöst, App-hosted Store pro Wirkungsbereich,
   Instanz-IDs in der GUI, Themen liefern ihren Filter-Katalog als einen schmalen Export.
   Verhaltenserhaltend.
2. Projekte: Kartenliste nach Entwurf 2 mit zielgenauen Treffern, Chip-Leiste, Kurzinfo in der
   Karte und den Schutz gegen veraltete Zustände.

## Entscheidungen

- **Instanz, nicht Vertikale.** Instanziiert werden Zustands- und UI-Träger, keine Vertikalen.
  Die Filter-Vertikale liefert eine Store-Fabrik (Katalog plus Persistenz) und eine GUI, die pro
  sichtbarem Bereich genau einmal eingehängt wird; Leser sind beliebig viele. Ein Zustands-Träger
  gilt pro Wirkungsbereich und wird explizit von App erzeugt. Geteilte Namensräume
  (localStorage-Schlüssel, DOM-IDs, History-Einträge) brauchen eine explizite Instanz- oder
  Bereichszuordnung. Diese Regel kommt dauerhaft in
  [Vertikalen und Grenzen](../architecture/verticals-and-boundaries.md).
- **Getrennte Wirkungsbereiche statt geteiltem Zustand.** Beim Themenbesuch aus einem Projekt
  leben bereits heute zwei `TopicBrowser` gleichzeitig (`AdventureStudio` rendert `projects.view`
  und den versteckten `topicsView`, Zeilen 175–176). Zwei schreibende Filter-Instanzen auf
  denselben Schlüsseln waren der Ausgangspunkt. Projekte bekommt deshalb einen eigenen,
  besuchsbegrenzten Store und schreibt `lernluchs.practice-focus-filter.v1` und
  `lernluchs.learning-path-filter.v1` nicht.
- **GUI nach Entwurf 2** (Entwurf 1 und 3 lagen dem Nutzer vor, Wahl: 2). Eine Spalte in allen
  Breiten: Projektkopf als Abschnittszeile; Filterzeile mit Suchfeld, „Schwerpunkte“, „Suche mit
  KI“ und „Anwendung“; darunter die Chip-Leiste mit Trefferzähler und entfernbaren Chips je
  Kriterium einschließlich „Alle Filter aufheben“; Karte je Praxisziel mit Zieltext, Themenzeile,
  Statusplakette, zwei beschrifteten Umschaltern und innerhalb der Karte aufklappbarer Kurzinfo.
  Gruppen „Für dich vorgeschlagen“, „Weitere Praxisziele“, bei Filter „Treffer“ und
  „Für dieses Projekt vorgesehen“.
- **Lernpfade bleiben im Projekte-Bereich weg**, ohne neuen Abschalt-Schalter: Der
  Projekte-Katalog nennt `paths: []`, und die Filter-Oberfläche blendet den Lernpfad-Teil aus,
  wenn der Katalog keine Lernpfade enthält.
- **Umschalter bleiben Checkboxen.** Die beschrifteten Umschalter der Karte sind als Pillen
  gestaltet, behalten aber `input[type="checkbox"]` und die zugänglichen Namen
  „Vorgesehen: …“ und „Umgesetzt: …“. Screenreader sagen denselben Text, bestehende
  `toBeChecked`-Prüfungen bleiben gültig.
- **Ziel-Treffer im gemeinsamen Vertrag.** Die Filter-Vertikale gibt neben den sichtbaren
  Themen-IDs auch die getroffenen Ziel-IDs heraus; Projekte entscheidet die Treffermenge nicht
  aus eigener Sicht.
- **Schreibende und zeigende Instanz getrennt.** App setzt beim Themenbesuch aus einem Projekt
  zwei `TopicBrowser` ein (Hauptansicht versteckt, Besuchsansicht sichtbar). Beide lesen
  denselben Themen-Wirkungsbereich, aber nur die sichtbare Fläche rendert die Filter-Oberfläche;
  App teilt das ausdrücklich mit. Bisher schrieb auch die versteckte Ansicht in
  `lernluchs.practice-focus-filter.v1` und stellte damit beim Zurückkehren die alte Auswahl
  stumm wieder her.
- **Schreibverbot als ausdrücklicher Modus.** Steigt die Themenübersicht über ein Teilthema aus
  einem Abenteuer ein, setzt `TopicBrowser` die Filter zurück und durfte bisher nicht
  mitschreiben (`temporaryFilters`). Der Store hält dafür einen ausdrücklichen Schreibmodus
  pro Wirkungsbereich statt einer impliziten Hook-Eigenschaft.
- **Kriterien zum Entfernen kommen aus dem Filter.** Der Store liefert seine aktiven Kriterien
  mit Beschriftung und Einzel-Rücksetzer; die Chip-Zeile baut Projekte, weil dort der
  projekteneigene Anwendungsstatus mitschwingt.
- **Keine neuen Abhängigkeiten.** Kein persönlicher Zustand verlässt das Gerät; der
  Projekte-Filter ist besuchsbegrenzt und wird nicht gespeichert.

**Belege (Prüftag 31.12.2026).** React zu `useSyncExternalStore`: „This lets you use the same
external store from different components“, „The store snapshot returned by `getSnapshot` must be
immutable“ – Grundlage für einen Store außerhalb von React mit mehreren Lesern. MDN zum
`id`-Attribut: „must be unique within the entire document“ – deshalb muss eine mehrfach
eingehängte Filter-Oberfläche alle IDs pro Instanz bilden (`useId`); heute sind
`id="learning-path-picker"` und `aria-controls="ai-search-picker"` hartcodiert. Feature-Sliced
Design als Vergleich für schnittartige Grenzen: „Slices cannot use other slices on the same
layer“ und die App-Schicht als „routing, entrypoints, global styles, providers“ – Grenzen sind
Quellcode-Grenzen, keine Laufzeit-Instanzen. Verbleibende Unsicherheit: keine; die Regel folgt
aus den beiden zitierten technischen Zwängen und der vorhandenen Architekturvorgabe.

## Risiken und Abnahme

- **Zwei schreibende Store-Instanzen desselben Bereichs.** Abnahme: Im Browser prüfen, dass ein
  Themen-Filter im Projekt keine Wirkung zeigt und umgekehrt, und dass `lernluchs.practice-focus-filter.v1`
  nach dem Filtern im Projekt unverändert bleibt.
- **Veraltete Zustände.** Abnahme: Schnellfilter ändern, Projekt wechseln und eine verspätete
  KI-Antwort eintreffen lassen; die geöffnete Kurzinfo schließt sich, kein Häkchen wandert auf
  ein anderes Ziel, kein Umschalter zeigt ein anderes Ziel.
- **Bewusste Abweichung: Trefferzahlen.** Der Zähler in der Chip-Leiste zählt Praxisziele,
  nicht Themen. Die Themen-Zähler der Zusammenfassung bleiben unverändert.
- **Sichtbarer Umbau der Projekte-Ansicht.** Bestehende Prüfungen, die Tabellenspalten,
  Kurzinfo-Seitenleiste oder das Menü „Anwendung“ erwarten, sind auf das neue Bild umustellen –
  inhaltliche Anforderungen (116 Ziele ohne Filter, Vorschlagsgruppe, Zählstand, Rückwege) bleiben
  als Prüfung erhalten.
- **Browserabnahme.** Chromium Desktop und 420 px: Projekt öffnen, Schnellfilter plus
  Schwerpunkt setzen, nur passende Einzelziele prüfen, einzelne Chips entfernen und
  Zuordnungen umschalten, Kurzinfo in der Karte öffnen, „Zum Thema →“ und beide Rückwege
  prüfen, „Meine Planung“ umschalten. Ergebnis in diesem Abschnitt festhalten.

## Umsetzung und Nachweise

Commit 1 (Filter und Themen, verhaltenserhaltend):

| Schritt | Ergebnis |
| --- | --- |
| RED | Keine eigene RED-Stufe: Commit 1 ändert kein Verhalten, die bestehende Suite ist das Netz. Der KI-Ablauf wanderte von `tests/verticals/filter/useSemanticFilter.test.ts` nach `tests/verticals/filter/goalFilterStore.test.ts` und beschreibt dort den neuen Vertrag in 7 Prüfungen: verspätete KI-Antwort nach `reset` und nach einer folgenden Suche verworfen, Fehler bleibt wiederholbar, Melder je Wirkungsbereich, Zustandsmoment referenzstabil, Speichern nur über `stored`, `visit` schreibt nicht, Schreibfehler gemeldet, `dispose` gibt den Client frei. Commit 2 stellt die Projekte-Prüfungen zuerst auf Entwurf 2. |
| GREEN | `PASS Unit/Komponenten: 460 bestanden; 80,78 s; Exitcode 0` (31.12.2026). `tests/app` und die Prüfungen der übrigen Vertikalen sind unverändert; nur die beiden Browser-Selektoren in `e2e/verticals/topics/topic-path-filter.spec.ts` folgen den instanz-generierten IDs (`data-goalfilter`). |
| REFACTOR | `useSemanticFilter` aufgelöst: die KI-Maschine liegt in `goalFilterStore.ts` (`request`-Identität verwirft verspätete Antworten), `FocusChoices` verliert seinen eigenen Hook, `matchingTopics` nimmt `SearchState` aus Shared, `index.ts` von Filter und Themen nach Adressat gruppiert, DOM-Kennungen über `useId` mit `data-goalfilter`-Merkmale für Prüfskripte. Instanzregel und beide öffentlichen Verträge in [Vertikalen und Grenzen](../../architecture/verticals-and-boundaries.md#übergreifende-grenzen) festgehalten. |
| Pflichtsuite | `check` mit Exitcode 0: Format, Lint (0 Warnungen), Typprüfung, Runner-Prüfungen, `PASS Unit/Komponenten: 460 bestanden`, Inhalte `47 bestanden`, `no dependency violations found (259 modules, 662 dependencies cruised)`, Vertikalenzuordnung, Lizenzen, Build. `docs`: `PASS Unit/Komponenten: 1 bestanden; Exitcode 0`. `e2e`: `PASS E2E: 139 bestanden, 1 übersprungen; 111,42 s; Exitcode 0` (Chromium Desktop und Mobil, 31.12.2026). |
| Abnahme | Positiv. Der Entwickler hat die Browserabnahme am 31.12.2026 bestanden; sie gilt der gemeinsamen Fläche beider Commits (Aufzählung unter „Risiken und Abnahme“). Commit-Freigabe erteilt. |

Commit 2 (Projekte nach Entwurf 2):

| Schritt | Ergebnis |
| --- | --- |
| RED | `tests/app/projects.test.tsx` zuerst auf das neue Bild gestellt: `FAIL Unit/Komponenten: 3 bestanden, 1 fehlgeschlagen` — „Anwendung“ ist kein `<select>` mehr. Danach umgestellt und zwei Prüfungen ergänzt (Chips einzeln entfernen; Kriterien des Projekts bleiben außerhalb der gemeinsamen Einträge und ohne Lernpfade). |
| GREEN | `PASS Unit/Komponenten: 462 bestanden; 103,71 s; Exitcode 0` (31.12.2026) — gegenüber Commit 1 genau die zwei neuen Prüfungen. |
| REFACTOR | Neue Bausteine in Filter: `GoalFilterControls` (Filterzeile, Chip-Leiste mit Einzel-Rückbau, gemeinsame KI-Statuszeile) und `matchingGoals` (Treffer je Einzelziel); die KI-Statuszeile nutzen Themen und Projekte gemeinsam. Projekte: Zeilentabelle, Minisuche, `<select>` und Kurzinfo-Seitenleiste durch Karten mit Kurzinfo in der Karte ersetzt; Kurzinfo und Auswahl hängen an `key(goal)` und an der Treffermenge, die sie öffnete. `GoalSearch`/`useMatches` entfallen — die Suche kommt aus dem Wirkungsbereich. `index.ts` von Projekte nach Adressat gruppiert. |
| Pflichtsuite | `check` mit Exitcode 0: Format, Lint (0 Warnungen), Typprüfung, Runner-Prüfungen, `PASS Unit/Komponenten: 462 bestanden; 83,45 s`, Inhalte `47 bestanden`, `no dependency violations found (261 modules, 677 dependencies cruised)`, Vertikalenzuordnung, Lizenzen, Build. `docs`: `PASS Unit/Komponenten: 1 bestanden; Exitcode 0`. `e2e`: `PASS E2E: 139 bestanden, 1 übersprungen; 108,72 s; Exitcode 0` (Chromium Desktop und Mobil, 31.12.2026). Zwei Browser-Selektoren folgen dem neuen Bild: die Außenabstände der Planung messen `.project-goals`, `.project-head` und `.goal-filter` statt `.layout`, `.head` und `aside`; die Prüfung „kein Umgesetzt-Verweis“ gilt der sichtbaren Themenansicht, weil die Projektansicht beim Themenbesuch eingehängt bleibt und ihr Karten-Text sonst mitzählt. |
| Abnahme | Positiv. Derselbe Durchgang des Entwicklers am 31.12.2026 in Chromium Desktop und schmaler Breite schließt die Karte, die Chip-Leiste und beide Rückwege ab (Aufzählung unter „Risiken und Abnahme“). Commit-Freigabe erteilt. |

Abweichungen von Entwurf 2 (bewusst):

- Die Karte ohne Treffer bietet nur „Alle Filter aufheben“; der im Entwurf
  vorgesehene Knopf „Schwerpunkt wechseln“ entfällt, weil der
  Schwerpunkte-Knopf direkt darüber liegt und eine Fernsteuerung seiner
  Popover-Klappe erfordert hätte.
- Der Schnellfilter durchsucht Zieltext, Alltagsanker, Thema und Kernsatz. Die
  frühere Minisuche verglich zusätzlich Teilthemen-Titel und alle
  Themen-Feldinhalte; `practiceReferences` führt diese Felder nicht mit, ihre
  Aufnahme hätte eine dritte Vertikale in diesem Commit erfordert. Die KI-Suche
  deckt den vollen Thema-Text weiterhin über ihre Einbettungen ab.
- Der Knopf „Kurzinfo“ behält die bedienbare Bezeichnung `Info: <Praxisziel>`
  (sichtbar „Kurzinfo“), damit Prüfskripte und Hilfsmittel ein einzelnes Ziel
  ansprechen.


