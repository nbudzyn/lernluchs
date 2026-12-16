## Sechs offene Aktualisierungspodcasts für Dezember 2026 abschließen

Zwölf der achtzehn Dezemberfolgen sind eingebunden. Für die sechs übrigen Themen
die vorhandenen Arbeitsnotebooks und den lokalen Auftragsstand abgleichen.

- Zuerst die vier beauftragten Folgen prüfen und fertige Folgen übernehmen.
  Das betrifft `coding-agent-interface-selection`, `agent-skills-and-commands`,
  `codegraphs-for-large-repos` und `deterministic-agent-verification-gates`.
- Für `agent-evals-and-traces` und `coding-harness-design` die vorbereiteten
  Notebooks nutzen und die deutsche Dezemberfolge kostenlos sofort oder für später
  beauftragen, sofern noch kein Auftrag vorliegt. Kein Abo, Upgrade oder
  kostenpflichtiger Dienst. Nicht auf eine Kontingentrücksetzung warten.

Fehlerhafte Importe bei der Erzeugung auslassen. Nur erfolgreich importierte,
geprüfte Primärquellen verwenden. Der Auftragsschlüssel bleibt aus Themen-ID,
Dezember 2026 und sämtlichen ursprünglichen, sortierten Primärquellen-URLs
gebildet. Keine Doppelaufträge und keine Änderungen an den bisherigen Quellen.

Nach dem [Podcast-Ablauf](../../content/notebooklm-podcasts.md) jede fertige Folge
unter `public/podcasts/<topicId>-update-2026-12.m4a` einbinden. Als erste
Sekundärquelle mit dem Titel `Aktualisierung Dezember 2026: <generierter Folgentitel>`,
eigener Laufzeit, `publishedAt`, `checkedAt` und `previousCompletionUrl` aufnehmen.
Den getesteten Bestand von 98 je übernommener Folge um eins erhöhen. Ziel sind 104.
Reihenfolge, Datum und Wiedergabe im Browser prüfen. Erst nach Dateiabgleich und
erfolgreicher Wiedergabe das zugehörige Arbeitsnotebook löschen. Jede noch offene
Folge einzeln mit Grund melden.

### Ziel und Abnahme

Nur Themen. Die sechs Folgen einzeln anhand der Originalquellen und Aufträge
zuordnen. Keine neuen Themen, Änderungen am Player oder Abhängigkeiten.
Bei unklarer Zuordnung keine erneute Erzeugung oder Löschung.
Pro verfügbarer Folge zuerst den Bestandstest erweitern, danach Datei und
Metadaten übernehmen. Im Browser das Thema öffnen, erste Sekundärquelle,
Datum, Deutsch, Laufzeit und fortschreitende Wiedergabe prüfen.

### Nachweise

| Thema | Laufzeit | Stand am 16. Dezember 2026 |
| --- | --- | --- |
| Coding-Agenten nach Arbeitsumgebung auswählen | 21:45 | Eingebunden. 10 verwendete Primärquellen zu OpenCode, Pi, Kiro und weiteren Arbeitsumgebungen. |
| Agent Skills für wiederkehrende Entwicklungsabläufe | 21:55 | Eingebunden. 10 verwendete Primärquellen zu Skills, Evals und veröffentlichten Sammlungen. |
| Große Repositories mit einem Codegraphen erschließen | 22:29 | Eingebunden. 5 verwendete Primärquellen zu Codegraphen, Repository-Analyse und Entwicklungswerkzeugen. |
| Deterministische Prüf-Gates im Agenten-Harness gestalten | 16:39 | Eingebunden. 6 verwendete Primärquellen zu SpotBugs, PMD, Statusprüfungen und Agent-Evals. |
| Agenten mit Evals und Traces systematisch prüfen | 20:17 | Eingebunden. 7 verwendete Primärquellen zu reproduzierbaren Evals, Traces und Testqualität. |
| Agenten-Harness mit technischen Grenzen gestalten | 15:11 | Eingebunden. 13 verwendete Primärquellen zu Loop Engineering, Workflow-Grenzen, Zuständen und Sandbox-Architektur. |

Der Importabgleich verwendet die Original-URLs der erfolgreich importierten
Quellen. Der Auftragsschlüssel basiert weiter auf der vollständigen ursprünglichen
URL-Liste. Die Audioartefakte der übernommenen Folgen waren anonym erreichbar.
Das Erzeugungsdatum der ersten vier Folgen, der 15. Dezember, ergibt sich aus der Auftragsbestätigung und der
relativen Zeitangabe im Studio. Der Quellenkatalog verweist für die Wiedergabe auf
die lokale M4A-Datei. Der bisherige Schlüssel für Gehört-Markierungen bleibt erhalten.

