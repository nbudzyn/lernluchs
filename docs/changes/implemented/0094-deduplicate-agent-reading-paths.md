## Spec-Duplikate in den Lesepfaden aggressiv entfernen, um den Kontext vor allem für Entwicklungsaufgaben knapp und eindeutig und gute Ergebnisse nicht zu blockieren
Spec-Duplikate in den Agent-Lesepfaden aggressiv entfernen

- Erst den Baum aller Lesepfade ermitteln, beginnend bei der AGENTS.md. Für beliebige Aufgaben
- Dann für jeden Pfad von der Wurzel zu einem Blatt alle inhaltichen Duplikate finden und aus den untergeordneten Knoten (Dokumenten, Abschnitten) entfernen

Ziele:
- Kontext (vor allem für Entwicklungsaufgaben) knapp und eindeutig halten
- Gute Ergebnisse nicht zu blockieren
- Kontext sparen
- Unnötige Schritte durch unklare Anweisungen verhindern

Nach wie vor: Wir wollen Benutzer-Freigaben vermeiden.

## Umfang und Abnahme

Reine Dokumentations-Story ohne fachliche Vertikalen. Für jede Aufgabe gelten die
passenden Pfade gemeinsam. Ein Pfad endet bei der zuständigen Regel, Anleitung
oder Bestandsbeschreibung. Optionale Links zu Quellen, Beispielen, historischen
Specs und Archivbefunden eröffnen keine Pflichtlektüre. Laufende Story-Specs
ergänzen die Pfade mit ihren konkreten Anforderungen. Archivierte Specs bleiben
historische Nachweise.

Die Abnahme prüft, ob alle Aufgabentypen weiterhin zur passenden Regel führen,
ob Duplikate entlang der Pflichtpfade entfernt sind und ob die Voraussetzungen
für Schreibbesitz, Nachweise, Abnahme, Commit und Push auffindbar bleiben.
Die Story führt keine zusätzlichen Nutzerfreigaben ein.

## Lesepfade vor der Bereinigung

Wurzel ist `AGENTS.md`. Sie verweist immer auf den Index, bei Story-Arbeit
außerdem auf die passende aktive Spec oder genau einen Backlog-Eintrag. Der
Index öffnet die folgenden Zweige. Die rechte Spalte zeigt verpflichtende
Fortsetzungen bei passendem Auftrag oder Ereignis. Rückverweise überspringen
bereits Gelesenes.

| Aufgabe | Einstieg im Index | Fortsetzung |
| --- | --- | --- |
| Ablauf und erste Story | Entwicklungsablauf, Backlog und Änderungs-Workflow | Refinement → Worktree-Start → aktive Spec → Umsetzung → Prüfung → Abnahme und Abschluss. Bei eingegrenztem Auftrag endet der Pfad nach Refinement oder Aktivierung |
| Implementierung, Worktree, Hooks und lokale Starts | Worktree-Ablauf, bei Einrichtung zusätzlich Worktree-Einrichtung | Einrichtung und Chats, Installation, Ports je nach Arbeitsschritt |
| Funktionsumfang, Begriffe und Empfehlungen | Produktstand, Glossar, Meta-Auswertung | Produktstand → geplante Erweiterungen im Backlog bei Bedarf. Meta-Auswertung → Produktstand, Architektur, Vertikalverträge, dauerhafte Vorgaben und Prüfstrategie zur Einordnung |
| Code und Architektur | Architekturübersicht, dauerhafte Architekturregeln, übergreifende Grenzen und betroffene Vertikalabschnitte | Aktive Spec bei Story-Arbeit, Datenschutz und Prüfumfang bei produktrelevanten Änderungen |
| Thema, Quelle, Lernpfad und Metadaten | Gemeinsame Inhaltsregeln, Sprache/Stil, Pflichtmetadaten und fachliche Qualitätsprüfung nach Anlass | Neues Thema → gesamte redaktionelle Richtlinie und Quellenregeln. Fachliche Qualitätsprüfung → Quellenregeln |
| Fragen | Gemeinsame Inhaltsregeln und Regeln für Fragen | Fachliche Qualitätsprüfung und Quellenregeln bei fachlichen Aussagen. Fragenregeln → unabhängige fachliche Prüfung und Validierung |
| Recherche | Rechercheablauf und Quellenregeln | Quellenarten → Personen finden → Themen aktualisieren. Übernahme → redaktionelle Richtlinie und Änderungs-Workflow |
| Suchtexte | Erzeugungsprompts und Trennung der Testfragen, aktive Such-Spec | Vorlagen für den jeweiligen Auftrag |
| NotebookLM | Podcast-Ablauf, bei redaktioneller Arbeit zusätzlich die Inhaltsregeln | Auftrag → Wiederaufnahme und Quellenauswahl → Quellenregeln → Notebook/Audio. Übernahme zusätzlich → redaktionelle Prüfung und Qualitätsstrategie |
| Teständerung und Testlauf | Testorganisation, CI-Prüfungen und lokale Testaufrufe je nach Auftrag | Bei Timeout → Timeout-Anleitung mit eigenem Diagnose- und Entscheidungsablauf |
| Produktprüfung und Review | Datenschutz, Prüfumfang und CI-Prüfungen, TDD und Spec-Nachweise | Nach letztem GREEN → Reviewvertrag und Übergabe → endgültige Prüfung |
| Dokumentation und IDE | Dokumentationstests, Prüfumfang, bei IntelliJ-Formatierung deren Anleitung | Dokumentenabnahme bei reiner Dokumentation |
| Abhängigkeiten | Abhängigkeiten und Sicherheit | Begründung in der aktiven Spec, produktrelevanter Prüfpfad |
| Commit und Integration | Abschluss und Archivierung, Prüfumfang | Freigaben aus der Wurzel, für Integration Worktree-Ablauf |

