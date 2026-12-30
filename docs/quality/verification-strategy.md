# Qualitäts- und Verifikationsstrategie

## Derzeit ausgeführte CI-Prüfungen

| Pflichtprüfung | Lokal unter Windows | CI |
| --- | --- | --- |
| Pfade im Index | `node scripts/check-paths.mjs` | Vor Installation |
| Format, Lint, Typen, Unit, Inhalte, Architektur, Lizenzen, Build | `.\scripts\local.ps1 check` | `npm run check` |
| Echte KI-Modelltests | [Nur die beiden Modelltests einzeln starten](#lokale-ki-modelltests) | Gesonderter Lauf |
| Browser | `.\scripts\local.ps1 e2e` für Desktop und Mobil einschließlich KI | Zusätzlich beide KI-Fälle in Firefox |
| Sicherheit | [Lokalen OSV-Nachweis prüfen](#osv-lokal-wiederverwenden) | [Scanner und Cache](#technische-ci-ausführung) |
| Secrets im eigenen Code | [Lokal bereitgestelltes Gitleaks verwenden](#gitleaks-lokal-verwenden) | Eigener Job, Historie bei Prüfskript- oder Freigabeliste-Änderung |
| Vertikalen | `node scripts/check-vertical-scope.mjs` mit Commitbereich | Jeder neue Commit, bei Umbenennung beide Eigentümer |

## Prüfumfang und Nachweise

- Während der Umsetzung gezielt prüfen. Vollständige lokale Pflichtsuite nach letzter produktrelevanter Änderung und vor Commit: [CI-Umfang](#derzeit-ausgeführte-ci-prüfungen) mit der nachfolgend beschriebenen lokalen Browserauswahl. Produktrelevant sind Code, Tests, Laufzeitinhalte, App-Konfiguration, Abhängigkeiten und Prüfskripte.
- Browserauswahl und Befehle stehen unter [lokalen Testaufrufen](#lokale-testaufrufe-und-ausgabe).
  Den zusätzlichen Firefox-Nachweis liefert der erfolgreiche CI-Lauf des betreffenden Commits.
- Grüne Nachweise nur bei relevanter Änderung oder unklarem Stand wiederholen. Sie gelten bis zum Commit bei eindeutigem, für die Prüfung unverändertem Stand; reine Spec-Nachweise und Archivierung entwerten sie nicht.
- Geänderte Testeingaben entwerten die betroffenen grünen Nachweise auch bei unverändertem Testcode. Dazu gehören importierte Dokumentation, Fixtures und geprüfte Konfiguration; ein Vergleich nur von Produkt- und Testdateien genügt dann nicht.
- Reine Dokumentations-/IDE-Änderungen inhaltlich passend prüfen, ohne App-E2E. Reine Dokumentationsänderungen benötigen keine Browserprüfung; der Nutzer bestätigt stattdessen die manuelle Dokumentenabnahme.
- Produktrelevante Änderungen spätestens unmittelbar vor Commit lokal im Browser prüfen. Aussagekräftigen Storyablauf vorher festlegen; Desktop-/Mobiltests decken die übrige Breite ab. Browser, Ablauf und Ergebnis in der Spec festhalten. Keine zusätzliche Dokumentenabnahme als Regelschritt für Produktstories.

### OSV lokal wiederverwenden

1. Vor Download oder erneutem Scan prüfen, ob bereits ein erfolgreicher
   lokaler Offline-Scan mit aktueller npm-Datenbank vom selben Prüftag,
   gleicher Scannerversion und unveränderten Prüfoptionen vorliegt.
   Die gescannte `package-lock.json` muss nachweislich identisch sein.
   Bei einem bekannten, damals unveränderten Commitstand genügt
   `git diff --exit-code <geprüfter-Commit> -- package-lock.json`.
   Bei Exitcode 0 den Nachweis übernehmen und als wiederverwendet kennzeichnen.
2. Bei geändertem oder unklarem Stand neu prüfen. Einen vorhandenen
   vertrauenswürdigen OSV-Scanner in der CI-Version und die aktuelle öffentliche
   npm-Datenbank eines eigenen früheren Laufs auch worktreeübergreifend
   verwenden. Unter Windows zuerst unter `%LOCALAPPDATA%\Lernluchs\osv-offline`
   und in eigenen temporären OSV-Verzeichnissen nachsehen. Keine ausführbaren
   Dateien unbekannter Herkunft übernehmen. Die Aktualität anhand des
   ursprünglichen Downloads prüfen, nicht anhand des Kopierdatums.
3. Das Verzeichnis mit `osv-scalibr/npm/all.zip` direkt verwenden oder das
   Archiv unter Beibehaltung dieser Struktur in einen temporären Ordner
   außerhalb des Repositorys kopieren. Bei Kopien SHA-256 mit dem Original
   vergleichen. `OSV_SCANNER_LOCAL_DB_CACHE_DIRECTORY` für den Prozess auf
   das Verzeichnis oberhalb von `osv-scalibr` setzen. Nur bei fehlender oder
   veralteter Datenbank das öffentliche Archiv gemäß CI aktualisieren.
4. `osv-scanner scan source --offline -L package-lock.json` ausführen.
   Der Scanner muss Pakete aus der angegebenen Datei erfasst haben und mit
   Exitcode 0 abschließen. Falls die Sandbox die Erkennung der Paketliste
   verhindert, hilft das Kopieren von Scanner und Paketliste allein nicht.
   Ohne gültigen bisherigen Nachweis bleibt die Prüfung dann offen.

### Gitleaks lokal verwenden

`node scripts/check-secrets.mjs range <base> <head>` prüft nur die Commits des
Bereichs, `node scripts/check-secrets.mjs history` die gesamte Historie. Das
Skript lädt nichts herunter. Es verwendet eine bereits vorhandene Gitleaks-Datei
der freigegebenen Version; sonst bleibt die Prüfung offen und die CI bleibt die
maßgebliche Schranke.

1. In der eigenen Ablage nachsehen, etwa unter `%LOCALAPPDATA%\Lernluchs\gitleaks`,
   und die Datei gegen die veröffentlichte Prüfsummenliste der Version prüfen.
   Unter Windows die konkrete `.exe`-Datei dieser Fassung verwenden. Keine
   ausführbare Datei unbekannter Herkunft übernehmen.
2. Die Datei außerhalb des Repositorys ablegen und den Pfad nur für den Lauf
   über `LERNLUCHS_GITLEAKS` angeben.
3. Den Bereich der eigenen Commits prüfen. Werkzeugbericht und Fundmeldung sind
   geschwärzt (`--redact`); der Bericht liegt in einem temporären Verzeichnis
   außerhalb des Repositorys.

Die gesamte Historie ist die Stufe `history`. Sie läuft in CI, sobald
`scripts/check-secrets.mjs` oder `.gitleaksignore` geändert wird, sonst nur auf
ausdrücklichen Wunsch. Die Freigabeliste ändert die Prüfwirkung, deshalb prüft
ausgerechnet ihr Commit die Historie, nicht nur den eigenen Bereich. Ein Befund
bleibt ein Befund: Freigegeben wird einzeln über `.gitleaksignore` im
Repository-Stamm, je Fingerprint aus Commit, Datei, Regel und Zeile, mit
Begründung in einer eigenen Spec. Das Skript übergibt die Datei ausdrücklich;
ohne sie meldet das Werkzeug jeden Befund. Eine Freigabe für ganze Regeln oder
Dateipfade ist nicht vorgesehen. Der Prüfvermerk nennt die angewandte Liste mit
ihrer Eintragszahl.

## Dokumentationstests

Bei Dokumentationsänderungen `.\scripts\local.ps1 docs` ausführen und die
Änderungen inhaltlich prüfen. `tests/documentation/` bleibt Teil der Unit-Suite.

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

Einmalläufe immer über die Silent-Runner. Unter Windows `.\scripts\local.ps1`
mit einer Aktion verwenden. Außerhalb von Windows gilt der entsprechende npm-Aufruf.

| Aktion | npm-Aufruf |
| --- | --- |
| `unit` | `npm run --silent test:unit` |
| `docs` | `npm run --silent test:docs` |
| `e2e` | `npm run --silent test:e2e:local` |

Für Unit und E2E optional `-Vertical <name>` oder `-File <relativer/Pfad>`.
Bei npm nach `--` den Filter `--vertical <name>` oder den Dateipfad angeben.
Lernchecks und Lernstand haben E2E unter `e2e/app/learning-check.spec.ts`
und `e2e/app/learning-state.spec.ts`. Für Namensfilter oder Sonderläufe
[Node 24 einrichten](worktree-setup.md#node-24-unter-windows).

`test:e2e:local` wählt alle Desktop- und Mobil-Chromium-Fälle einschließlich
beider KI-E2E. Firefox läuft in der vollständigen CI-Suite mit `test:e2e`.
Für eine abweichende Browserauswahl `test:e2e` mit ausdrücklichem `--project`
verwenden; zusätzliche Projektfilter beim lokalen Aufruf ergänzen dessen Auswahl.
Reporter und Einmallauf beibehalten. `npm test` nur für ausdrücklich gewünschtes Watchen.
Runner-Ausgaben vollständig übernehmen. Für Fehlerdetails das genannte lokale
Rohprotokoll lesen, den Lauf dafür nicht wiederholen.

### Lokale KI-Modelltests

`check` und ungefilterte Unit-Läufe immer ohne `LERNLUCHS_AI_TESTS=1`
starten. Der Schalter aktiviert sonst auch Such- und Kalibrierungsexperimente
mit eigenen Ausgabeanforderungen. Diese gehören nicht zur Pflichtsuite.

Nach Bereitstellung der [lokalen Modellartefakte](worktree-setup.md#installation-und-lokale-dateien)
die beiden in der CI ausgewählten Dateien nacheinander prüfen. Jeden Block
in einer eigenen neuen PowerShell-Sitzung ausführen, damit die Variable
auf den jeweiligen Lauf begrenzt bleibt. Beide Exitcodes prüfen.

```powershell
$env:LERNLUCHS_AI_TESTS = "1"
.\scripts\local.ps1 unit -File tests/verticals/topics/semanticModel.ai.test.ts
```

```powershell
$env:LERNLUCHS_AI_TESTS = "1"
.\scripts\local.ps1 unit -File tests/verticals/topics/independentSemanticQuality.ai.test.ts
```

### Bei einem Timeout

Nur wenn ein Test-Timeout auftritt, die [Timeout-Diagnose](timeout-diagnostics.md)
lesen und den dort beschriebenen Melde- und Entscheidungsablauf anwenden.

## Runner-Implementierung

Die Silent-Runner starten den installierten Testprozess über
`scripts/test-runner.mjs` genau einmal. `--silent` entfernt npm-Banner.
Auch `npm run check` nutzt den Runner; dessen Selbsttests gehören zur Pflichtsuite.

- Erfolg: eine Zeile mit Anzahl, Laufzeit und Exitcode; übersprungene Tests separat, ausschließlich übersprungen als `SKIP`.
- Flaky E2E: `WARN` mit Diagnose, auch nach erfolgreichen nativen Playwright-Retries. Der Runner selbst wiederholt keine Tests.
- Fehler: Diagnose, Soll/Ist, Stack, Quellstellen und Artefaktpfade vollständig erhalten. Nur erkannte Erfolgs-Fortschrittszeilen und Farbsteuerzeichen entfernen; unbekannte Ausgaben nicht abschneiden.
- Native Exitcodes erhalten. Bei Exitcode 0 ohne gültigen, nichtleeren, widerspruchsfreien Bericht: Exitcode 2. Prozessfehler bleiben Fehler trotz bestandener Einzeltests.

Jeder Lauf speichert Rohtext, stdout/stderr, JSON-Bericht und Größenmessung in
einem neuen Betriebssystem-Temp-Verzeichnis; Fehler nennen den Pfad.
`--log-dir ABSOLUTER_PFAD` erlaubt ein neues Messverzeichnis außerhalb des Repositorys.
Protokolle bleiben lokal, außerhalb von Git und externen Diensten.
Vorhandene Protokolle bei Bedarf gezielt lesen.

## Technische CI-Ausführung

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

Der Secret-Scan läuft in einem eigenen Job parallel zur Abhängigkeitsprüfung und
gehört nicht zu `npm run check`. Das Gitleaks-Binary liegt auf der in
`scripts/check-secrets.mjs` festgelegten Version fest; das Archiv wird gegen die
veröffentlichte SHA-256 geprüft, bevor es ausgepackt und ausgeführt wird. Der Job
stellt Node in derselben Version bereit wie die übrigen CI-Jobs.
Geprüft wird der neue Commitbereich; ist `scripts/check-secrets.mjs` oder
`.gitleaksignore` geändert, prüft der Job stattdessen die gesamte Historie. Der
JSON-Bericht bleibt im temporären Verzeichnis des Runners, das Skript schreibt
seinen Prüfvermerk mit der gezählten Commitmenge, der angewandten Freigabeliste
und etwaigen Befunden geschwärzt in das Protokoll.
Befunde und technische Fehler des Werkzeugs lassen den bestehenden
Pflichtstatus `verify` ebenso scheitern wie gemeldete Schwachstellen.

Beide Workflows verwenden `npm ci --no-audit` ohne npm-Cache-Upload. Auch
lokale npm-Aufrufe übernehmen aus `.npmrc` standardmäßig `audit=false`.
Installationen können einzelne Paketdateien von ihren Paketquellen abrufen.
Browser siehe [Installation](worktree-setup.md#installation-und-lokale-dateien).

1. Prettier für Code, Tests und Konfiguration einschließlich YAML; Markdown ist ausgenommen.
2. Type-Aware-Oxlint; Warnungen lassen das Gate scheitern.
3. TypeScript-Typprüfung.
4. Unit-/Komponententests mit Vitest und Runner-Selbsttests.
5. Themenvalidierung: eindeutige IDs, vollständige Inhalte/Metadaten und HTTPS-Quellen. Fragenpools: grundsätzlich mindestens 25 Fragen, genau eine richtige Antwort, Erklärungen und Bindung an Themenquellen. Für ausdrücklich freigegebene Bereinigungen bestehender Pools gelten die einzelnen Mindestbestände in `src/verticals/learning-checks/validateQuestionPool.ts`; kein Pool fällt unter die fünf Fragen eines Lernchecks. Neue Pools benötigen weiterhin mindestens 25 Fragen.
6. dependency-cruiser für Importgrenzen und Zyklen einschließlich Typimporten, SWC-Syntaxprüfung statischer Modulverbindungen und Tests öffentlicher Einstiegspunkte, E2E-Ablage und Vertikalzählung.
7. Lizenzprüfung: unbekannte, GPL-, AGPL-, SSPL- und nicht quelloffene Lizenzen scheitern; LGPL/MPL brauchen dokumentierte Einzelfallfreigabe.
8. Produktionsbuild mit Prüfung der erzeugten Dateien.
9. Vollständige Browser-E2E mit `npm run --silent test:e2e`: Chromium auf Desktop und Smartphone sowie die beiden KI-E2E zusätzlich unter Firefox; unter anderem Fragenablauf, Ergebnis, Abbruch und Quellenlink-Ausfall.

Algorithmische Suchtests verwenden feste Vektoren, Oberflächen- und Worker-Tests
simulieren den Embedder. Echte Modelltests (`*.ai.test.ts`) laufen getrennt:
CI setzt `LERNLUCHS_AI_TESTS=1` und wählt `semanticModel.ai.test.ts` sowie
`independentSemanticQuality.ai.test.ts` unter `tests/verticals/topics/` ausdrücklich
aus. Forschungs- und Kalibrierungsläufe benötigen eigene Artefaktziele außerhalb
des Repositorys und gehören nicht zu dieser CI-Auswahl. Die Modellartefakte werden
zuvor mit `npm run prepare:ai` vorbereitet. Bekannte rote Modellprüfungen bleiben
sichtbar; grüne algorithmische Tests ersetzen keine Qualitätsabnahme.

Der Pages-Workflow baut mit `npm run check`, prüft den Pages-Basispfad und kontrolliert unmittelbar vor dem Upload erneut den vollständigen Inhalt von `dist/`. M4A-Dateien und Links sind ausgeschlossen. Ab 900 MB wird gewarnt, ab 1.000 MB gestoppt. Nur `dist/` wird hochgeladen. Bei Push auf `main` prüft er zusätzlich die Commitgrenze.
OSV-Scan und Browser-E2E sind keine Voraussetzung des Pages-Deploy-Jobs.
