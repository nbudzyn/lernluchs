# Dokumentationsindex

Alle passenden Tabellenzeilen gelten gemeinsam. Folge ausdrücklichen
Arbeitsanweisungen in den verlinkten Abschnitten. Quellennachweise, Beispiele
und Archivverweise bei Bedarf nachschlagen.

| Wenn du … | lies zuerst |
| --- | --- |
| den Entwicklungsablauf klären oder eine Story vollständig umsetzen willst | [Story-Ablauf](changes/README.md#eine-backlog-story-vollständig-umsetzen) |
| eine Implementierung beginnst oder fortsetzt | [Worktree-Einstiegscheck](quality/worktrees.md#vor-dem-ersten-edit) |
| Worktrees oder Hook-Vertrauen einrichtest | [Einrichtung und Chats](quality/worktree-setup.md#einrichtung-und-chats) |
| Abhängigkeiten oder Modellartefakte in einem Worktree bereitstellst | [Installation und lokale Dateien](quality/worktree-setup.md#installation-und-lokale-dateien) |
| Apps oder Tests in mehreren Worktrees startest | [Parallele App- und Teststarts](quality/worktree-setup.md#parallele-app--und-teststarts) |
| IntelliJ-Formatierung einrichtest oder änderst | [IntelliJ-Formatierung](quality/intellij-formatting.md) |
| den aktuellen Funktionsumfang verstehen willst | [Produktstand](product/vision-and-scope.md) |
| den Nutzen der Lernthemen für die Weiterentwicklung von Lernluchs bewerten willst | [Meta-Auswertung und priorisierte Empfehlungen](product/meta-development-opportunities.md) |
| den aktuellen Aufbau oder Architekturgrenzen brauchst | [Architektur und Leitplanken](architecture/target-architecture.md) |
| einen Begriff nachschlagen willst | [Glossar](product/glossary.md) |
| die Reihenfolge geplanter Stories brauchst | [Story-Backlog](product/story-backlog.md) |
| Gamification für Lernluchs auswählen willst | [20 Patterns und priorisierte Vorschläge](product/gamification-patterns.md) |
| Code oder Laufzeitverhalten änderst | [Architekturregeln](governance/durable-rules.md#architektur-und-änderungen) |
| in einer Vertikalen implementierst | [öffentliche Verträge](architecture/verticals-and-boundaries.md#übergreifende-grenzen) und die Abschnitte der betroffenen Vertikalen |
| Themen, Quellen, Lernpfade oder Fragen bearbeitest oder prüfst | [Gemeinsame Inhaltsregeln](content/editorial-policy.md#gemeinsame-inhaltsregeln) |
| Suchtexte für die lokale KI erzeugst oder vergleichst | [Erzeugungsprompts und Trennung von Testfragen](content/semantic-search-prompts.md) sowie die aktive Such-Spec |
| NotebookLM-Podcasts aus Primärquellen beauftragst, prüfst oder übernimmst | [Podcast-Ablauf](content/notebooklm-podcasts.md) |
| bestehende Thementexte, Titel oder Alltagsanker änderst | [Sprache und Stil](content/editorial-policy.md#sprache-und-stil) |
| redaktionelle Metadaten bearbeitest | [Pflichtmetadaten](content/editorial-policy.md#pflichtmetadaten) |
| fachliche Aussagen oder Quellen prüfst oder änderst | [Fachliche Qualitätsprüfung](content/editorial-policy.md#fachliche-qualitätsprüfung) und [Quellenregeln](content/source-selection.md) |
| neue Entwicklungen recherchierst | [Rechercheablauf](product/latest-developments.md) und [Quellenregeln](content/source-selection.md) |
| die aktuelle Relevanz einer KI-Technologie für eine Entwicklungsaufgabe bewertest | [Zehn Ermittlungswege](product/ai-technology-relevance.md) |
| ein neues Thema anlegst | die vollständige [redaktionelle Richtlinie](content/editorial-policy.md) und [Quellenregeln](content/source-selection.md) |
| Fragen erstellst, änderst oder prüfst | [Regeln für Fragen](content/question-authoring.md) |
| Tests anlegst oder änderst | [Testorganisation](quality/verification-strategy.md#testorganisation) |
| Tests, CI, Sicherheit oder Releases änderst | [Pflichtprüfungen](quality/verification-strategy.md#derzeit-ausgeführte-ci-prüfungen) |
| Tests lokal ausführen willst | [Verbindliche Silent-Runner und Ausgabe](quality/verification-strategy.md#lokale-testaufrufe-und-ausgabe) |
| ein Test-Timeout auftritt | nur dann [Timeout-Diagnose und Entwicklerentscheidung](quality/timeout-diagnostics.md) |
| Code, Tests, Laufzeitinhalte, App-Konfiguration, Abhängigkeiten oder Prüfskripte änderst | [Produkt und Datenschutz](governance/durable-rules.md#produkt-und-datenschutz), [Prüfumfang und Nachweise](quality/verification-strategy.md#prüfumfang-und-nachweise) und [Pflichtprüfungen](quality/verification-strategy.md#derzeit-ausgeführte-ci-prüfungen) |
| Dokumentation änderst | [Dokumentationstests](quality/verification-strategy.md#dokumentationstests) und [Prüfumfang und Nachweise](quality/verification-strategy.md#prüfumfang-und-nachweise) |
| nur IDE-Einstellungen änderst | [Prüfumfang und Nachweise](quality/verification-strategy.md#prüfumfang-und-nachweise) |
| Abhängigkeiten änderst | [Abhängigkeiten und Sicherheit](governance/durable-rules.md#abhängigkeiten-und-sicherheit) |
| die erste Story verfeinerst oder aktivierst | [Erste Backlog-Story vorbereiten](changes/README.md#erste-backlog-story-vorbereiten) |
| eine fachliche oder architektonische Änderung implementierst | [TDD und Spec-Nachweise](changes/README.md#tdd-und-spec-nachweise) |
| nach dem letzten GREEN einer Story das verpflichtende Subagentenreview durchführst | [Reviewvertrag und Übergabe](quality/code-review.md) |
| committen willst | [Abschluss und Archivierung](changes/README.md#abschluss-und-archivierung) und [Prüfumfang und Nachweise](quality/verification-strategy.md#prüfumfang-und-nachweise) |

Bei konkreten Fragen zu Schutzwirkung, Hooks oder Testisolation steht das
[Schreibsperren-Konzept](quality/worktree-lock-concept.md) zur Verfügung.

## Geltungsreihenfolge

Die Handlungsschranken in [AGENTS.md](../AGENTS.md) gelten unabhängig von dieser Rangfolge:

1. Die konkrete, aktive Änderungs-Spec in `docs/changes/active/`.
2. Die dauerhaften Vorgaben in `docs/governance/`.
3. Architektur-, Produkt-, Qualitäts- und Inhaltsdokumente.
4. Beschreibende Bestandsdokumente.

Bei widersprüchlichen Vorgaben nicht raten: Arbeit anhalten und Spec oder
dauerhafte Vorgabe ausdrücklich korrigieren.
