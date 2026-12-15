## Restliche Aktualisierungspodcasts des Dezembers beauftragen und übernehmen

Neun von achtzehn Themen haben ihre Dezemberfolge schon; `focused-git-commits` ist
beauftragt und erzeugt noch, acht Themen stecken im Quellenimport fest und haben nie
einen Auftrag erhalten. Je ausstehendem Thema die fertige Folge prüfen oder beauftragen,
sobald die Oberfläche einen der beiden kostenlosen Wege anbietet, dann nach
[Podcast-Ablauf](../../content/notebooklm-podcasts.md) übernehmen: M4A unter
`public/podcasts/<topicId>-update-2026-12.m4a`, Titel
`Aktualisierung Dezember 2026: <generierter Folgentitel>`, eigene
`publishedAt`/`checkedAt`, `previousCompletionUrl` als Markierungsschlüssel, jeweils
erster Eintrag vor den bisherigen Sekundärquellen. Bestandszahl der NotebookLM-Folgen
von 95 je eingebundener Folge erhöhen, Ziel ist 104. Der
Auftrags-Key aus Themen-ID, Monat und sortierten Primärquellen schließt Doppelaufträge
aus. Fehlt der lokale Auftragsstand, ergibt `plan` dieselben Keys erneut. Arbeitsnotebooks
erst nach gesicherter Einbindung und geprüfter Wiedergabe löschen. Kein Abo, kein
Upgrade, keine bezahlte API, kein Warten auf eine Kontingentrücksetzung; weiterhin
ausstehende Themen einzeln mit Grund melden.

### Ziel, Umfang und Abnahme

