# Fragen entfernen, die nicht kontextfrei sind

Aus allen Lerntests diejenigen Testfragen entfernen, die ohne Kontext nicht zu verstehen / nicht zu beantworten sind.
- Beispielweise Fragen, die sich auf "das Beispiel" beziehen

Ein sachkundiger Benutzer soll die Fragen richtig beantworten können, auch wenn er nicht genau diese Primärquellen gelesen hat (also z.B.
nicht "das Beispiel" kennt) - sondern andere Quellen, die dieselbe Materie mit anderen Beispielen erklären.

## Ziel und Umfang

Alle vorhandenen Lerncheckfragen redaktionell auf Kontextfreiheit prüfen.
Fragen entfernen, deren Verständnis oder eindeutige Beantwortung ein nicht
benanntes Dokument, Beispiel, Werkzeug, Verfahren oder eine vorherige Frage
voraussetzt. Allgemeines Fachwissen und im Fragetext eindeutig benannte
Technologien sind zulässig; ein Themenname allein ersetzt fehlenden Kontext nicht.
Die dauerhaften Fragen-Vorgaben entsprechend ergänzen.

Betroffene fachliche Vertikale: Lernchecks. Zusätzlich Inhaltsrichtlinien und
Prüfnachweise. Keine neuen Abhängigkeiten, keine Änderung persönlicher Daten.

## Entscheidungen und Nicht-Ziele

- Nur entfernen, keine Ersatzfragen oder Umformulierungen. Kleinere bestehende
  Pools sind für diese Bereinigung ausdrücklich zugelassen (fachlich freigegeben).
- Unveränderte Fragen behalten IDs, Texte, Optionen und Quellen.
- Keine allgemeine fachliche Neubewertung oder Quellenmigration.
- Neue Pools benötigen weiterhin mindestens 25 gültige Fragen; bestehende
  bereinigte Pools erhalten nachvollziehbare Mindestbestände.
- Kontextfreiheit ist eine redaktionelle Prüfung; Wortmuster allein sind kein
  verlässlicher allgemeiner Validator.

## Abnahme

- Gesamten Fragenbestand prüfen und entfernte IDs mit Grund dokumentieren.
- Entfernung und kleinere Bestände über gezielte RED-/GREEN-Nachweise absichern.
- Fragen-Vorgaben nennen Kontextfreiheit auch für die unabhängige Prüfung.
- Ein fokussiertes Subagentenreview nach dem letzten GREEN und lokale
  Pflichtprüfungen durchführen.
- Browserablauf: Thema mit verkleinertem Pool öffnen, Lerncheck starten,
  fünf Fragen beantworten und Ergebnis anzeigen.
- Für diese reine Löschung ohne Änderungen verbleibender Fragen entfällt die
  externe fachliche Fragenprüfung aufgrund ausdrücklicher Freigabe.
- Manuelle Abnahme und Commit-/Push-Freigabe erfolgt.

## Risiken

Kleinere Pools verringern die Abwechslung. Mindestens fünf Fragen je Pool müssen
für den bestehenden Lerncheck verbleiben. Fehlende Werkzeugnamen sind auch dann
ein Kontextmangel, wenn Antwortoptionen die vermutete Zuordnung nahelegen.

## Nachweise

### Redaktionelle Bestandsprüfung

Prüftag: 2026-12-10. Alle 1.107 Fragen aus 42 Pools anhand ihrer Frage und
Antwortoptionen auf eigenständige Verständlichkeit geprüft. 107 Fragen aus
19 Pools entfernt; 1.000 Fragen bleiben in 42 Pools unverändert erhalten.
Benannte fachliche Begriffe, APIs und Technologien bleiben zulässiges Vorwissen.
Eine bloße Erwähnung einer Quelle ist kein Löschgrund; entscheidend ist fehlender
Bezug oder die Abhängigkeit von einem nicht mitgelieferten konkreten Beispiel.

Die Prüfung betrifft die redaktionelle Kontextfreiheit vorhandener Texte,
keine neue fachliche Aussage. Quelle der Bestandsentscheidung ist
`src/verticals/learning-checks/questions.json` am Basisstand `dc9d8b6`.
Quellen-URLs und fachliche Aussagen verbleibender Fragen wurden unverändert
übernommen; Aktualität und Richtigkeit werden mit dieser Bereinigung nicht neu
bestätigt. Für die reine Löschung wurde die externe Fragenprüfung ausdrücklich
erlassen; verbleibende Fragen wurden nicht umformuliert.

