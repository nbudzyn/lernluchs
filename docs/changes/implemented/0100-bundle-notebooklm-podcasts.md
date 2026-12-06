## Alle integrierten Notebook-Podcasts downloaden und ins Repo integrieren als "mitgelieferte Podcasts"
Alle integrierten Notebook-Podcasts downloaden und ins Repo integrieren als "mitgelieferte Podcasts".

Generierungsdatum ermitteln und einfügen ("Dez 26").

Alle NotebookLM-Notebooks löschen, die keine weiteren Podcasts enthalten.

Ich möchte wenige Freigaben haben. Ggf. Skripte schreiben, damit ich nicht jeden einzelnen Browser-Klick bestätigen muss.

## Ziel und Abnahme

- Die bereits integrierten NotebookLM-Folgen über den vorhandenen Player und Download der Themenansicht ausliefern. Titel, Reihenfolge, Dauer und bisherige Gehört-Markierungen beibehalten. Die externe NotebookLM-URL bleibt als alter Markierungsschlüssel verfügbar.
- Das nachweisbare Erzeugungsdatum aus der NotebookLM-Folge übernehmen und in der bestehenden Monatsanzeige darstellen. Fehlende Datumsbelege offen erfassen und Prüftag oder Downloadzeitpunkt nicht als Erzeugungsdatum ausgeben.
- Jede heruntergeladene Datei der Katalogfolge zuordnen und Audioformat sowie Dauer prüfen. Den Gesamtumfang des Pages-Builds vor der Abnahme messen. GitHub Pages erlaubt höchstens 1 GB für die veröffentlichte Website.
- Vertikale: Themen. Die vorhandene Audioplayer-Anbindung bleibt der Wiedergabeweg.
- Löschkandidaten aus den eindeutig zugeordneten Quellnotebooks ermitteln. Die geprüfte Kopie muss im finalen Build verfügbar sein und das Notebook darf keine weiteren oder ausstehenden Podcasts enthalten. Die Löschliste gesammelt zur Bestätigung vorlegen.

## Nachweise

- Startbasis: zugewiesener Codex-Worktree auf `codex/bundle-notebooklm-podcasts` aus aktuellem `main` (3764f4f). Bestehende Referenzfolge in `public/podcasts/`.
- Umfangsprüfung am 06.12.2026: Die [NotebookLM-Hilfe](https://support.google.com/gemininotebook/answer/16212820?hl=en) dokumentiert den Download im Audioplayer. Die [GitHub-Pages-Grenzen](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) nennen die Obergrenze für den gesamten Build.
- RED: Der Katalogtest erfasst 79 NotebookLM-Folgen einschließlich der Referenzfolge und scheitert an 78 externen Wiedergabe-URLs (1 fehlgeschlagen, 27 übersprungen, 6,24 s, Exitcode 1).
- RED → GREEN für den NotebookLM-Helfer: Der erweiterte Parser-Test vermisste die bisherige URL einer mitgelieferten Folge (1 fehlgeschlagen, 24 übersprungen, 19,51 s, Exitcode 1). Nach der Übernahme von `previousCompletionUrl` bei der Integrationsprüfung bestanden (1 bestanden, 24 übersprungen, 3,25 s, Exitcode 0). Die Primärquellenauswahl bleibt auf Textquellen begrenzt.
- Alle 78 Downloads sind anhand der Studio-Artefakt-ID zugeordnet. AAC-Format und Dauer stimmen vor und nach der Umwandlung mit dem Katalog überein (Abweichung unter 1,1 Sekunden). Die Originale umfassen 1.224.472.715 Byte. Der erste Build mit 56 kbit/s umfasste 1.063.123.745 Byte und lag über dem Pages-Limit. Die Umwandlung aus den Originalen mit 48 kbit/s belegt 625.715.391 Byte (78 geprüft, 143,87 s, Exitcode 0). Das Format ist AAC-LC in M4A, Mono mit für Streaming vorangestelltem MP4-Index. Die vorhandene Context7-Datei bleibt in ihrer ursprünglichen Qualität.
- Erzeugungsdatum: Fertigstellungszeitstempel der 78 Studio-Artefakte, als Kalendertag in Europe/Berlin übernommen. Die Referenzfolge behält den 29.11.2026, an dem Beauftragung und Erstaufnahme dokumentiert sind ([0091](0091-complete-extra-podcasts.md#nachweise), [0096](0096-bundled-podcasts.md#nachweise)).
- GREEN: Katalog und Quellenbestand 30 Tests bestanden (35,14 s, Exitcode 0). Ein Mobiltest deckte den Zeilenumbruch zwischen Audiosymbol und langem Titel auf. Symbol und Titel in dieselbe Wiedergabeschaltfläche gesetzt. Gezielte Desktop-/Mobil-E2E danach 8 bestanden (15,54 s, Exitcode 0).
- Einmaliges fokussiertes Subagentenreview gegen 3764f4f: Zuordnung der 78 alten URLs und der neuen Dateinamen sowie unveränderte Titel, Laufzeiten und Reihenfolge bestätigt. Der Eindeutigkeitstest nutzt die Kataloganzahl, während die Migrationsanzahl separat festgehalten bleibt. Die Produktionsvorschau deckt die Wiedergabe und den Download einer neu konvertierten Folge ab.
- Abschließende Pflichtsuite mit Node 24.22.1: `check` mit Pages-Basispfad `/lernluchs/` bestanden (121,57 s, Exitcode 0), darunter 253 Unit-/Komponententests (84,69 s), 39 Inhaltsprüfungen (2,77 s), 12 Runner-Selbsttests, 4 Vertikalgrenztests, Formatierung, Lint, Typen, Architektur, Lizenzen und Produktionsbuild. Chromium-E2E auf Desktop und Mobil 94 bestanden (90,60 s, Exitcode 0). Dokumentationstest 1 bestanden (2,21 s, Exitcode 0), echte Modelltests 42 bestanden (19,47 s, Exitcode 0), npm-Audit ohne Schwachstellen. Die Vertikale Themen und Whitespace sind geprüft.
- Pages-Build: 962.251.423 Byte. Alle 79 M4A-Dateien per SHA-256 gegen `public/podcasts/` verifiziert. Produktionsvorschau in Chrome auf Windows mit Desktop- und Mobilansicht an „KI Risikomanagement jenseits grüner Pipelines“ geprüft. Monatsdatum, alter Gehört-Schlüssel, Abruf per HTTP 206 unter dem Pages-Basispfad, Wiedergabe, Download, Pause und Zeitsprung bestätigt (62,99 s einschließlich Dateiüberprüfung, Exitcode 0).
- Bereinigung: 78 zugeordnete Notebooks mit jeweils genau einer fertigen Studio-Folge geprüft. Die Sammelliste liegt außerhalb von Git. Die manuelle Browserabnahme und die Commit-Freigabe liegen vor. Der Push auf origin/main und die Löschung der 78 Quellnotebooks nach erfolgreicher Veröffentlichung sind freigegeben. Der Fast-forward-Check gegen den vorgerückten Remote-Stand hält die Veröffentlichung und Löschung offen.