Direktverweise der Wurzel führen außerdem zum Worktree-Ablauf, zum
Reviewvertrag, zu den lokalen Testaufrufen, zum Prüfumfang und zur
Testorganisation. Sie sind Abkürzungen zu denselben Zweigen.

## Umsetzung

- Der Index führt zum jeweiligen Arbeitsschritt. Die bisherige Ablaufübersicht
  verweist auf den Änderungs-Workflow. Der Auflösungsweg für alte Links bleibt erhalten.
- Story-Ablauf, Reviewvertrag, Testaufrufe und Worktree-Ablauf tragen jeweils
  ihre eigenen Verfahrensdetails. `AGENTS.md` hält die zentralen Schranken.
- Architekturübersicht und Vertikaldokumentation beschreiben den Ist-Stand
  und die konkreten Verträge. Die dauerhaften Vorgaben enthalten die
  Architekturregeln. Die Qualitätsstrategie beschreibt ihre Prüfungen.
- Recherche, Redaktion und Podcast-Übernahme nutzen die gemeinsamen
  Quellenregeln. Eigenständige Auftragsvorgaben wie die Quellenauswahl und
  gespeicherte Auftragsbestätigung für NotebookLM bleiben bei ihrem Ablauf.
- Die Abgrenzung zwischen RED/GREEN und Dokumentenprüfung, zwischen internem
  Review und externer Fragenprüfung sowie zwischen Abnahme, Commit und Push
  bleibt über die jeweiligen Aufgabenzweige erreichbar.

## Nachweise

- Die erste Story wurde wortgetreu aktiviert. Ein Vergleich mit dem Basisstand
  bestätigt, dass die übrigen Backlog-Einträge unverändert sind.
- Die 15 bearbeiteten Leitdokumente gingen von 9.190 auf 7.894 Wörter zurück.
  Aktive Spec und Backlog-Verschiebung sind in dieser Messung ausgenommen.
- Die Pfadprüfung ging die Aufgabenzweige aus dem Index und die einschlägigen
  Folgeverweise durch. Die technische Prüfung kontrollierte 223 relevante
  relative Verweise einschließlich Rückverweisen auf geänderte Dokumente.
  Keine neuen defekten Ziele. `git diff --check` war grün.
- `npm run --silent test:docs` unter Node 24.22.1: 1 bestanden,
  1,74 s, Exitcode 0. Die Glossar-Testeingaben blieben unverändert.
- Reine Dokumentationsänderung. RED/GREEN, Code-Subagentenreview und
  Browserabnahme sind ausgenommen. Manuelle Dokumentenabnahme und
  ausdrückliche Commit-Freigabe sind erfolgt.
