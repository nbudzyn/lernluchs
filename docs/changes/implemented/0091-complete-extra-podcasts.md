## Fehlende Zusatzfolgen zu Agentenprotokollen und Context7 beauftragen und integrieren
Die zwei verbleibenden Aktualisierungsfolgen zu `agent-protocol-integration` und
`versioned-library-docs-with-context7` beauftragen. Fachliche Schwerpunkte und
geprüfte Primärquellen aus der [Vorbereitung](../implemented/0088-updated-topic-podcasts.md)
übernehmen und vor Produktion erneut auf Aktualität prüfen. Bei Agentenprotokollen
die vollständige, fachlich ausreichende ACP-Quellenauswahl und ihren Import klären.
Vor jedem Start lokale Zuordnung und vorhandene Studio-Aufträge prüfen; keine
Doppelaufträge, keine bereits gestarteten Folgen erneut absenden.

Bestehende Notebooks bevorzugen, soweit Quellenanzahl und gezielte Auswahl es
erlauben; bei Schwierigkeiten neue mit Datum im Namen anlegen. Für jede Folge die
vorgesehenen Primärquellen ausdrücklich auswählen, nicht standardmäßig alle
Notebook-Quellen. Bestehende Podcasts erhalten. Nur kostenlose Erzeugungswege nach
dem [Podcast-Ablauf](../../content/notebooklm-podcasts.md) verwenden.

Abnahme: beide zusätzlichen deutschen Folgen mit abgegrenztem Fokus abgesendet und
unmittelbare Start- oder Planungsbestätigung lokal nachgewiesen. Danach auf ein
weiteres Fortsetzungssignal zur Fertigstellungsprüfung warten.

## Umsetzung

- Status: abgeschlossen; beide Zusatzfolgen beauftragt, heruntergeladen und zusätzlich integriert. Abschließende Ankerkorrektur geprüft; manuelle Browserabnahme und Commit-Freigabe erfolgt. Kein Push beauftragt.
- Ziel: die zwei fehlenden Zusatzfolgen absenden, lokal herunterladen und mit geprüften öffentlichen Audiolinks zusätzlich in den beiden Themen anbieten.
- Nicht-Ziele: Ersetzen vorhandener Podcasts, neue Funktionen, neue Lernfragen oder Abhängigkeiten; keine weiteren Themen bearbeiten.
- Vertikale: Themen; redaktionelle Vorbereitung, externe Beauftragung und Integration zweier Audioquellen.
- Umfangserweiterung: Nach dem bestätigten Start wurden ausdrücklich Download und Integration beider Folgen beauftragt. Der frühere Stopp nach der Beauftragung und die ursprünglichen Nicht-Ziele für diese Arbeiten sind damit aufgehoben. Keine weitere Backlog-Story wird aktiviert.
- Abschließende redaktionelle Korrektur: Context7-Alltagsanker auf „Mein Agent will Methoden verwenden, die es in meiner Bibliotheksversion gar nicht gibt.“ geändert. Kein neues Verhalten oder Teil-Feature; keine künstliche zusätzliche RED-Prüfung. Bestehende Inhalts-, Such- und Browserprüfungen wurden für den endgültigen Stand erneut ausgeführt. Das bereits erfolgte einmalige Review wurde gemäß Reviewvertrag nicht wiederholt.
- Abnahme der Erweiterung: beide Downloads lokal verifiziert; Titel, tatsächliche Laufzeit, Deutsch und öffentlicher Audiozugriff geprüft. Neue Folgen stehen vor bisherigen Sekundärquellen, bestehende Podcasts bleiben erhalten. Lokaler App-Browsernachweis auf breitem und schmalem Bildschirm, grüner Regressionstest und vollständige Pflichtsuite; manuelle Browserabnahme und Commit-Freigabe erfolgt.
- Entscheidung: vorhandene lokale Zuordnungen und Studio-Aufträge vor Absenden gemeinsam prüfen. Fachliche Fokusvorgaben aus 0088 übernehmen; Stichtag und Sechsmonatszeitraum auf 29.11.2026 beziehungsweise 29.05.–29.11.2026 aktualisieren.
- Endgültige Auswahl: Context7 mit zwei Quellen; Agentenprotokolle mit fünf Quellen. Die ACP-v1-Übersicht über die Originaldatei im offiziellen Repository verwenden und den offiziellen v2-Migrationsleitfaden ergänzen, um v1, v2 Preview und unstable ausreichend abzugrenzen. Bestehende Notebooks und Podcasts erhalten.
- Nutzerpräzisierung: nach Beauftragung über sämtliche noch nicht fertigen Zusatzfolgen und die aktuell erkennbaren erwarteten Zeiten informieren; anschließend ohne Warten auf Fertigstellung stoppen.
- Datenschutz: private Zuordnungen, Browserprofile, Fehler, Nutzungs- und Zeitplanangaben bleiben lokal außerhalb von Git.
- Risiken: geänderte Quellen und Oberfläche, unvollständiger ACP-Import, unklarer Start. Wesentliche Importlücken vor Erzeugung klären; unklaren Start nicht erneut absenden.

