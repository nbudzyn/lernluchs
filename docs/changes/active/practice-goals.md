## Praxisziele
Bei jedem Thema soll es Praxisziele geben.
- Die Praxisziele werden in einem separaten Abschnitte unter den Quellen genannt, über den redaktionellen Metadaten.
- Praxisziele sind kurze Phrasen in der Art "AGENTS.md in einem Projekt verwendet", "Projektregeln gezielt aus AGENTS.md ausgelagert", "Datenstrukturen, Pseudocode und Gegenbeispiele skizziert" etc.
  - Text vielleicht ebenso in kursiv wie die Anker-Beschreibungen?
- 1 bis 4 Praxisziele je Thema
  - Nicht künstlich erhöhen. Praxisziele nicht trennen, wenn man sie ohnehin gemeinsam erreichen würde.
  - Gibt es mehrere alternative Technologien oder Ansätze (die man nicht zugleich durchführen würde), sind auch mehr Praxisziele zugelassen, z.B. "Spec Kit im Projekt eingesetzt", "Kiro im Projekt eingesetzt" etc.
  - Effektiv soll das gesamte Kernkonzept nahtlos durch die Praxisziele abgedeckt sein. ("Anwendung in der Java- und Webentwicklung" braucht nicht abgedeckt zu sein.)
  - Die Praxisziel-Beschreibung soll technologieneutral sein (außer das Ziel IST GERADE die Verwendung von Context7 o.Ä.).
  - Praxisziele sind keine BEISPIELE - sondern eher Teilthemen.
- Die Praxisziele lassen sich genauso manuell abkreuzen (und wieder "entkreuzen") wie die Quellen. Sie werden genauso gespeichert.
- Themenliste: Sobald mindestens eine Praxisziel angekreuzt (erreicht) ist, zeigt die Themenliste rechts vom Haken (vor dem Lerntest-Symbol) ein Symbol, das anzeigt, wie groß der Anteil der der erreichten Praxisiele ist (keine Zahlen, nur Symbol). Das Symbol zeigt z.B. dass man die Hälfte der Praxisziele erreicht hat. Ganz klar und befriedigend ist die Anzeige für vollständig erledigte Praxisziele.
  - Schlag dafür 3 GUI-Alternativen vor. Eine Kreis-Sektordarstellung und zwei weitere (Subagenten).
- Ergänze das Glossar

Mit den Praxiszielen kann der Lernende festhalten, welche Themen / Teilthemen er bereits in der Praxis (in eigenen PRogrammen / Projekten) verwendet hat - und welche eben noch nicht. Das erhöht die Verknüpfung mit eigenen Erfahrungen und bestenfalls den Lernerfolg.

WENN DIR ETWAS VERKNÜPFTES AUS EINFÄLLT (GAMIFICATION), DAS MAN HIER MIT ENTWICKELN KÖNNTE, MACH EINEN VORSCHLAG!

## Ziel, Umfang und Entscheidungen