- RED: Zwei gezielte Bestandstests fehlgeschlagen. Es fehlten die vier
  Aktualisierungen, der Bestand lag noch bei 98 statt 102.
- GREEN: Dieselben beiden Tests waren nach der Einbindung erfolgreich.
- Aktueller OSV-Offline-Scan: zwei Befunde in bestehenden Entwicklungsabhängigkeiten
  von Vite und semver. Die vollständige Freigabe bleibt offen.

Die Story bezieht sich auf die verbliebenen sechs ihrer Auftragsgruppe. Im
gesamten ausgelieferten Dezemberbestand waren vor dieser Übernahme 18 Folgen
enthalten. Mit allen sechs Einbindungen sind es 24.

Das fokussierte Subagentenreview prüfte die Änderungen in Themenkatalog, Tests
und aktiver Spec. Rückmeldungen zu relativem Link, Bezugsgruppe der Dezembersummen
und Testname sind umgesetzt. Die Browserprüfung in Chrome bestätigte alle vier
Folgen als erste Sekundärquelle mit „Dez. 26“, der eingetragenen Laufzeit,
deutscher Kennzeichnung und fortschreitender Wiedergabe der lokalen M4A-Datei.

Die lokalen Prüfungen nach Übernahme der ersten vier Folgen (102 insgesamt) waren
erfolgreich. `npm run check` umfasste 370 Unit-/Komponententests und 45
Inhaltsprüfungen. Desktop- und Mobil-E2E in Chromium meldeten 119 bestandene
und 1 übersprungenen Fall. Der Dokumentationstest und 42 Modelltests bestanden.
Die Pflichtsuite blieb wegen der bestehenden OSV-Befunde insgesamt offen.

Die beiden letzten Audiotitel und Laufzeiten wurden im Studio und am anonym
abrufbaren Artefakt abgeglichen. Der Erzeugungstag 16. Dezember wurde anhand der
Auftragsbestätigung und der relativen Studio-Zeitangaben bestimmt. Die
erfolgreichen Importe reichen für die beiden gewählten Schwerpunkte aus. Die
nicht importierten Quellen OpenLIT und LangGraph Persistence blieben im
ursprünglichen Auftragsschlüssel erhalten, waren aber nicht Teil der Erzeugung.

- RED für die beiden letzten Folgen. Beide Bestandstests scheiterten bei
  102 statt 104 Folgen und bemängelten die fehlenden ersten Sekundärquellen.
- GREEN nach Einbindung. Beide Bestandstests bestanden mit 104 Folgen und
  bestätigten den Erhalt der bisherigen Sekundärquellen.

Die Browserprüfung in Chrome bestätigte für beide Folgen die erste Position
bei den Sekundärquellen, „Dez. 26“, deutsche Kennzeichnung, korrekte Laufzeit
und fortschreitende Wiedergabe der lokalen Dateien.

Das fokussierte Subagentenreview nach dem letzten GREEN prüfte die beiden
letzten Katalogeinträge, Dateien, zugehörigen Tests und die Spec. Der Test
prüft jetzt auch die exakten Veröffentlichungsdaten der sechs neuen Fälle.
Die Nachweise für beide Übernahmen sind getrennt dokumentiert.

Die abschließenden Prüfungen mit 104 Folgen waren erfolgreich. `npm run check`
umfasste 370 Unit-/Komponententests und 45 Inhaltsprüfungen einschließlich des
Produktionsbuilds. Lokale Chromium-E2E meldeten 119 bestandene und einen
übersprungenen Fall. Der Dokumentationstest und 42 Modelltests bestanden.
Der erneute OSV-Offline-Scan bestätigte zu diesem Zeitpunkt die bestehenden Befunde.

Die Voraussetzungen für die Freigabe wurden durch die
[Sicherheitsupdates für Vite und semver](0119-fix-vite-semver-osv-findings.md)
erfüllt. Der aktualisierte Integrationsstand hat die vollständige lokale
Pflichtsuite bestanden. Chromium bestätigte alle sechs Dezemberfolgen als
erste Sekundärquelle mit korrekter Laufzeit, Datumsanzeige und Wiedergabe.
Die manuelle Abnahme des aktualisierten Stands liegt vor.
