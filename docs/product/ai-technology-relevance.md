# Aktuelle Relevanz einer KI-Technologie ermitteln

Eine KI-Technologie ist für eine Java- oder Webentwicklungsaufgabe relevant,
wenn sie unter den heutigen Projektbedingungen ein wiederkehrendes Problem
mit vertretbarem Aufwand löst. Vergleiche sie mit dem bisherigen Vorgehen
einschließlich der bereits eingesetzten KI-Hilfen. Lege vor der Recherche fest,
welche Aufgabe, welche Version und welchen Einsatzzeitraum du beurteilst und
welche Qualitätsanforderungen, Kosten und Datenfreigaben gelten.

## Zehn Ermittlungswege nach Aussagekraft

Die Reihenfolge gilt für eine Einsatzentscheidung im eigenen Projekt.
Je ähnlicher Aufgaben, Team und technische Umgebung sind und je besser der
Vergleich andere Ursachen ausschließt, desto mehr Gewicht hat der Befund.
Prüfe die Verfügbarkeit und die Einsatzvorgaben aus Rang 5 früh, bevor du
Zeit in einen Versuch investierst.

| Rang | Quelle oder Ermittlungsweg | Was du prüfst | Grenze der Aussage |
| ---: | --- | --- | --- |
| 1 | Vergleich im eigenen Projekt | Bearbeite mehrere vergleichbare Aufgaben abwechselnd im bisherigen und im neuen Workflow. Halte die Abnahmekriterien gleich, variiere die Reihenfolge und erfasse Gesamtzeit bis zur Abnahme, Review, Nacharbeit, Qualitätsmängel und laufende Kosten. | Wenige Fälle, Lerneffekte oder ungleiche Aufgaben begrenzen die Übertragbarkeit. [NIST-Leitfaden, MS-4.2-002](https://doi.org/10.6028/NIST.AI.600-1) |
| 2 | Kontrollierte Studien an realen Aufgaben | Suche nach einem nachvollziehbaren Vergleich mit zugeteilten Gruppen oder Aufgaben. Lies Ergebnis und Unsicherheit zusammen und prüfe Erfahrung, Umgebung, Version und Erhebungszeitraum. | Ein sauber gemessener Effekt bei anderen Entwickelnden oder früheren Modellversionen kann im eigenen Projekt anders ausfallen. [METR-Studie](https://arxiv.org/abs/2507.09089), [methodische Folgeuntersuchung](https://metr.org/blog/2026-02-24-uplift-update/) |
| 3 | Pilot- und Betriebsdaten vergleichbarer Teams | Vergleiche dokumentierte Werte vor und nach einer Einführung oder mit einem ähnlichen Team. Suche etwa nach Änderungsdurchlaufzeit, Fehlerrate bei Deployments und Aufwand zur Nachbesserung. Frage nach Fällen, in denen das Team die Technik wieder aufgegeben hat. | Parallel geänderte Prozesse, Teams oder Aufgaben können den Unterschied erklären. [DORA-Metriken für Softwarelieferung](https://dora.dev/guides/dora-metrics/) |
| 4 | Reproduzierbare Benchmarks | Wähle Aufgaben passend zu Sprache und Tätigkeit. Vergleiche nur Läufe mit vergleichbarem Testbestand, gleicher Agentenumgebung und ähnlichen Ressourcen. Prüfe, welche Fehlerfälle die Tests abdecken. | Gelöste Benchmark-Aufgaben belegen Leistung unter Testbedingungen. Aufwand für menschliches Review und Nutzen im Team erfordern eigene Belege. [SWE-bench und Testvarianten](https://www.swebench.com/) |
| 5 | Offizielle Release Notes, Spezifikationen und Migrationshinweise | Prüfe anhand der konkreten Version, welche Funktion stabil, experimentell oder abgekündigt ist. Kläre, ob IDE, Build, Tarif und Datenverarbeitung zum Projekt passen. | Die Originaldokumentation belegt Status und Voraussetzungen. Der Nutzen bleibt eine eigene Prüfaufgabe. [VS Code Release Notes](https://code.visualstudio.com/updates/) |
| 6 | Einsatzspuren in vergleichbaren Repositories | Suche nach konkreten Konfigurationsdateien, CI-Aufrufen und akzeptierten Änderungen. Prüfe anhand der Historie, ob vergleichbare Projekte die Integration pflegen oder wieder entfernen. | Öffentliche Repositories bilden nur einen Ausschnitt ab. Eine eingecheckte Konfiguration belegt noch keine regelmäßige Nutzung. [GitHub Code Search](https://docs.github.com/en/search-github/github-code-search/understanding-github-code-search-syntax) |
| 7 | Paket-Downloads im passenden Ökosystem | Vergleiche bei paketbasierten Technologien mehrere gleich lange Zeiträume im selben Registry-Ökosystem. Gleiche Paketumbenennungen oder einzelne Ausschläge mit Release Notes ab. | Downloadzahlen können automatisierte Abrufe und Mehrfachabrufe enthalten. Sie geben keinen Aufschluss über die Zahl der Nutzenden oder den Projektnutzen. [npm-Registry zu Downloadzahlen](https://github.com/npm/registry/blob/main/docs/download-counts.md) |
| 8 | Entwicklerbefragungen mit offener Methodik | Prüfe, welche Rollen und Aufgaben erfasst wurden. Unterscheide berichtete Nutzung, Nutzungsabsicht und wahrgenommenen Nutzen anhand der exakten Frage und ihrer Antwortbasis. | Teilnahme, Fragestellung und Selbstauskunft beeinflussen das Bild. [Stack Overflow Developer Survey 2026](https://survey.stackoverflow.co/2026/ai), [Methodik](https://survey.stackoverflow.co/2026/methodology) |
| 9 | Stellenanzeigen für die eigene Rolle und Region | Suche nach Java- oder Webrollen in einer festgelegten Region und einem festen Zeitraum. Bereinige Dubletten und prüfe, ob die Technologie konkret für eine Aufgabe verlangt oder nur erwähnt wird. | Anzeigen signalisieren erwartete Kompetenzen. Ob die Technik eingesetzt wird und wie gut sie funktioniert, bleibt offen. [Jobsuche der Bundesagentur für Arbeit](https://www.arbeitsagentur.de/jobsuche/) |
| 10 | Suchinteresse als Hinweis für die weitere Recherche | Vergleiche eindeutige Begriffe, denselben Zeitraum und dieselbe Region. Verfolge auffällige Ausschläge bis zur Originalmeldung oder zum auslösenden Ereignis. | Die Werte sind relativ zum Suchaufkommen. Mehrdeutige Namen und Nachrichten können das Signal stark verzerren. [Google Trends zur Datengrundlage](https://support.google.com/trends/answer/4365533?hl=de) |

## Aus den Befunden entscheiden

Halte je Befund die Aufgabe, Tool- und Modellversion, den beobachteten
Zeitraum, Link und Prüftag sowie die verbleibende Unsicherheit fest. Eine
Datenreihe zur Verbreitung kann eine Nutzungshypothese stützen. Für die
Entscheidung über einen Pilotversuch oder den Einsatz zählen die Ergebnisse,
die die eigene Aufgabe und die Kosten bis zur Abnahme am besten abbilden.
Bestätigen mehrere Artikel dieselbe Studie, zähle sie als einen Beleg.

Widersprechen sich die Ergebnisse, vergleiche zuerst Version, Aufgabentyp und
Messgröße. Bleibt die Evidenz schwach, vermerke „offen“ und formuliere, welche
Beobachtung die Entscheidung ändern würde. Prüfe erneut, sobald eine
wesentliche Änderung an Modell, Funktionsumfang oder Projektbedingungen die
bisherige Aussage infrage stellt.

**Fiktives Beispiel.** Ein Team prüft, ob ein Coding-Agent beim Ergänzen von
JUnit-Tests für Spring-Boot-Endpunkte hilft. Die Release Notes klären die
Verfügbarkeit in der Teamumgebung. Bei mehreren vergleichbaren Aufgaben
misst das Team die Zeit bis zur Review-Freigabe und prüft, ob die Tests die
vereinbarten Fehlerfälle tatsächlich erkennen. Wenn die längere Nacharbeit
den Zeitgewinn beim Entwurf aufbraucht, bleibt die Gesamtzeit gleich. Ein
gutes Ergebnis bei SWE-bench rechtfertigt dann höchstens weitere Versuche
im konkreten Test-Workflow.
