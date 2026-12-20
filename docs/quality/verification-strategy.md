# Qualitäts- und Verifikationsstrategie

## Derzeit ausgeführte CI-Prüfungen

Bei Pull Requests und Pushes auf `main` verwendet CI die öffentliche
npm-Schwachstellendatenbank von OSV aus dem für diesen Lauf sichtbaren
GitHub-Cache. Der Cache-Schlüssel gilt für den Kalendertag in
`Europe/Berlin`. Fehlt er, lädt CI das öffentliche Archiv vor dem Checkout
herunter, prüft es und speichert ausschließlich dieses Archiv im Cache.
GitHub begrenzt den Cache-Zugriff auf bestimmte Branches. Zwei parallele
Erstläufe oder Branches ohne Zugriff auf denselben Cache können das Archiv
erneut herunterladen. Die CI startet keinen Lauf per Zeitplan.

Der Linux-Scanner ist fest versioniert und wird gegen den veröffentlichten
SHA-256-Wert geprüft. Der Job gleicht `package-lock.json` mit `--offline`
lokal auf dem Runner ab. Der ausführliche Scanbericht bleibt im temporären
Verzeichnis des Runners. Gemeldete Schwachstellen und technische Fehler
lassen auch den bestehenden Pflichtstatus `verify` scheitern.

Beide Workflows verwenden `npm ci --no-audit` ohne npm-Cache-Upload. Auch
lokale npm-Aufrufe übernehmen aus `.npmrc` standardmäßig `audit=false`.
Installationen können einzelne Paketdateien von ihren Paketquellen abrufen.
Für lokale Abnahmen den npm-Lockfile-Scan ebenfalls mit einer aktuellen
lokalen OSV-Datenbank und `--offline` ausführen.

Die Unit-Suite enthält isolierte NotebookLM-Oberflächentests mit Playwrights
Chromium. CI installiert vor dem ersten Unit-/Check-Lauf Browser und
Systemabhängigkeiten mit `npx playwright install --with-deps chromium firefox`;
Pages verwendet dafür `npx playwright install --with-deps chromium`.
Lokal muss der passende Browser bereits installiert sein; bei Bedarf
`npx playwright install chromium` vor dem Unit-Lauf ausführen. Die KI-E2E prüfen
in CI zusätzlich Firefox. Pages baut ohne
Browser-E2E und benötigt nur Chromium für die Unit-Suite.