- Ausschließlich Praxisziele, keine Lese-/Hörzeiten. Kernvertikalen: topics und learning-state; App komponiert. Beauftragte Abnahmekorrektur ergänzt help. Aufteilung in zwei Commits: Praxisziele (topics, learning-state), danach Hilfe (help) samt Abschlussarchivierung.
- Jedes Thema erhält redaktionell geschnittene Teilthemen (`subtopics`) mit stabiler, themenweit eindeutiger ID, neutralem Titel, genau einem Praxisziel (`practiceGoal`) und expliziten `relevanceIds`.
- Teilthemen sind unabhängig von Quellen und Relevanzbewertungen. Eine Relevanzbewertung beschreibt eine Technik im Einsatzkontext; mehrere Teilthemen dürfen dieselbe Bewertung referenzieren, ein Teilthema mehrere Bewertungen. Kein Ableiten von Teilthemen aus Quellen oder Relevanz-IDs.
- Normalerweise 1–4 Teilthemen; zusätzliche alternative Ansätze brauchen eine ausdrückliche redaktionelle Begründung. Das Kernkonzept ist vollständig abzudecken; Java-/Web-Beispiele müssen nicht einzeln abgedeckt sein.
- ID bei Umformulierungen erhalten; neue oder fachlich anders zugeschnittene Teilthemen erhalten neue IDs. Keine automatischen Übernahmen beim Aufteilen/Zusammenlegen. Entfernte IDs bleiben harmlose lokale Einträge; der Nenner verwendet nur aktuelle Ziele.
- Eigener versionierter localStorage-Eintrag für Praxisziel-Markierungen mit Paaren aus Themen- und Teilthemen-ID. Explizites An-/Abkreuzen; Fehlerbehandlung und Datenschutz wie Quellenmarkierungen. Keine Änderung von Lerncheck-Ergebnissen oder Quellenmarkierungen.
- Anzeige unter Quellen und vor redaktionellen Metadaten, Zielphrasen kursiv, native zugängliche Checkboxen.
- GUI-Alternativen: Kreissektor, Füllbalken, sich füllendes Abzeichen. Zwei Alternativen wurden durch einen Subagenten vorgeschlagen. Entscheidung: Kreissektor; vollständig gefüllt mit kontrastierendem Häkchen bei Abschluss. Kein sichtbarer Zahlenstand; Tooltip/zugänglicher Name nennen den Stand. Erst ab einem erreichten aktuellen Ziel sichtbar, zwischen Gelernt-Haken und Lerncheck.
- Gamification-Vorschlag: Abschluss deutlich im Symbol bestätigen; keine Punkte oder Serien. Weitere Gamification bleibt außerhalb dieser Story.
- Keine neuen Abhängigkeiten. Glossar, Inhaltsregeln und öffentliche Vertikalverträge ergänzen.

## Risiken und Abnahme

- Inhaltliche Zerlegung wird gegen das bestehende Kernkonzept und die bereits zugeordneten Relevanzbewertungen geprüft; keine neuen technischen Aktualitätsbehauptungen. Inhaltsbasis: bestehende Themen samt Primärquellen, redaktioneller Abgleich am 07.12.2026. Grenzen: keine externe Neubewertung der bestehenden Themen/Relevanzurteile in dieser Story.
- Automatisiert: vollständiger Teilthemenbestand und Referenzvalidierung, Markierung/Persistenz/Rücknahme, Speicherfehler, unabhängige Zustände, anteilige/vollständige Liste, zusätzliche/entfernte Ziele, Reihenfolge und App-Verbindung.
- Manueller Ablauf: Thema öffnen, Praxisziel markieren, Teilfortschritt sehen, alle markieren, neu laden, Markierung zurücknehmen; Desktop/Mobil und Tastatur prüfen.
- Nach letztem GREEN genau ein fokussiertes Code-Subagentenreview; lokale Pflichtsuite und Browserprüfung. Nutzerabnahme, Commit-Freigabe und ausdrücklicher Push-Auftrag sind erfolgt.

## Umsetzung und Nachweise

