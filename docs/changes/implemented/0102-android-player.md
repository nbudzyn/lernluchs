# Player funktioniert nicht unter Android
Unter Android (Sambsung Browser) zeigt der Player nur: "Die Wiedergabe konnte nicht gestartet werden"

## Ziel und Umfang

Mitgelieferte Podcasts lassen sich nach bewusster Wiedergabeaktion abspielen.
Der Fehler wurde zusätzlich unter Chrome und Firefox/Windows beobachtet.
Die Ursache wird anhand der ausgelieferten Audiodaten und des Playerablaufs
eingegrenzt und durch einen Regressionstest abgesichert.

Betroffene Vertikale: Themen (URL-Bildung); Audioplayer bleibt unverändert.
App-E2E prüfen die Integration. Keine neuen Abhängigkeiten, keine
Änderung persönlicher Daten oder Synchronisation. Keine Android-, SDK- oder
Emulatorinstallation ohne vorherige ausdrückliche Zustimmung des Nutzers.

## Abnahme und Risiken

- Betroffene Folgen aus OKF und Spec Driven Development starten ohne Fehlermeldung;
  Wiedergabezeit steigt, Dauer ist positiv, Pause und Navigation bleiben nutzbar.
- Automatisierter Nachweis im Desktop- und Mobil-Chromium; die reale Abnahme in
  Samsung Internet/Android bleibt notwendig und kann nicht durch Emulation ersetzt werden.
- Kein Download vor bewusster Wiedergabeaktion; Download und Wiedergabe nutzen dieselbe Datei.
- Vor Implementierung RED, danach GREEN und genau ein fokussiertes Subagentenreview.

## Nachweise

### Ursachenbefund

Die veröffentlichte Website unter `/lernluchs/` erzeugt für Wiedergabe und Download
`/lernluchspodcasts/open-knowledge-format-1.m4a`. Die fehlende Pfadtrennung ergibt
HTTP 404; der native Player meldet einen Medienfehler. Direkte Aufrufe der korrekten
URLs liefern HTTP 206, `audio/mp4` und gültige positive Dauern für Context7, OKF
und Spec Driven Development. Die Audiodateien benötigen keine Konvertierung.
`bundledAudioUrl` hängt den relativen Pfad bisher ohne Normalisierung an
`import.meta.env.BASE_URL`; GitHub Pages liefert den Basispfad ohne Endslash.

Entscheidung: Nur die gemeinsame URL-Bildung für Wiedergabe und Download um eine
fehlende Pfadtrennung ergänzen. Parameterisierter Regressionstest für `/`,
`/lernluchs` und `/lernluchs/`; Prüfung der gebauten App unter dem Pages-Basispfad.
Keine Änderung an Audiodaten oder Playerablauf und keine neue Abhängigkeit.

### RED und GREEN

- RED: `test:unit -- tests/verticals/topics/bundledAudio.test.ts`: 2 bestanden,
  1 fehlgeschlagen (Exitcode 1, 33,01 s). Ohne Endslash entstand ein ungültiger
  Podcast-Pfad; die beiden übrigen Basispfade funktionierten bereits.
- GREEN: Derselbe Aufruf nach Normalisierung des Basispfads: 3 bestanden,
  Exitcode 0, 1,66 s. Die gemeinsame Funktion korrigiert Wiedergabe und Download.

### Einmaliges fokussiertes Subagentenreview

Basis `8df1ba9`; geprüft wurden URL-Helfer, neuer Regressionstest, gemeinsame
Nutzung in `TopicBrowser`, Backlog und aktive Spec gemäß Reviewvertrag.
Keine belegten Funktionsfehler oder sinnvollen Refactoring-Vorschläge;
keine Reviewkorrekturen erforderlich. Reviewer führte keine Tests aus.

### Abschließende Prüfungen

- `npm run check`: Exitcode 0, 132,89 s; Formatierung, Lint, Typen,
  Runner-Selbsttests, 256 Unit-/Komponententests, 39 Inhaltsprüfungen,
  Architektur, Lizenzen und Produktionsbuild grün.
- Offline-OSV mit aktueller lokaler npm-Datenbank und vorhandenem Windows-Runner
  2.2.4: keine Schwachstellen, Exitcode 0, 9,47 s. Der in CI verwendete
  Scanner 2.7.1 konnte unter Windows das Lockfile nicht zuordnen; der Linux-Nachweis
  dieser Version bleibt der CI vorbehalten.

- `test:e2e:local`: alle 94 Desktop-/Mobil-Chromium-E2E bestanden,
  Exitcode 0, 75,33 s; einschließlich realer Audiowiedergabe, Download,
  Pause, Navigation und Schließen des Players.
- `PAGES_BASE_PATH=/lernluchs npm run --silent test:pages-build`:
  Exitcode 0, 1,70 s. Der für den Fehler maßgebliche Basispfad ohne Endslash
  wurde ausdrücklich verwendet.
- Gebaute App in Chromium unter `http://127.0.0.1:5573/lernluchs/` geprüft:
  OKF-Folge startet über ihren Abspielbutton, korrekte Download-URL, Dauer
  1706,60 s und fortschreitende Wiedergabe (6,40 s), ohne Medienfehler.
  Navigation zum Standards-Thema bleibt möglich; dessen SDD-Folge startet
  mit korrektem Pfad, Dauer 1395,77 s und Wiedergabezeit 6,88 s, ohne
  Medienfehler. Pause funktioniert. Keine Android-Komponenten installiert.
- Dokumentationsprüfung: 1 Test bestanden, Exitcode 0, 1,61 s;
  Whitespace-Prüfung ebenfalls grün. Inhalt und Verweise der Spec geprüft.

### Abschluss

Manuelle Nutzerabnahme in der gebauten Vorschau erfolgt. Commit und Push nach
`origin/main` ausdrücklich freigegeben. Spec als `0102-android-player.md`
archiviert. Produktcode und Testeingaben sind seit den grünen Nachweisen
unverändert; reine Abschlussnachweise und Archivierung entwerten sie nicht.

Verbleibende Zielbrowserprüfung nach Veröffentlichung: Samsung Internet auf
einem echten Android-Gerät. Diese Prüfung wurde bisher nicht durchgeführt;
der zusätzliche automatisierte Firefox-Nachweis erfolgt in CI.
