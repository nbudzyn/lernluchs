# Relevanzbewertung mit dem aktuellen main integrieren

## Auftrag und Umfang

Den freigegebenen Relevanz-Commit auf `origin/main` neu aufsetzen und pushen.
Der zwischenzeitliche Remote-Stand `9be1932` enthält drei neue Commits,
darunter einen zusätzlichen OpenSpec-Podcast und zwei neue Backlog-Stories.
Die abgeschlossene Spec `0104-technique-relevance.md` bleibt unverändert.

Konflikte im Backlog und Quellenbestand so auflösen, dass neue Remote-Inhalte
erhalten bleiben und die umgesetzte Relevanz-Story aus dem Backlog entfernt
bleibt. Der abgeschlossene Auftrag zur Datumsnennung in Podcasts darf nicht
wiederhergestellt werden. Der neue OpenSpec-Podcast erhält die bestehende
OpenSpec-Bewertung für denselben Einsatzkontext. Keine neue Kategorie,
Abhängigkeit oder Änderung persönlicher Daten. Betroffene Vertikale: Themen.

## Abnahme und Nachweise

Bestehende Vollständigkeitsprüfung für Quellenbewertungen beim neuen Podcast
zunächst rot nachweisen, dann durch die passende explizite Referenz erfüllen.
Genau ein fokussiertes Review der Konfliktauflösung und Zuordnung; danach
vollständige lokale Pflichtsuite auf der integrierten Fassung. Nur aus dem
eigenen Worktree und nach erneuter Remote-/Fast-forward-Prüfung pushen.
Entwickler-Checkout und dessen Branch-Referenz bleiben unverändert.

## Konfliktauflösung und gezielte Prüfung

Der Backlog wurde vom aktuellen Remote-Stand übernommen und nur die bereits
umgesetzte Relevanz-Story daraus entfernt. Die neuen Stories zur Lesedauer und
zu Praxiszielen bleiben erhalten. Die auf main bereits entfernte
Podcastdatums-Story bleibt entfernt.

Im Quellenbestand bleibt der neue Podcast „So diszipliniert OpenSpec 2.3.0
KI-Agenten“ einschließlich Datei, Dauer, Datumsangaben und Migrationsreferenz
erhalten. Er verweist wie die weiteren OpenSpec-Podcasts auf
`openspec:spec-driven-development-openspec`. Die Bewertung selbst bleibt
unverändert. Insgesamt sind damit 464 Quellen zugeordnet.

| Prüfung | Ergebnis |
| --- | --- |
| RED | Bestehende Vollständigkeitsprüfung scheitert ausschließlich am neuen Podcast ohne Bewertungsreferenz: drei Tests bestanden, einer fehlgeschlagen, 2,00 s, Exitcode 1. |
| GREEN | Nach expliziter OpenSpec-Zuordnung: alle 33 Register- und Inhaltstests bestanden, 1,87 s, Exitcode 0. |
| Einmaliges fokussiertes Subagentenreview | Neuer Reviewer mit eigenem Kontext; nur Konfliktauflösung in Quellenbestand und Backlog gegen ursprünglichen Story-Commit und Remote-Basis sowie diese Spec gelesen. Keine belegten Befunde. Keine Dateien oder Prüfzustände durch den Reviewer verändert. |

Die vollständige integrierte Fassung wird mit der vorhandenen Node-24-Laufzeit
und prozessbezogenem SWC-Cache geprüft. Das inzwischen dokumentierte lokale
Windows-Profil begrenzt Vitest auf zwei und Playwright auf vier Worker.

## Abschließende Prüfung

| Prüfung | Ergebnis |
| --- | --- |
| Vollständiges `check` | Grün, 128,50 s, Exitcode 0: Formatierung, Lint, Typen, Runner-Selbsttests, 264 Unit-/Komponententests (93,88 s), 40 Inhaltsprüfungen (3,52 s), Dokumentation, Architekturgrenzen, statische Modulverbindungen, Lizenzen und Produktionsbuild. |
| Vollständige lokale Browserpflichtsuite | Alle 96 Desktop-/Mobil-Chromium-Fälle bestanden, 160,41 s, Exitcode 0. Derselbe Produkt- und Teststand mit vier Workern und zusätzlicher Trace-Aufzeichnung bei Fehlern. |
| Echte Modellprüfungen | Beide vorgeschriebenen Dateien: 42 bestanden, 16,87 s, Exitcode 0. |
| Browser-Sichtprüfung | Den neuen OpenSpec-Podcast auf Desktop und Pixel 7 geöffnet; Relevanzsymbol per Tastatur/Touch aufgeklappt, Begründung und Beleglink, Quellenveröffentlichungsdatum sowie fehlenden horizontalen Überlauf geprüft. Zwei Abläufe bestanden, 1,66 s, Exitcode 0. Beide erzeugten Ansichten auf Lesbarkeit geprüft. |
| Sicherheit | Der OSV-Nachweis aus 0104 bleibt für das gegenüber dem geprüften Stand unveränderte Lockfile gültig. Auch die zwischenzeitlichen Remote-Commits ändern keine Abhängigkeiten. |
| Commitgrenze | Der Story-Commit betrifft eine fachliche Vertikale; Prüfung mit dem vorhandenen Scope-Skript gegen `origin/main` bestanden, Exitcode 0. |

Der erste integrierte Browserlauf bestand 95 von 96 Fällen (90,54 s,
Exitcode 1). Der bestehende mobile Lernpfad-Tastaturfall fand einen erwarteten
Button nicht innerhalb seiner unveränderten Erwartungsfrist. Es gab keinen
Trace für diesen Fall; der Fehlerkontext allein belegt keine Ursache.
Der unveränderte Fall bestand anschließend isoliert mit Trace (3,47 s,
Exitcode 0), danach die vollständige Suite wie oben. Keine spekulative
Produktänderung und keine verlängerten Timeouts; die Ursache der einmaligen
Abweichung bleibt ungeklärt. Lokale Rohdiagnosen bleiben außerhalb von Git.

Die Integration und der Push sind freigegeben. Diese Spec wird als
`0105-integrate-technique-relevance.md` zusammen mit der integrierten Änderung
archiviert. Vor Veröffentlichung erneut Remote-Stand aktualisieren,
Fast-forward und sauberen Arbeitsbaum prüfen. Den zusätzlichen Firefox-Nachweis
liefert der CI-Lauf des veröffentlichten Commits.