## Nachweise

- Worktree: eigener zugewiesener temporärer Worktree, sauberer Ausgangsstand, keine aktive Spec oder Schreibsperre; main, origin/main und HEAD nach Fetch identisch. Story-Branch und Schreibzuordnung angelegt.
- RED → GREEN und Code-Subagentenreview: für die ursprüngliche reine Beauftragung nicht anwendbar. Die ergänzte Produktintegration erhält einen erweiterten bestehenden Datenregressionstest mit RED → GREEN und danach genau ein fokussiertes Subagentenreview.
- Quellenprüfung: unten aufgeführte Originalquellen am 29.11.2026 geprüft; relevante Inhalte in den importierten Quellen kontrolliert. Private Import-, Auswahl- und Erzeugungsnachweise bleiben außerhalb von Git.
- Context7: zusätzliche deutsche Folge mit abgegrenztem Fokus abgesendet; unmittelbarer Erzeugungsstart lokal nachgewiesen.
- Agentenprotokolle: zusätzliche deutsche Folge mit abgegrenztem Fokus und genau fünf ausgewählten Primärquellen abgesendet; unmittelbarer Erzeugungsstart lokal nachgewiesen. Gespeicherter Linkzugriff ohne Kopiererlaubnis nach Neuladen geprüft.
- Zwischenstand vor der Umfangserweiterung: Dokumentationstest 1 bestanden, 23,87 s, Exitcode 0. Zu diesem Zeitpunkt waren noch keine App-Dateien verändert; App-Pflichtsuite und App-Browserabnahme waren daher noch nicht anwendbar.
- Die zunächst angeforderte einmalige Statusübersicht nach Beauftragung erstellt und den eigenen NotebookLM-Browser geschlossen; damals keine Fertigstellung abgewartet und noch keine Downloads oder App-Integration vorgenommen. Die spätere Übernahme erfolgte auf den ausdrücklichen Folgeauftrag.
- Downloads: beide fertigen M4A-Dateien lokal außerhalb von Git heruntergeladen; Dateiköpfe und SHA-256-Prüfsummen verifiziert. Beide öffentlichen Audioseiten in einem getrennten unangemeldeten Chrome-Kontext mit korrektem Titel und tatsächlicher Laufzeit geprüft. Deutsch war bei der Erzeugung ausdrücklich eingestellt; Titel und öffentliche Audioanzeige entsprechen den zugeordneten Folgen.
- RED: vorhandenen Datenregressionstest für neue erste Sekundärpodcasts und Erhalt früherer Audios erweitert; 1 fachlich erwarteter Fehlschlag, 26 übersprungen, 23,82 s, Exitcode 1. Für beide Themen fehlt die neue erste Folge; der bisherige erste Podcast muss nach der Ergänzung weiterhin vorhanden sein.
- GREEN: beide Audioquellen vor den bisherigen Sekundärquellen ergänzt; unveränderter gezielter Regressionstest 1 bestanden, 26 übersprungen, 1,80 s, Exitcode 0. Keine Produktlogik geändert.
- Einmaliges Subagentenreview nach dem letzten GREEN: Gesamtdiff gegen f911c1a einschließlich neuer aktiver Spec und der Vertikale Themen fokussiert geprüft; keine belegbaren Funde oder abgelehnten Vorschläge. Reviewer ausschließlich lesend, ohne Tests oder Netzaufrufe. Keine zweite Reviewrunde.
- Abschließende Code-Pflichtsuite für den endgültigen Ankertext: `npm run --silent check` grün, Exitcode 0; 234 Unit-/Komponententests (58,87 s), 38 Inhaltsprüfungen (2,21 s), 11 Runner-Selbsttests, 4 Vertikalgrenztests sowie Formatierung, Lint, Typen, Architektur, Lizenzen und Produktionsbuild bestanden. Audit: 0 Schwachstellen, Exitcode 0; Abhängigkeitsstand unverändert. Echte Modellprüfungen: beide vorgeschriebenen Dateien mit `LERNLUCHS_AI_TESTS=1`, 42 Tests bestanden, 16,47 s, Exitcode 0. Node 24.22.1 prozessbezogen verwendet; eine fachliche Vertikale betroffen.
- Lokaler App-Browsernachweis: eigener Chrome, beide Themen bei 1440×1000 und 390×844 geöffnet; neue erste Sekundärquelle, korrekter öffentlicher Audiolink, `[DE]`, tatsächliche Laufzeit und Erhalt der bisherigen Audios bestätigt. Alle vier Ansichten visuell anhand lokaler Screenshots geprüft; kein horizontaler Überlauf oder Darstellungsfehler. Persönliche Browsernachweise bleiben außerhalb von Git.
- Abschließender Anker-Browsernachweis: exakter Nutzerwortlaut in der Alltagsansicht bei 1440×1000 und 390×844 sichtbar, ohne horizontalen Überlauf; Öffnen des Context7-Themas und Anzeige der Zusatzfolge bestätigt. Beide Ansichten visuell geprüft.
- Vollständige E2E-Pflichtsuite für den endgültigen Ankertext mit zwei Workern: 88 Tests bestanden, 126,28 s, Exitcode 0; eigener Testport getrennt vom Abnahmeserver. Whitespace-Prüfung grün.
- Positive manuelle Browserabnahme und ausdrückliche Commit-Freigabe erfolgt; keine offenen Umsetzungsschritte. Archivierung und Änderung gehören in denselben Commit. Für den produktrelevanten Gesamtstand ist keine zusätzliche Dokumentenabnahme erforderlich. Kein Push beauftragt.

