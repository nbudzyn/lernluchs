## GitHub-Pages-Deployment stabilisieren und Podcasts über GitHub Releases ausliefern

Als Lernender möchte ich alle Podcasts ohne GitHub-Konto direkt in Lernluchs
anhören, spulen und herunterladen. Auch bei stetig wachsendem Podcastbestand
soll die Anwendung zuverlässig auf GitHub Pages veröffentlicht werden können.

### Fehlerbild und Ziel

Der [betroffene Pages-Lauf](https://github.com/nbudzyn/lernluchs/actions/runs/50368114851)
baute erfolgreich, warnte bei 1.210.453.330 Byte und lief beim Deployment ins
Timeout. Ein ähnlich großes Artefakt war zuvor erfolgreich. Die genaue Ursache
des Timeouts ist damit offen. Allein die 104 M4A-Dateien belegen rund 1.007 MB.
Die [Pages-Grenze](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
von 1 GB muss auch bei weiteren Folgen eingehalten werden.

### Bestand übernehmen und neue Folgen veröffentlichen

- Die 104 bisherigen Dateien in Originalqualität als öffentliche
  [Release Assets](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
  desselben Repositorys bereitstellen. Keine weiteren Anbieter. Vor dem
  Umstellen jede Zuordnung, Dateigröße, SHA-256 und anonyme Erreichbarkeit
  prüfen. Erst nach gesicherter Übernahme die bisherigen Audiodateien aus
  dem aktuellen Git-Bestand entfernen. Keine Historie umschreiben.
- Neue und geänderte Folgen über einen wiederholbaren redaktionellen Ablauf
  hinzufügen. Neue Audiodateien bleiben außerhalb von Git. In Git stehen die
  Zuordnungen mit stabilem Folgenschlüssel, Release-Tag, versioniertem
  Dateinamen, Größe und Prüfsumme. Unveränderte Folgen weiterverwenden.
  Wiederholung nach Abbruch erzeugt keine Duplikate und überschreibt nichts.
- Release-Zuordnung automatisieren. Fortlaufende Tags wie `podcasts-001`,
  höchstens 900 Dateien pro Release, bei voller oder unveränderlicher Ausgabe
  die nächste anlegen. Neue Folgen dürfen keinen erneuten Upload des Bestands
  erfordern. Berechtigungen zum Veröffentlichen bleiben auf den dafür
  vorgesehenen Ablauf beschränkt. Reguläre Builds und Tests veröffentlichen nichts.
- Den NotebookLM-Ablauf und die lokale Vorschau anpassen. Eine neue Aufnahme
  bis zur geprüften Übernahme lokal sichern. Die bisherige Absicherung vor
  dem Löschen eines Arbeitsnotebooks erhalten. Ein frischer Checkout braucht
  für Build und Tests keinen vollständigen Podcastdownload.

### Wiedergabe und Versionswechsel

- Erst nach Klick auf Abspielen oder Download die stabile öffentliche URL
  des konkreten Release Assets verwenden. Keine kurzlebigen Weiterleitungs-URLs
  speichern. Kein Login, Token oder Abruf des Release-Katalogs beim Seitenstart.
  Lokale KI-Suche und übrige Pages-Inhalte bleiben unverändert.
- Player, Download, Titel, Laufzeit und bisherige „Gehört“-Markierungen
  einschließlich `previousCompletionUrl` erhalten. Eine reine Änderung des
  Speicherorts oder der Dateiversion setzt den Lernstand nicht zurück.
- Ersatz zuerst hochladen und prüfen. Frühestens 48 Stunden nach erfolgreichem
  Pages-Deployment der neuen Zuordnung darf eine abgelöste Datei entfernt
  werden. Nur eindeutig unreferenzierte alte Versionen berücksichtigen.
  Bei Fehlschlag, Rollback oder unklarer Zuordnung behalten. Bei einer
  abgelaufenen Version erneutes Laden der Anwendung anbieten.

### Abnahme

1. Der Pages-Build enthält keine Podcastdateien. Vor dem Upload prüft CI den
   tatsächlichen Veröffentlichungsumfang, warnt mit Reserve und stoppt vor
   Überschreitung der Grenze. Ein Test belegt, dass zusätzliche Folgen nur
   Metadaten beitragen. Den ersten produktiven Pages-Lauf nach freigegebener
   Integration bis zum erfolgreichen Deployment prüfen.
2. Mit einer echten Lernluchs-Folge aus einem öffentlichen Release ohne
   Anmeldung in Chromium und Firefox Wiedergabe, Vor- und Zurückspulen,
   Fortsetzen und vollständigen Download samt Prüfsumme nachweisen. Auf einem
   Mobilbrowser gegenprüfen. Der Vorversuch mit fremdem Asset ersetzt das nicht.
3. Mit kleinen Testdaten Erstübernahme, weitere Folge, Versionswechsel,
   Übergang von Datei 900 zu 901, fehlendes oder falsches Asset, abgebrochenen
   Upload und Schutz der alten Version bei fehlgeschlagenem Deployment prüfen.
   Eine fehlende Folge beeinträchtigt weder andere Podcasts noch die Themenliste.

### Zuständigkeiten

Fachlich nur **Themen und Audioplayer** ändern. Themen besitzt Quellen,
Markierungsschlüssel und URL-Auflösung für Wiedergabe und Download.
Der Audioplayer erhält weiterhin Titel und URL und behandelt Wiedergabefehler.
Veröffentlichung, Größenprüfung und Bestandsübernahme gehören zum Build- und
Redaktionsablauf. Symbolreihenfolge, Schwerpunktfilter und Hilfe bleiben der
Schwerpunkt-Story vorbehalten.


### Umsetzung und Nachweise

Stabile bisherige Pfade als Folgenschlüssel, SHA-256 im Dateinamen. Alte Versionen konservativ behalten. Keine Änderung der Git-Historie. Keine automatische Löschung, dadurch bleiben auch bei fehlgeschlagenem Deployment und Rollback alle Versionen verfügbar.

- RED: Lokale URL statt Release, fehlende Vorschau und Neuladeaktion, unerkanntes M4A im Build, fehlende Größenschranke und fehlender Publisher. Gezielte Tests vor Umsetzung ausgeführt.
- Browserabnahme: Context7-Folge mit altem Gehört-Schlüssel, kein Medienabruf vor Klick, Start, Download mit SHA-256, Ansichtswechsel, Vor-/Zurückspulen und Fortsetzen. Für die echte Folge `LERNLUCHS_LIVE_PODCAST=1` und `npm run --silent test:e2e -- e2e/app/bundled-podcast.spec.ts` verwenden. Standardläufe verwenden synthetisches Audio.
- GREEN: 104 Originaldateien den 104 Themenquellen zugeordnet, als [Release podcasts-001](https://github.com/nbudzyn/lernluchs/releases/tag/podcasts-001) veröffentlicht und einzeln ohne Anmeldung zurückgelesen. Größe und SHA-256 stimmen jeweils überein. Vor Entfernung im Story-Worktree erneut mit dem Manifest abgeglichen. Der erste Lauf nutzte den Abgleich der URL-Literale, die endgültige Zuordnung ist zusätzlich gegen alle geladenen Themen geprüft.
- Publisher mit kleinen Daten geprüft (6 Fälle), darunter Wiederaufnahme, Versionswechsel, Wiederverwendung, Rollback, 900/901, unveränderliches Release, falscher/fehlender Inhalt und nur Metadaten für die nächste Folge. Die Aufbewahrung ist unabhängig vom Deployment. Lokale Vorschau und Neuladen nach Medienfehler geprüft.
- Ein fokussiertes Subagentenreview gegen d133db96 für Themen, Audioplayer, Tests, Veröffentlichungs- und Buildablauf. Alle drei Hinweise umgesetzt: Download mit separatem Ziel und ohne Referrer bei möglichem 404, Prüfung aller Folgenschlüssel unabhängig vom optionalen Altlink und Einlesen der tatsächlichen Themen per Vite statt Quelltextsuche. Redaktioneller Probelauf mit einer einzelnen synthetischen Datei erfolgreich.
- Browser: anonyme Wiedergabe der echten Context7-Folge inklusive alter Markierung, Navigation, Vor- und Zurückspulen, Fortsetzen und vollständigem Download mit SHA-256 in Desktop-Chromium, Firefox und Mobil-Chromium (Pixel-7-Emulation, kein physisches Gerät). Zusätzlich 404 bei Wiedergabe und Download in allen drei Umgebungen geprüft. 6 Fälle grün. Offline-Simulation um Download-Header und Bytebereiche ergänzt, 4 gezielte Fälle grün.
- Node 24: `npm run check`, Pages-Workflow und Pages-Build mit abschließender Größenkontrolle grün, 25 Dateien mit 326.959.137 Byte ohne Podcastdateien. Dokumentationstest, 42 separate Modelltests und OSV-Offline-Scan grün. Zwei Vertikalen (topics, audio-player). Nach Fast-forward auf 2e0d5f3 mit Schwerpunktfilter wurden Build, Pages, Dokumentation und Browser erneut geprüft. Abschließende lokale E2E: 127 bestanden, ein Fall übersprungen. Der mobile Navigationsfall bestand nach einem Timeout isoliert und in der Gesamtsuite. Die Live-Folge bestand in Firefox nach einem abgebrochenen Browserstart separat.
- Manuelle Nutzerabnahme sowie Commit- und Integrationsfreigabe erfolgt. Den produktiven Pages-Lauf nach dem Push anhand der Commit-ID bis zum erfolgreichen Deployment überwachen.