| Pool | Entfernte IDs | Verbleibend | Grund |
| --- | --- | ---: | --- |
| human-ai-responsibility | H04 | 24 | Nicht benannte Core-Funktionen. |
| agents-md | A27 | 24 | Nicht mitgeliefertes AGENTS.md-Beispiel und dessen Dateistruktur. |
| ears-requirements | E04, E22, E23 | 22 | Nicht benannte allgemeine Syntax beziehungsweise eine unbestimmte Quelle. |
| problem-understanding-and-change-boundaries | P07 | 49 | „Weitere“ Aufgabe ohne Bezugsfrage. |
| research-plan-tasks | R25 | 24 | „Beschriebener Ablauf“ ohne mitgelieferten Ablauf. |
| spec-driven-development-openspec | S06, S08, S09, S20, S21, S22, S23, S24 | 33 | Nicht benanntes Standardschema beziehungsweise dessen Apply-/Archivablauf. |
| archunit-for-java-architecture | A19 | 24 | Nicht mitgeliefertes Abhängigkeitsbeispiel. |
| design-and-legacy-specification | DL01, DL05, DL06, DL08, DL09, DL10, DL11, DL12, DL13, DL14, DL15, DL16, DL17, DL18, DL20, DL21, DL22, DL23 | 7 | Nicht mitgelieferte Fallstudie, Autorenhandlungen oder beobachtete Analyseergebnisse. |
| context-selection-and-reset | CX06 | 24 | Nicht benannte Oberfläche für die beschriebene Gesprächsform. |
| codegraphs-for-large-repos | CG04, CG05, CG06, CG08, CG09, CG10, CG11, CG13, CG14, CG15, CG16, CG17 | 13 | Konkrete Werkzeugnamen werden verlangt, ohne das Codegraph-Produkt zu benennen. |
| token-efficiency-tools | TK07 | 23 | Verdichtungswerkzeug für den Git-Diff nicht benannt. |
| automation-value-and-gates | AV15, AV16, AV17, AV18, AV19, AV20 | 19 | SDK und dessen spezifisches Freigabe-/Guardrail-Verhalten nicht benannt. |
| parallel-agent-task-boundaries | PA10, subagent-ownership-11, subagent-ownership-12, subagent-ownership-18, subagent-ownership-20 | 37 | Nicht benanntes Recherchesystem, Ereignisprotokoll oder Bericht. |
| agent-context-handoffs | agent-handoff-04, agent-handoff-05, agent-handoff-20, agent-handoff-21, agent-handoff-25 | 20 | Frameworkabhängige Standardhistorie, Filterpriorität oder Guardrail-Grenze ohne eindeutige SDK-Angabe. |
| agent-tool-and-mcp-permissions | agent-permissions-05, agent-permissions-06, agent-permissions-08, agent-permissions-09, agent-permissions-10 | 20 | Produktspezifische Werkzeugfreigaben und Aliase ohne eindeutige Copilot-Zuordnung. |
| refactorings-and-migrations-with-openrewrite | openrewrite-01, openrewrite-03, openrewrite-04, openrewrite-05, openrewrite-06, openrewrite-08, openrewrite-09, openrewrite-11, openrewrite-12, openrewrite-13, openrewrite-15, openrewrite-16, openrewrite-17, openrewrite-18, openrewrite-19, openrewrite-20, openrewrite-21, openrewrite-22, openrewrite-23, openrewrite-24 | 5 | Nicht benannter Quickstart, Guide oder verlinktes Rezept; teils fehlt auch OpenRewrite als Produktbezug. |
| compare-parallel-and-serial-agent-work | parallel-comparison-02, parallel-comparison-03, parallel-comparison-09, parallel-comparison-16 | 21 | „Beschriebenes“ System oder Bericht ohne eindeutigen Bezug. |
| coding-harness-design | harness-design-03, harness-design-04, harness-design-05, harness-design-06, harness-design-08, harness-design-09, harness-design-12, harness-design-14, harness-design-17, harness-design-18, harness-design-19, harness-design-23, harness-design-25 | 12 | Nicht benannte Architektur, Dokumentation, Schlüsselsorte oder Executor-Implementierung. |
| versioned-library-docs-with-context7 | C713 | 24 | Nicht benannter API-Guide und generische Endpunkte ohne eindeutige Context7-Zuordnung. |

