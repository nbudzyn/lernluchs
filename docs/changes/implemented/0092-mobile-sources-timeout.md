## Den sporadischen mobilen Quellen-E2E-Timeout ursächlich klären

Nach der letzten Ankerkorrektur bestanden 87 von 88 E2E-Tests; der bestehende
mobile Fall `e2e/verticals/topics/topic-sources.spec.ts` wartete beim ersten Thema
„Aufgaben mit Modell-Routing an passende Modelle verteilen“ bis zum 30-Sekunden-
Timeout auf dessen Schaltfläche. Die restlichen Fallfehler entstanden nach dem
Testabbruch. Ein vollständiger Lauf mit zwei Workern bestand anschließend alle
88 Tests. Damit ist weder Überlastung noch eine andere Ursache bewiesen.

Freigabe-Rückfragen für Standardprozesse (E2E-Tests, Test) wollen wir vermeiden.

**Akzeptanz:**
- Zuerst vorhandene lokale Artefakte und den Testaufbau prüfen; fehlende Belege als solche benennen. Instrumentierung erfasst bei Wiederholung Seitenzustand, Navigation und relevante Auslastung ausreichend zur Unterscheidung möglicher Ursachen.
- Standardparallelität und zwei Worker unter vergleichbaren Bedingungen gezielt vergleichen; Dauer und Streuung lokal erfassen, keine unbeschränkten Wiederholungen.
- Eine begründete Korrektur oder Ausführungsentscheidung mit mehreren erfolgreichen unabhängigen Durchläufen des betroffenen Falls und anschließend grüner Pflichtsuite nachweisen.
- Kein pauschales Erhöhen des Timeouts, Ausblenden des Falls oder grünes Melden aufgrund einzelner Erfolgszeilen. Echte Fehler bleiben trotz Retry sichtbar.
- Den [Silent-Runner](../../quality/verification-strategy.md#lokale-testaufrufe-und-ausgabe) und den nur bei einem Timeout zu lesenden [Diagnoseablauf](../../quality/timeout-diagnostics.md) erhalten; Rohdiagnosen außerhalb von Git.
## Ziel, Umfang und Entscheidungen

- Betroffene fachliche Vertikale: Themen; zusätzlich gemeinsame E2E-Diagnose und Prüfskripte. Keine neuen Abhängigkeiten oder Inhaltsänderungen.
- Arbeitsort: zugeordneter temporärer Codex-Worktree `08a5/lernluchs`, Branch `codex/diagnose-mobile-sources-timeout`. Sauberer Start ohne aktive Spec oder Sperre; `main` und `origin/main` beim Start identisch.
- Vorhandene lokale Berichte zuerst auswerten. Fehlende damalige Browser-/Auslastungsdaten ausdrücklich als Beweisgrenze festhalten.
- Begrenzter Vergleich: drei unabhängige Läufe des betroffenen mobilen Falls je Variante mit Standardparallelität und zwei Workern unter derselben begleitenden Themen-Testlast. Startvariante innerhalb der Paare abwechseln. Gleiche Installation, Origin und Testauswahl; keine gleichzeitigen Läufe im Worktree. Dauer und Streuung bleiben als Rohdaten lokal außerhalb von Git.
- Wiederholbare Diagnose erfasst Seitenzustand, Navigation, Browserfehler und Ressourcenlage lokal. Timeouts und echte Fehler bleiben sichtbar; keine pauschale Timeout-Erhöhung oder automatisches Verbergen durch Wiederholungen.
- Eine Ausführungsentscheidung wird nur aus den erhobenen Ergebnissen abgeleitet. Nicht belegte Ursachen bleiben ausdrücklich offen.

## Risiken und Abnahme

- Ein nicht reproduzierter Fehler beweist keine Ursache. Bei unauffälligem Vergleich bestehende Parallelität beibehalten und die Instrumentierung für die nächste Wiederholung bereitstellen.
- Diagnoseartefakte bleiben außerhalb des Repositorys und werden nicht veröffentlicht.
- Abnahme: Quellenanzeige des ersten betroffenen Themas im mobilen Browser nachvollziehen und die dokumentierte Ausführungsentscheidung prüfen. Nutzerabnahme und Commit-Freigabe stehen noch aus.

## Umsetzung und Nachweise

### Bestandsbefund und Beweisgrenzen

Der lokale Originalbericht bestätigt den Timeout im ersten mobilen Quellenfall beim Warten auf den Themenknopf. Die übrigen vier Katalogeinträge scheiterten erst nach dem Testabbruch. Der referenzierte Seiten-Snapshot ist inzwischen nicht mehr vorhanden; Trace, damaliger Seitenzustand, Navigation und Auslastungsdaten fehlen. Damit ist keine rückwirkende Ursachenzuordnung möglich. Weitere vorhandene Berichte enthalten erfolgreiche vollständige Läufe sowohl mit acht als auch mit zwei Workern; sie sind kein kontrollierter Parallelitätsvergleich.

### RED → GREEN

| Teil-Feature | RED | GREEN |
| --- | --- | --- |
| Lokale Browserartefakte je Lauf | Erweiterter bestehender Konfigurationstest scheitert wegen fehlendem externen Ausgabeziel: 6 grün, 1 rot, Exitcode 1. | Silent-Runner gibt ein eigenes Artefaktziel unter seinem Temp-Verzeichnis vor; direkter Konfigurationsaufruf nutzt ebenfalls Temp. Konfigurationstests: 7 grün, 3,57 s, Exitcode 0. |
| Ursachendiagnose des Quellenfalls | Synthetischer Browserfall scheitert wegen fehlender Navigations-, Request- und Fehlerereignisse, Exitcode 1. | Derselbe mobile Browserfall grün: 1 Test, 3,42 s, Exitcode 0. Seitenzustand und Navigation, fehlgeschlagene Requests, Skript-/Konsolenfehler sowie Host-CPU, freier Speicher und Worker-Ressourcen werden lokal aufgezeichnet. Der absichtlich fehlschlagende Klick bleibt als Fehler nachweisbar. |

Der Quellenfall erhält Checkpoints vor und nach jeder Themenauswahl, einen Playwright-Trace und bei Fehlern einen Screenshot. Die ressourcenbezogenen Zeitreihen werden bereits während des Falls gespeichert; eine blockierte Browserauswertung verhindert die Node-seitige Aufzeichnung nicht. Host-CPU-Zähler sind kumulativ und anhand ihrer Differenzen auszuwerten; Worker-CPU ist keine Browser-CPU-Messung. Ereignis- und Ressourcenlisten sind begrenzt. Es gibt keine Timeout-Erhöhung und keine neuen Retries.

Ein im Sandbox-Lauf hängender Testserver-Abschluss wurde nach nachgewiesenem Testende und eindeutiger Prozesszuordnung beendet; der ursprüngliche Runner lieferte den roten Bericht. Nachfolgende Browserläufe laufen mit den für den regulären Serverabschluss nötigen Prozessrechten. Das erklärt keinen früheren Seiten-Timeout.

### Parallelitätsvergleich und Ausführungsentscheidung

Nach einem grünen Aufwärmlauf mit 21 mobilen Themen-E2E wurden dieselben 21 Tests sechsmal in getrennten Prozessen und Browserkontexten ausgeführt: Standard/2, 2/Standard, Standard/2. Gleich blieben Node 24, Installation, Origin, Testauswahl und instrumentierter Quellenfall. Keine gleichzeitigen Testläufe. Alle sechs Silent-Runner meldeten Exitcode 0, jeweils 21 bestanden, keine Fehler oder flakigen Ergebnisse. Vollständige Einzelwerte, Ressourcenstichproben und Berichte bleiben lokal im externen Vergleichsverzeichnis.

| Variante | Gesamtdauer: Median (Spanne) | Quellenfall: Median (Spanne) | Erfolgreiche unabhängige Läufe |
| --- | --- | --- | --- |
| Standard, hier 8 Worker | 16,87 s (15,42–17,39 s) | 6,85 s (6,39–6,92 s) | 3 von 3 |
| 2 Worker | 22,19 s (20,99–22,88 s) | 4,07 s (3,81–4,36 s) | 3 von 3 |

In diesen Läufen gab es im Quellenfall weder Browserfehler noch fehlgeschlagene Requests oder verworfene Diagnoseereignisse. Die Host-CPU erreichte unter Standardparallelität höhere Spitzen; der beobachtete Geschwindigkeitsunterschied ist mit Ressourcenkonkurrenz vereinbar, erklärt aber den damaligen 30-Sekunden-Timeout nicht. Die mobile Themenauswahl bildet zudem nicht sämtliche Wechselwirkungen der vollständigen Suite ab. Hintergrundlast ist nicht kontrolliert; drei Läufe sind keine statistische Ursachengarantie.

**Entscheidung:** Standardparallelität beibehalten. Sie war in diesem begrenzten Vergleich insgesamt schneller; beide Varianten bestanden mehrfach, der Timeout wurde nicht reproduziert. Weder eine Timeout-Erhöhung noch neue Retries oder ein pauschales Worker-Limit sind damit begründet. Bei erneutem Fehler die nun vorhandenen Seiten-, Navigations-, Request-, Trace- und Ressourcendaten zusammen auswerten. Die historische Ursache bleibt mangels damaliger Evidenz offen.

### Einmaliges Subagentenreview

Genau ein fokussiertes Read-only-Review gegen den sauberen Basisstand einschließlich neuer Diagnose- und Spec-Dateien gemäß Reviewvertrag durchgeführt. Ein konkreter Befund: Direkt konfigurierte relative oder repositoryinterne Artefaktziele waren noch möglich. Vorschlag übernommen; solche Ziele sowie das Repository enthaltende Vorfahren werden vor dem Browserstart abgewiesen. Der bestehende Konfigurationstest wurde entsprechend erweitert (RED: 6 grün, 1 rot; GREEN: 7 grün, 1,85 s, Exitcode 0). Die Konfigurationstests laufen passend zum Prüfgegenstand unter Node. Keine abgelehnten Vorschläge und keine zweite Reviewrunde.

### Abschließende Prüfungen

Nach dem Review zwei Lint-Befunde in der Diagnoseaufzeichnung korrigiert und formatiert (Storage-Einträge explizit lesen, Callback ohne ungebundene Methode übergeben). Danach:

| Prüfung | Ergebnis |
| --- | --- |
| Audit | 0 Schwachstellen, 0,78 s, Exitcode 0; keine Abhängigkeitsänderung. |
| `npm run check` | Grün, 71,64 s, Exitcode 0: Format, Type-Aware-Lint, Typprüfung, Runner-Selbsttests, 241 Unit-/Komponententests (56,24 s), 38 gezielte Inhaltsprüfungen (2,10 s), Architektur, Lizenzen und Produktionsbuild. Dokumentationstests sind im Unit-Lauf enthalten. |
| Echte Modelltests laut CI-Auswahl | 42 bestanden, 13,63 s, Exitcode 0. |
| Vollständige E2E-Suite | 94 bestanden, 72,21 s, Exitcode 0; keine flakigen Ergebnisse. |
| Dokumentation nach Auslagerung der Timeout-Anleitung und INDEX-Anpassung | 1 bestanden, 27,49 s, Exitcode 0; Verweise und Whitespace geprüft. |
| Browsernachweis | Mobil-Chromium-Trace des endgültigen grünen E2E-Laufs (412 × 839) visuell geprüft: Routing-Thema geöffnet, Titel/Inhalt lesbar. Der gespeicherte Checkpoint bestätigt vollständigen Seitenzustand, Titelansicht und erwartete Primärquelle. Direkter interaktiver Browserzugriff war technisch nicht verfügbar; daher den bereits vorhandenen Browsertrace ausgewertet. |

Auf Nutzerwunsch verbindlich in der separaten [Timeout-Anleitung](../../quality/timeout-diagnostics.md) festgehalten: Erkennt Codex den Timeout künftig, informiert es den Entwickler im aktuellen Chat und bietet Behebung, konkrete Bug-Story oder keine Aktion an. Der Entwickler entscheidet, Rohdiagnosen bleiben lokal und ein roter Test bleibt sichtbar. INDEX und Verifikationsstrategie verweisen darauf ausschließlich für den Fall eines aufgetretenen Test-Timeouts; normale Testläufe erfordern keine Lektüre der Diagnose-Details.

Auswirkung auf den Build: keine Änderung am App-Code, an Produktionsabhängigkeiten oder am Buildpfad. Zusätzlicher Aufwand entsteht in E2E durch Diagnoseaufzeichnung und zwei neue Browserprüfungen; keine separate Vorher-/Nachher-Buildmessung durchgeführt.

Positive manuelle Nutzerabnahme sowie ausdrückliche Commit- und Push-Freigabe erfolgt. Spec zum Abschluss archiviert. Die historische Timeoutursache bleibt offen; Diagnoseaufzeichnung und begrenzte Ausführungsentscheidung sind das nachgewiesene Ergebnis.