| Schritt | Ergebnis |
| --- | --- |
| RED: Teilthemen, Persistenz und Anzeige | Gezielter Silent-Runner: 44 bestanden, 6 fehlgeschlagen, 26,46 s, Exitcode 1. Neue Anforderungen scheiterten an fehlenden Teilthemen, fehlendem Speicherhook und fehlender Praxisziel-Anzeige. |
| GREEN: Teilthemen, Persistenz und Anzeige | 48 Themen mit 96 Teilthemen ergänzt. Silent-Runner über Teilthemen, Speicherhook, Themenansicht und Validierung: 62 bestanden, 10,26 s, Exitcode 0. TypeScript-Prüfung Exitcode 0. Bestehende Erwartung zur Abschnittsreihenfolge angepasst. |
| App-Verbindung | Chromium Desktop und Mobil: 2 E2E bestanden, 7,07 s, Exitcode 0; Tastatur, Teil-/Vollabschluss, Neuladen, Rücknahme, Zustandsisolation und Symbolreihenfolge geprüft. |
| Unabhängiges Subagentenreview | Genau ein fokussiertes Code-Review gegen Basis `0f5e91e`, einschließlich neuer Dateien und gezieltem Kontext in topics, learning-state und App. Kein Funktions-/Datenschutzfehler; ein mittlerer Befund zu dreifacher technischer Speicherlogik. Übernommen: `localProgressStorage.ts` bündelt I/O, JSON-Lesen und isoliertes Entfernen, Schemas/Meldungen/Aktionen bleiben fachlich lokal. Vor und nach Refactoring jeweils 15 Lernstand-Tests grün (8,75 s / 3,45 s), Exitcode 0. |
| Sicherheit | OSV Scanner 2.7.1 mit offiziellem SHA-256 verifiziert, aktuelle npm-Datenbank vom 07.12.2026: Offline-Lockfile-Scan grün, 233677 Datenbankeinträge, 11,52 s, Exitcode 0. |
| Browserprüfung | Chrome: AGENTS.md-Thema geöffnet; kursiv dargestellte Praxisziele unter den Quellen und vor Metadaten geprüft. Per Leertaste Teilabschluss, alle Ziele markiert, nach Neuladen Vollabschluss mit Häkchen bestätigt; Rücknahme zeigt wieder Teilfortschritt. Desktop 1440×1000 hell und Smartphone 390×844 dunkel geprüft, kein horizontaler Überlauf. |
| E2E-Abschluss | Gesamte lokale Desktop-/Mobil-Chromium-Auswahl: 97 bestanden (100,65 s); die initiale Fortschrittsprüfung des Praxisziel-E2E wurde nach Ergänzung der Hilfebeispiele auf die Themenliste eingegrenzt. Beide betroffenen Desktop-/Mobil-Fälle im gezielten Abschlusslauf grün, 9,74 s, Exitcode 0. Die 96 unveränderten Fälle behalten gemäß Prüfstrategie ihren grünen Nachweis; damit 98 aktuelle lokale E2E-Fälle grün. Firefox-Nachweis gemäß Prüfstrategie durch CI des veröffentlichten Commits. |
| Abschließende Pflichtsuite | Nach letzter produktrelevanter Änderung `npm run --silent check` vollständig grün: Formatierung, Type-Aware-Lint, TypeScript, Runner-Selbsttests, 270 Unit-/Komponententests (93,07 s), 40 Inhaltsprüfungen (3,47 s), Architektur, Lizenzen und Produktionsbuild; Gesamtdauer 119,82 s, Exitcode 0. Zwei fachliche Vertikalen (topics, learning-state), Whitespace-Prüfung grün. |
| Dokumentation | Glossar, Inhaltsregeln, Vertikalvertrag und aktive Spec inhaltlich geprüft; `npm run --silent test:docs`: 1 bestanden, 1,86 s, Exitcode 0. |
| Abnahme | Manuelle Nutzerabnahme sowie Commit und Push freigegeben. Beauftragte kurze GUI-Abnahmekorrekturen sind umgesetzt und abschließend geprüft. |
## Abnahmekorrekturen

- Kurzer Hinweis unter Praxisziele: „Häkchen für im Projekt angewendet“, gleiche Typografie wie Quellen-Häkchenhinweis; bisherige Erklärungszeile entfällt.
- Hilfe mit zwei kurzen Symbolzeilen: ein Drittel als Teilabschluss und Vollkreis mit Häkchen als vollständiger Abschluss.
- Zitierter Zeit-Erklärungstext ist im eigenen Checkout und im aktualisierten origin/main nicht enthalten; es wird kein Zeit-Feature ergänzt.
- Manuelle Abnahme, Commit und Push sind freigegeben. Vor Integration alle Pflichtnachweise für den endgültigen Stand aktualisieren und Fast-forward prüfen.
- RED/GREEN Abnahmekorrekturen: vorhandenen Hilfetest um beide Symbolzustände und kurze Texte erweitert; RED wegen fehlender Symbole/Texte (1 fehlgeschlagen, Exitcode 1), danach GREEN: 2 gezielte Tests bestanden, 44 übersprungen, 2,60 s, Exitcode 0. Die Textkürzung ist eine direkte redaktionelle Korrektur. Das einmalige Code-Review bleibt abgeschlossen; keine zusätzliche Reviewrunde für die Abnahmekorrekturen.

- Abschließende Browserprüfung der Abnahmekorrekturen: Chrome Desktop hell sowie 390×844 dunkel, beide Hilfesymbole und kurze Texte sichtbar, kein horizontaler Überlauf. Computed Styles bestätigen identische Schriftfamilie, Größe, Gewicht und Farbe für Quellen- und Praxisziel-Häkchenhinweis; bisherige Erklärungszeile nicht vorhanden.