## Übernommene Audioquellen

Beide Folgen sind zusätzliche deutsche Sekundärquellen (`audio-summary`, `audio`),
Prüftag 29.11.2026; die vorherigen Audioquellen bleiben erhalten.

- [Warum KI Agenten jetzt zustandslos werden](https://notebook.google.com/notebook/e9f155a3-f255-4421-8bf3-d5e76ce25f6c/artifact/2b130ae9-f16f-49ed-9ec0-5a945604250c): 20:12 Minuten, Thema `agent-protocol-integration`.
- [Die Context7 Versionsfalle bei Spring Boot](https://notebook.google.com/notebook/0d96e3fa-020b-410b-8a4f-625e6351cfc5/artifact/e9e9fa64-45a8-4be7-852d-dddf96096736): 14:01 Minuten, Thema `versioned-library-docs-with-context7`.

## Quellenprüfung und Fokus

Prüftag: 29.11.2026. Quellenstatus und Aussagen sind von einer Prüfung eigener
API-Aufrufe oder tatsächlicher SDK-Ausführung zu unterscheiden; solche Versuche
gehören nicht zu dieser Beauftragung. Die Fokusvorgaben sind Erzeugungsanweisungen,
keine zusätzlichen Notebook-Quellen. Format: detaillierte Analyse, Deutsch,
Standardlänge, Wunschdauer ungefähr 35 Minuten.

### Agentenprotokolle

- [MCP-Revision 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/): zustandsloser Kern, entfallener Initialize-Handshake, Multi-Round-Trip-Requests und optionale Discovery. Nicht auf ältere Revisionen übertragen.
- [Java SDK 2.2.0](https://github.com/modelcontextprotocol/java-sdk/releases/tag/v2.2.0): moderne und ältere APIs unterscheiden; moderne API kann bis 3.0 auch in Minor-Releases wechseln. Das Release ist kein Nachweis vollständiger Unterstützung sämtlicher Protokolloptionen; insbesondere Grenzen des modernen Clients berücksichtigen.
- [ACP-v1-Originalübersicht](https://github.com/agentclientprotocol/agent-client-protocol/blob/main/docs/protocol/v1/overview.mdx): Client-Agent-Vertrag mit Initialisierung, Sessions, Prompt-Turns und Berechtigungsanfragen. Inhalt gegen die [veröffentlichte v1-Übersicht](https://agentclientprotocol.com/protocol/v1/overview) geprüft.
- [ACP-Changelog](https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md): Release 1.22.0 vom 23.11.2026 sowie stabile, unstable und unstable-v2-Einträge getrennt einordnen; Bibliotheksrelease und Protokollversion nicht gleichsetzen.
- [ACP-v2-Migrationsleitfaden](https://github.com/agentclientprotocol/agent-client-protocol/blob/main/docs/protocol/v2/migration.mdx): gegenüber der [veröffentlichten Fassung](https://agentclientprotocol.com/protocol/v2/migration) geprüft. v2 ist insgesamt Preview; eine stabile Baseline innerhalb dieser Preview macht v2 nicht zu einer eingefrorenen Version. Zusätzliche experimentelle Features benötigen eigene Aushandlung. v1 parallel unterstützen und konkrete Prompt-Lebenszyklusänderungen erklären.

Fokus: ein begrenztes Java-/Web-Migrationsbeispiel, passende Protokollrevision und
SDK-Unterstützung ausdrücklich entscheiden; MCP und ACP nicht gleichsetzen.
A2A und breite Grundlagenwiederholung bleiben außerhalb dieser Aktualisierungsfolge.
Verfügbarkeit nicht aus Roadmaps ableiten und Herstellerpositionen als solche einordnen.

### Context7

- [API-Guide](https://github.com/upstash/context7/blob/master/docs/api-guide.mdx), zusätzlich über die [Original-Rohdatei](https://raw.githubusercontent.com/upstash/context7/master/docs/api-guide.mdx) geprüft: angefragte und gelieferte Version unterscheiden. Numerische, nicht indexierte Tags können passende, neuere oder aktuelle Dokumentation liefern; JSON-Versionsobjekt beziehungsweise Texthinweis prüfen. Bei ausschließlich im Fragetext genannter Altversion gilt verified nur bei passendem Index; andernfalls kann aktuelle Dokumentation ohne Versionsobjekt folgen. Nicht indexierte Branches/Kanäle können 404 liefern.
- [Spring-Boot-3.5-Originalreferenz](https://docs.spring.io/spring-boot/3.5/reference/index.html): Gegenprüfung an einer bewusst auf 3.5 gebundenen Frage; nicht als neueste Spring-Boot-Version darstellen.

Fokus: konkreter Java-Web-Arbeitsablauf mit Versionskontrolle, Grenzen und
Gegenprüfung; erfolgreiche Anfrage allein beweist keine Versionspassung.
Keine eigene Context7-Abfrage oder Benchmark behaupten.