Nur die Vertikale Themen ändert sich. Die neun offenen Folgen aus
[0117](../implemented/0117-pending-update-podcasts.md#ausstehende-themen-einzeln)
ergänzen die bisherigen Quellen. Spieler, Themeninhalte und Fragen bleiben unverändert.
Grundlage ist die [Quellenprüfung vom 10.12.2026](../implemented/0113-content-updates.md#inhalts--und-podcastplan).
Die Folgen erläutern die Dezemberergänzungen aus den jeweiligen textuellen Primärquellen.
Sie bleiben Sekundärquellen, einzelne gesprochene Aussagen sind nicht vollständig geprüft.

Nach Nutzerentscheidung vom 15.12.2026 fehlerhafte Importquellen bei der Erzeugung auslassen. Die ursprüngliche URL-Menge bleibt Grundlage des Auftragsschlüssels. Bei unklarem Start nicht erneut absenden.
Zuordnung und Betriebsdaten bleiben lokal. Vor der Übernahme Titel, Deutsch,
Laufzeit, öffentliches Audio und Erzeugungstag prüfen. Im lokalen Browser je Folge
Reihenfolge, Dez. 26, Medienpfad, Dauer und laufende Wiedergabe prüfen.
Die zusätzlichen Dateien vergrößern die Auslieferung. Die lokale Prüfung kann
die Bereitstellung auf Pages nicht garantieren.

### Nachweise

Aktivierung nach Standvergleich mit main und origin/main (ecab505), Story wortgetreu
übertragen und danach aus dem Backlog entfernt. Bestand vor Umsetzung 95 Folgen.

- Alle neun Schlüssel gegen die aktuellen Primärquellen abgeglichen. Die Git-Folge
  „Atomare Git Commits für Trunk Based Development“ verwendet die vier Originalquellen
  zu Teil-Staging, Commit, IntelliJ IDEA und Trunk-Based Development. Am 15.12.2026
  öffentlich geprüft, Deutsch, 26:55, Studio-Alter 17 Stunden am Abend des 15.12.
  ergibt den 15.12. als Erzeugungstag in Berlin.
- RED im bestehenden Katalogtest vor Einbindung, 31 bestanden, zwei fehlgeschlagen,
  2,29 s, Exitcode 1. Bestand 95 statt 96, alte Folge an erster Stelle,
  abweichender Markierungsschlüssel und Folge der bisherigen Einträge.
- GREEN nach Einbindung als erster Sekundäreintrag, 33 bestanden, 1,65 s,
  Exitcode 0. M4A mit 19 695 409 Bytes, SHA-256 von Download und Kopie identisch
  (ECCA0ED5…43B91). Alle bisherigen Quellen bleiben erhalten.
- Lokale App in Chrome, Exitcode 0. Erster Sekundäreintrag, deutsche Folge,
  Dez. 26, korrekter lokaler Medienpfad und laufende Wiedergabe mit 1615,53 s.
- OSV 2.7.1 offline mit aktueller npm-Datenbank, 246 Pakete ohne Befund, Exitcode 0.

### Offene Folgen

Die vier noch ausstehenden beauftragten Folgen benötigen vor der Übernahme eine Fertigstellungsprüfung
nach Fortsetzungssignal. Ausgelassene Quellen bleiben im Themenkatalog. Die letzte
Spalte nennt die fachliche Einschränkung der importierten Grundlage.

| Thema | Stand der Übernahme | Fehlende Primärquellen |
| --- | --- | --- |
| coding-agent-interface-selection | Beauftragt mit 10 von 12, bei der Prüfung noch keine fertige Ausgabe | Claude Code Overview, Devin Cascade |
| agent-skills-and-commands | Beauftragt mit 10 von 11, bei der Prüfung noch keine fertige Ausgabe | agentskills.io/home |
| codegraphs-for-large-repos | Beauftragt mit 5 von 6, bei der Prüfung noch keine fertige Ausgabe | DeepWiki |
| deterministic-agent-verification-gates | Beauftragt mit 6 von 7, Ergebnis noch zu prüfen | Claude Code Hooks Guide |
| agent-evals-and-traces | Nicht beauftragt, kein kostenloser Erzeugungsweg verfügbar | OpenLIT |
| coding-harness-design | Nicht beauftragt, kein kostenloser Erzeugungsweg verfügbar | LangGraph Persistence |

### Prüfungen des Zwischenstands mit Git-Folge

Ein fokussiertes Subagentenreview gegen ecab505 für Themen, Katalogtest,
Audiodatei, Backlog und aktive Spec nach GREEN ergab keine Änderungsvorschläge.
Die offenen Einzelgründe und abschließenden Prüfungen wurden danach ergänzt.

- Nach Prettier-Korrektur vollständiger Check mit Exitcode 0. Format, Lint,
  Typprüfung, 12 Runner-Tests, 370 Unit-/Komponententests (144,40 s),
  45 Inhaltsprüfungen (8,15 s), Architektur, Lizenzen und Build bestanden.
- Lokale Modelltests 42 bestanden (30,33 s), Chromium Desktop und Mobil
  119 bestanden, einer übersprungen (125,29 s), jeweils Exitcode 0.
- Diff einschließlich neuer Dateien auf die Vertikale Themen begrenzt.

### Übernahme von zwei weiteren Folgen am 15.12.2026

Öffentliche Audiolinks ohne Anmeldung, Titel, deutsche Ausgabe, ausgewählte Original-URLs
und Quellenanzahl geprüft. Die Studio-Altersangaben am Abend belegen den 15.12.2026.
Die Folge zu Berechtigungen beruht auf drei Quellen (Paper 2502.13379, GitHub
Custom Agents, OpenAI Environments Security), ohne Claude Code Mods. Für
die Protokollfolge sind A2A und MCP, A2A-Aufgaben, MCP-Blog, ACP-Changelog und
Java-SDK-Release belegt. ACP-Überblick, MCP-Serveranleitung und Autorisierungsseite
fehlen. Aussagen zu fehlenden Teilaspekten sind nicht abgesichert.

RED vor Einbindung im Katalogtest, 31 bestanden, zwei fehlgeschlagen,
23,20 s, Exitcode 1. Bestand 96 statt 98 und für beide Folgen abweichende
Metadaten, Schlüssel und Reihenfolge der bisherigen Quellen.

GREEN nach Übernahme mit jeweils eigenem Markierungsschlüssel und 98 Folgen,
33 bestanden, 2,38 s, Exitcode 0. Die bisherigen Sekundärquellen sind unverändert.
Chrome in der lokalen App bestätigt jeweils den ersten Sekundäreintrag,
Deutsch, Dez. 26, den lokalen Pfad und fortlaufende Wiedergabe, Exitcode 0.
SHA-256 von Download und Kopie stimmen je Datei überein.

| Thema | Titel nach dem Aktualisierungspräfix | Laufzeit | Gemessen | SHA-256 gekürzt |
| --- | --- | --- | --- | --- |
| agent-tool-and-mcp-permissions | KI-Agenten im Backend sicher isolieren | 26:02 | 1562,05 s | 57BB00EB…7731 |
| agent-protocol-integration | Zustandslose KI-Agenten mit MCP und ACP | 17:25 | 1045,90 s | C2E75555…DBB5 |

Für die Berechtigungsfolge ist die Laufzeit des öffentlichen Players durch
die M4A bestätigt. Die Studio-Vorschau zeigte eine Sekunde weniger an.

### Prüfstand mit 98 Folgen

Nach dem neuen GREEN fokussiertes Subagentenreview der hinzugekommenen
MCP-Änderungen gegen ecab505 (Katalog, Test, Audiodateien anhand der Nachweise,
Spec). Keine Änderungsvorschläge. Nur die Vertikale Themen ist betroffen.

- Check, Exitcode 0. Format, Lint, Typprüfung, 12 Runner-Tests, 370 Unit- und
  Komponententests (127,30 s), 45 Inhaltsprüfungen (3,65 s), Architektur,
  Lizenzen und Build bestanden. Erneuter OSV-Offline-Scan über 246 Pakete ohne Befund.
- Modelltests 42 bestanden (19,09 s), Desktop- und Mobil-Chromium 119 bestanden,
  ein reiner Mobilfall auf Desktop übersprungen. Im vollständigen Lauf (116,16 s,
  Exitcode 1) scheiterten beide Firefox-Fälle vor dem App-Start. Getrennt außerhalb
  der Sandbox beide bestanden (20,88 s, Exitcode 0). Modelltests mit Exitcode 0.
- Die sechs offenen Themen stehen als erste Folgestory im Backlog.
- Chrome im lokalen Produktionsbuild bestätigte bei allen drei neuen Folgen Reihenfolge, Datum, Laufzeit und Wiedergabe (Exitcode 0).
- Manuelle Abnahme, Commit- und Integrationsfreigabe erfolgt.