Vor der Installation prüft CI den ausgecheckten Index mit `node scripts/check-paths.mjs`
auf lokale Dateisystempfade. [Lokale Einrichtung](worktree-setup.md#pfadprüfung).

1. Prettier für Code, Tests und Konfiguration einschließlich YAML; Markdown ist ausgenommen.
2. Type-Aware-Oxlint; Warnungen lassen das Gate scheitern.
3. TypeScript-Typprüfung.
4. Unit-/Komponententests mit Vitest und Runner-Selbsttests.
5. Themenvalidierung: eindeutige IDs, vollständige Inhalte/Metadaten und HTTPS-Quellen. Fragenpools: grundsätzlich mindestens 25 Fragen, genau eine richtige Antwort, Erklärungen und Bindung an Themenquellen. Für ausdrücklich freigegebene Bereinigungen bestehender Pools gelten die einzelnen Mindestbestände in `src/verticals/learning-checks/validateQuestionPool.ts`; kein Pool fällt unter die fünf Fragen eines Lernchecks. Neue Pools benötigen weiterhin mindestens 25 Fragen.
6. dependency-cruiser für Importgrenzen und Zyklen einschließlich Typimporten, SWC-Syntaxprüfung statischer Modulverbindungen und Tests öffentlicher Einstiegspunkte, E2E-Ablage und Vertikalzählung.
7. Lizenzprüfung: unbekannte, GPL-, AGPL-, SSPL- und nicht quelloffene Lizenzen scheitern; LGPL/MPL brauchen dokumentierte Einzelfallfreigabe.
8. Produktionsbuild mit Prüfung der erzeugten Dateien.
9. Vollständige Browser-E2E mit `npm run --silent test:e2e`: Chromium auf Desktop und Smartphone sowie die beiden KI-E2E zusätzlich unter Firefox; unter anderem Fragenablauf, Ergebnis, Abbruch und Quellenlink-Ausfall.
10. Prüfung jedes neuen Commits: höchstens zwei fachliche Vertikalen unter `src/verticals/`, `tests/verticals/`, `e2e/verticals/`; App/Shared zählen nicht. Umbenennungen zählen alten und neuen Eigentümer.

Algorithmische Suchtests verwenden feste Vektoren, Oberflächen- und Worker-Tests
simulieren den Embedder. Echte Modelltests (`*.ai.test.ts`) laufen getrennt:
CI setzt `LERNLUCHS_AI_TESTS=1` und wählt `semanticModel.ai.test.ts` sowie
`independentSemanticQuality.ai.test.ts` unter `tests/verticals/topics/` ausdrücklich
aus. Forschungs- und Kalibrierungsläufe benötigen eigene Artefaktziele außerhalb
des Repositorys und gehören nicht zu dieser CI-Auswahl. Die Modellartefakte werden
zuvor mit `npm run prepare:ai` vorbereitet. Bekannte rote Modellprüfungen bleiben
sichtbar; grüne algorithmische Tests ersetzen keine Qualitätsabnahme.

`npm run check` umfasst Punkte 1–8; OSV-Scan, Browser-E2E und Commitgrenze separat prüfen.
Der Pages-Workflow baut mit `npm run check`, prüft den Pages-Basispfad und kontrolliert unmittelbar vor dem Upload erneut den vollständigen Inhalt von `dist/`. M4A-Dateien und Links sind ausgeschlossen. Ab 900 MB wird gewarnt, ab 1.000 MB gestoppt. Nur `dist/` wird hochgeladen. Bei Push auf `main` prüft er zusätzlich die Commitgrenze.
OSV-Scan und Browser-E2E sind keine Voraussetzung des Pages-Deploy-Jobs.

## Prüfumfang und Nachweise

- Während der Umsetzung gezielt prüfen. Vollständige lokale Pflichtsuite nach letzter produktrelevanter Änderung und vor Commit: [CI-Umfang](#derzeit-ausgeführte-ci-prüfungen) mit der nachfolgend beschriebenen lokalen Browserauswahl. Produktrelevant sind Code, Tests, Laufzeitinhalte, App-Konfiguration, Abhängigkeiten und Prüfskripte.
- Browserauswahl und Befehle stehen unter [lokalen Testaufrufen](#lokale-testaufrufe-und-ausgabe).
  Den zusätzlichen Firefox-Nachweis liefert der erfolgreiche CI-Lauf des betreffenden Commits.
- Grüne Nachweise nur bei relevanter Änderung oder unklarem Stand wiederholen. Sie gelten bis zum Commit bei eindeutigem, für die Prüfung unverändertem Stand; reine Spec-Nachweise und Archivierung entwerten sie nicht.
- Geänderte Testeingaben entwerten die betroffenen grünen Nachweise auch bei unverändertem Testcode. Dazu gehören importierte Dokumentation, Fixtures und geprüfte Konfiguration; ein Vergleich nur von Produkt- und Testdateien genügt dann nicht.
- Reine Dokumentations-/IDE-Änderungen inhaltlich passend prüfen, ohne App-E2E. Reine Dokumentationsänderungen benötigen keine Browserprüfung; der Nutzer bestätigt stattdessen die manuelle Dokumentenabnahme.
- Produktrelevante Änderungen spätestens unmittelbar vor Commit lokal im Browser prüfen. Aussagekräftigen Storyablauf vorher festlegen; Desktop-/Mobiltests decken die übrige Breite ab. Browser, Ablauf und Ergebnis in der Spec festhalten. Keine zusätzliche Dokumentenabnahme als Regelschritt für Produktstories.

## Dokumentationstests

Bei Dokumentationsänderungen `npm run --silent test:docs` ausführen und die
geänderten Dokumente inhaltlich prüfen.
Der Silent-Runner wählt `tests/documentation/`.
Diese Tests bleiben auch im vollständigen Unit-Lauf und damit in CI enthalten.

Hier liegen ausschließlich Tests mit Repository-Dokumentation als Prüfgegenstand,
derzeit der Glossartest. Tests von Code, Laufzeitinhalten, Konfiguration oder
Skriptverhalten bleiben bei ihren bisherigen Besitzern, auch wenn sie Rohtext
oder Markdown-Dateinamen verwenden. Der Testbereich ist keine fachliche Vertikale.

## Testorganisation

Unit-Tests für `X.ts` in `X.test.ts`, Komponententests für `X.tsx` in `X.test.tsx`;
E2E je Nutzerablauf/Funktion, etwa `learning-check.spec.ts`.
Vertikaltests importieren eigene Interna, Shared und gemeinsame Testhilfen,
keine andere Vertikale oder App. Fachliche Integrationstests gehören nach
`tests/app` bzw. `e2e/app` und nutzen nur öffentliche Einstiegspunkte
(`index.ts`, für UI-freie Daten/Validierung `data.ts`).
Für Typabhängigkeiten gelten die [Architekturregeln](../governance/durable-rules.md#architektur-und-änderungen).

`tests/architecture` prüft Strukturregeln und Negativbeispiele; fachliche
Datenregressionen bleiben beim Besitzer. Gemeinsame Testhilfen importieren keine
Vertikalen. Gemeinsame E2E-Hilfen liegen unter `e2e/shared/`.
Glob-Dateisuche ist für Architekturprüfungen erlaubt.

Dieselbe Anforderung über alle betreffenden Datensätze in einem Test prüfen;
verschiedene Anforderungen behalten eigene Tests. Fehler nennen Datenkennung und
verletzte Regel. Unabhängige Datensätze auch nach Fehlern weiterprüfen, etwa mit
Vitest-Soft-Assertions oder E2E-Fehlersammlung.
Vor neuen RED-Tests prüfen, ob bestehende Tests erweiterbar/verallgemeinerbar sind;
neue Tests nur für bisher nicht abgedeckte eigenständige Anforderungen.

## Lokale Testaufrufe und Ausgabe

Die Silent-Runner starten den installierten Testprozess über
`scripts/test-runner.mjs` genau einmal. `--silent` entfernt npm-Banner.
Auch `npm run check` nutzt den Runner; dessen Selbsttests gehören zur Pflichtsuite.

`test:e2e:local` wählt alle Desktop- und Mobil-Chromium-Fälle einschließlich
beider KI-E2E. Firefox läuft in der vollständigen CI-Suite mit `test:e2e`.
Für eine abweichende Browserauswahl `test:e2e` mit ausdrücklichem `--project`
verwenden; zusätzliche Projektfilter beim lokalen Aufruf ergänzen dessen Auswahl.

Für lokale Windows-Läufe auf einem Host, auf dem die Standardparallelität
bereits zu Zeitüberschreitungen geführt hat, können zwei Vitest-Worker und vier
Playwright-Worker als gemessenes Profil dienen. Die laufbezogenen Optionen
sind `VITEST_MAX_WORKERS=2` für `npm run check` und
`npm run --silent test:e2e:local -- --workers=4` für Desktop und Mobil.
Für andere Hosts die Parallelität anhand ihrer Laufzeiten und Fehler prüfen.

| Auswahl | Unit / Komponenten | E2E lokal |
| --- | --- | --- |
| Alle | `npm run --silent test:unit` | `npm run --silent test:e2e:local` |
| Vertikale | `npm run --silent test:unit -- --vertical topics` | `npm run --silent test:e2e:local -- --vertical topics` |
| Datei | `npm run --silent test:unit -- tests/verticals/topics/topics.test.ts` | `npm run --silent test:e2e:local -- e2e/verticals/topics/quick-filter.spec.ts` |
| Testname in Datei | `npm run --silent test:unit -- tests/verticals/topics/topics.test.ts -t "provides audio sources"` | `npm run --silent test:e2e -- e2e/verticals/topics/quick-filter.spec.ts --grep "filters immediately" --project=desktop-chromium` |

Gezielte Aufrufe für alle bestehenden Vertikalen:

| Vertikale | Unit / Komponenten | Vorhandene E2E-Abläufe |
| --- | --- | --- |
| Themen | `npm run --silent test:unit -- --vertical topics` | `npm run --silent test:e2e:local -- --vertical topics` |
| Hilfe | `npm run --silent test:unit -- --vertical help` | `npm run --silent test:e2e:local -- --vertical help` |
| Impressum | `npm run --silent test:unit -- --vertical imprint` | `npm run --silent test:e2e:local -- --vertical imprint` |
| Lernchecks | `npm run --silent test:unit -- --vertical learning-checks` | `npm run --silent test:e2e:local -- e2e/app/learning-check.spec.ts` |
| Lernstand | `npm run --silent test:unit -- --vertical learning-state` | `npm run --silent test:e2e:local -- e2e/app/learning-state.spec.ts` |

Lerncheck- und Lernstand-E2E prüfen die App-Komposition und bleiben unter
`e2e/app/`; dafür existieren keine eigenen E2E-Vertikalverzeichnisse.
Weitere übergreifende App-Abläufe bei entsprechendem Änderungsumfang ergänzen.

Native Filter werden weitergereicht: Dateifilter wählen Dateinamen, Namensfilter
sind reguläre Ausdrücke. Reporter und Einmallauf nicht überschreiben.
`npm test` bleibt für ausdrücklich gewünschte interaktive Watch-Sitzungen.

- Erfolg: eine Zeile mit Anzahl, Laufzeit und Exitcode; übersprungene Tests separat, ausschließlich übersprungen als `SKIP`.
- Flaky E2E: `WARN` mit Diagnose, auch nach erfolgreichen nativen Playwright-Retries. Der Runner selbst wiederholt keine Tests.
- Fehler: Diagnose, Soll/Ist, Stack, Quellstellen und Artefaktpfade vollständig erhalten. Nur erkannte Erfolgs-Fortschrittszeilen und Farbsteuerzeichen entfernen; unbekannte Ausgaben nicht abschneiden.
- Native Exitcodes erhalten. Bei Exitcode 0 ohne gültigen, nichtleeren, widerspruchsfreien Bericht: Exitcode 2. Prozessfehler bleiben Fehler trotz bestandener Einzeltests.

Jeder Lauf speichert Rohtext, stdout/stderr, JSON-Bericht und Größenmessung in
einem neuen Betriebssystem-Temp-Verzeichnis; Fehler nennen den Pfad.
`--log-dir ABSOLUTER_PFAD` erlaubt ein neues Messverzeichnis außerhalb des Repositorys.
Protokolle bleiben lokal, außerhalb von Git und externen Diensten.
Vorhandene Protokolle bei Bedarf gezielt lesen.

### Bei einem Timeout

Nur wenn ein Test-Timeout auftritt, die [Timeout-Diagnose](timeout-diagnostics.md)
lesen und den dort beschriebenen Melde- und Entscheidungsablauf anwenden.

## Änderungsnachweis

Spec, TDD und Abschluss: [Änderungs-Workflow](../changes/README.md).
