# In Podcast "Anfang November 2032" nennen

Die Sprecher sollen in den erzeugten NotebookLM-Podcasts beiläufig das grobe aktuelle Datum nennen, z.B. "Anfang November 2032" nennen.

## Ziel und Umfang

Der lokale NotebookLM-Helfer ergänzt das Fokusfeld beim Beauftragen einer Audio-Zusammenfassung um die Bitte, den Stichtag einmal beiläufig im Gespräch zu nennen. Er verwendet den Berliner Kalenderstichtag des Auftrags, damit die gesprochene Einordnung zum recherchierten Zeitraum passt. Die Tage 1 bis 10 ergeben „Anfang“, 11 bis 20 „Mitte“ und ab 21 „Ende“, jeweils mit deutschem Monatsnamen und Jahr.

Die Ergänzung greift auch bei der Wiederaufnahme eines gespeicherten Auftrags vor der ersten Audio-Beauftragung. Bereits beauftragte und fertige Audios werden nicht erneut erzeugt. Die Story ändert keine App-Vertikale und benötigt keine neue Abhängigkeit.

## Abnahme

Im isolierten NotebookLM-Browserdialog prüfen, welche Fokusfeld-Anweisung bei der sofortigen und späteren Erzeugung abgesendet wird. Die Aussprache im generierten Audio hängt von NotebookLM ab. Für die Hörprobe ist ein gesondert beauftragter Podcast erforderlich.

## Nachweise

| Schritt | Ergebnis |
| --- | --- |
| RED | 5 Fälle im isolierten Browserdialog fehlgeschlagen, weil die Anweisung zur beiläufigen Datumsnennung im Fokusfeld fehlte. |
| GREEN | 5 Fälle bestanden. Geprüft sind die abgesendete Anweisung für sofortige und geplante Aufträge, die Monatsabschnitte samt Grenztagen und das Ausbleiben einer doppelten Beauftragung. |
| Review | Fokussiertes Subagentenreview von Helfer, Dialogtests und Ablaufdokumentation gegen `a88bdd4`. Keine Funktions- oder Datenschutzfehler festgestellt. Einen Dialogfall auf einen gespeicherten Auftrag mit festem, altem Prompt umgestellt. |
| Pflichtsuite | `npm run check` mit zwei Vitest-Workern grün (252 Unit-/Komponententests, 38 Inhaltsvalidierungen, 162,8 s). Desktop- und Mobil-Chromium mit vier Playwright-Workern grün (94 Fälle, 119,32 s). npm-Audit: 0 Schwachstellen. |
| Wiederholung nach Zeitüberschreitungen | Unit-/Komponententests mit zwei Workern dauerten 116,42 s gegenüber 131,86 s im ersten Lauf. Desktop/Mobil mit vier Workern dauerten 119,32 s gegenüber 167,42 s mit zwei Workern (beide grün) und 160,25 s im ersten Lauf mit acht Workern (92 von 94 grün). Die abweichende Parallelität gilt lokal je Aufruf. |
| Manuelle Abnahme | Hörprobe und manuelle Abnahme bestätigt, Commit freigegeben. |

## Ergänzender Auftrag

Den fertigen OpenSpec-2.3-Podcast mit drei Primärquellen herunterladen und vor den bisherigen Audioquellen des bestehenden Themas anbieten. Format gemäß aktuellem Bestand ist AAC-LC, Mono, 48 kbit/s in M4A mit vorangestelltem MP4-Index. Veröffentlichungsdatum ist der belegte Erzeugungstag 06.12.2026. Abnahme durch Katalogtest, Dateiprüfung und lokale Wiedergabe.

## Abschluss auf aktualisierter Basis

- Eigener Worktree per Fast-forward von `a88bdd4` auf `origin/main` bei `95538b0` aktualisiert. Eigene Storyänderungen erhalten und die aktivierte Story im aktualisierten Backlog entfernt.
- Download der fertigen Folge „So diszipliniert OpenSpec 2.3.0 KI-Agenten“ mit 19:12 Minuten aus dem beauftragten Notebook. Drei Primärquellen sind Release 2.3.0, Lifecycle Actions und Quickstart des OpenSpec-Projekts. Der Auftrag wurde am 06.12.2026 beauftragt und fertig übernommen. Audio bleibt Sekundärquelle.
- RED der Integration erwartet die Dezemberfolge als ersten Podcast und scheiterte am bisherigen Oktoberpodcast. GREEN nach Ergänzung der Datei und Anpassung der Bestandsnachweise mit 29 Katalogtests (1,92 s, Exitcode 0).
- MP4-Dateiprüfung bestätigt AAC-LC, 44100 Hz, Mono, 48 kbit/s und 19:12,71 Laufzeit. Die Datei umfasst 7.176.134 Byte. Der MP4-Index liegt vor den Mediendaten.
- Genau ein fokussiertes Review der ergänzenden Audiointegration gegen `95538b0` ohne Befunde. Der Datums-Helfer wurde bereits im ursprünglichen Storyreview geprüft.
- Abschließendes `npm run check` auf aktualisierter Basis grün mit 257 Unit-/Komponententests und 40 Inhaltsprüfungen. Vollständige lokale Desktop-/Mobil-Chromium-E2E mit vier Workern grün, 94 Fälle in 105,79 s. Offline-Lockfile-Scan mit OSV-Scanner 2.7.1 und aktueller npm-Datenbank grün.
- Produktionsbuild zusätzlich mit `PAGES_BASE_PATH=/lernluchs/` grün. Chrome prüft die neue Folge mit „Dez 26“, Downloadpfad unter dem Pages-Basispfad, laufender Wiedergabe, Pause und Zeitsprung auf 20 Sekunden sowie sichtbarem Player bei 430 Pixel Breite.
- Manuelle Hörprobe, Abnahme und Commit-Freigabe erfolgt. Veröffentlichung ist offen.