Die 16 Bestände unter 25 sind einzeln im Validator als freigegebene
Mindestbestände eingetragen. Größere konsolidierte Pools behalten die allgemeine
Untergrenze 25; ihre exakten neuen Bestände sichert der Integrationstest ab.
Der bestehende Fingerprint wurde vor der Inhaltsänderung aus dem Originalbestand
abzüglich der ausgewählten IDs berechnet und schützt alle verbleibenden Texte,
Optionen, Erklärungen und Quellen gegen unbeabsichtigte Änderungen.

### TDD

- RED: Gezielt `questionPools.test.ts` und `validateQuestionPool.test.ts`
  über den Silent-Runner: Exitcode 1, 12 bestanden/5 fehlgeschlagen, 2,14 s.
  Fachlich rot: entfernte IDs noch vorhanden, alter Fingerprint und Bestand,
  neue Mindestbestände noch abgelehnt. Zusätzlich wurde ein beim Umbau
  übersehener Fixture-Name in einer bestehenden Assertion korrigiert;
  dieser war kein fachlicher RED-Nachweis.
- GREEN: Silent-Runner für Lernchecks, Fragenpool-Integration und
  Dokumentation: 37 bestanden, 6,65 s, Exitcode 0.

### Einmaliges Subagentenreview

Fokussiertes, rein lesendes Review gegen `dc9d8b6` nach dem ersten GREEN:
ein belegter Inhaltsfund, keine weiteren technischen Verbesserungsvorschläge.
Alle vier beanstandeten Fragen (C713, harness-design-08, openrewrite-18 und
openrewrite-20) entfernt. Keine zweite Reviewrunde. Die kleinste Poolgröße ist
nun genau fünf (OpenRewrite); jeder Lerncheck bleibt startbar.

Reviewkorrektur RED: Entfernungstest meldete genau diese vier IDs,
Exitcode 1, 1 fehlgeschlagen/5 übersprungen, 1,89 s.
Anschließendes GREEN für Lernchecks und Fragenpool-Integration:
36 bestanden, 2,63 s, Exitcode 0.

### Abschlussprüfungen

- Node 24.22.1 pro Prozess verwendet; SWC-Cache aus dem Windows-Profil der
  ausführenden Identität ermittelt. Verschachtelte npm-Aufrufe über temporären
  Prozess-Delegator, keine globalen Laufzeitänderungen.
- `npm run --silent check`: Exitcode 0, 122,24 s; 327 Unit-/Komponententests
  und 43 Inhaltsprüfungen bestanden; außerdem Format, Lint, Typen,
  Runner-Selbsttests, Architektur, Lizenzen und Produktionsbuild grün.
- `npm run --silent test:docs`: 1 bestanden, 1,63 s, Exitcode 0.
- Beide CI-Modelltestdateien mit `LERNLUCHS_AI_TESTS=1` über den Silent-Runner:
  42 bestanden, 13,68 s, Exitcode 0.
- `npm run --silent test:e2e:local -- --workers=4`: 115 bestanden,
  1 übersprungen, 103,37 s, Exitcode 0.
- OSV Scanner 2.7.1 mit aktueller lokaler öffentlicher npm-Datenbank vom
  2026-12-10 (Europe/Berlin), `scan source --offline -L package-lock.json`:
  Exitcode 0, 9,76 s.
- Vertikalgrenze für vollständigen Arbeitsdiff einschließlich neuer Dateien:
  genau eine fachliche Vertikale (`learning-checks`), Exitcode 0.
- Direkte Browserprüfung im getrennten In-App-Browser unter
  `http://127.0.0.1:5273/`: OpenRewrite-Lerncheck mit kleinstem Pool gestartet,
  fünf verschiedene Fragen (openrewrite-25, -07, -14, -10, -02) richtig
  beantwortet; Ergebnis „Lerncheck bestanden“ und lokaler Speichererfolg sichtbar.
  Ergebnisansicht zusätzlich visuell kontrolliert. Prüfserver anschließend beendet.
- Dokumentation inhaltlich auf Verweise, Kontextfreiheitsregel und genehmigte
  Bestandsausnahmen geprüft; `git diff --check` grün.

### Abnahme und Veröffentlichung

Den zusätzlichen Firefox-Nachweis liefert erst ein späterer erfolgreicher
CI-Lauf des freigegebenen Commits.
Externe Fragenprüfung für diese reine Löschung ausdrücklich erlassen.
Positiver manueller Test sowie Commit- und Push-Freigabe nach `origin/main`
erfolgt. Alle 42 veröffentlichten Fragenpools enthalten mindestens fünf Fragen.
Die Spec wird mit der Änderung unter `0112-context-free-questions.md` archiviert.
