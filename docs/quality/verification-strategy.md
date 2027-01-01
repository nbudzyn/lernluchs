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

- [Prüfungen auswählen](../../.agents/skills/plan-verification/SKILL.md). Nach letzter produktrelevanter Änderung und vor Commit die vollständige lokale Pflichtsuite belegen. Es gilt der [CI-Umfang](#derzeit-ausgeführte-ci-prüfungen) mit lokaler Browserauswahl für Code, Tests, Laufzeitinhalte, App-Konfiguration, Abhängigkeiten und Prüfskripte.
- Browserauswahl und Befehle stehen unter [lokalen Testaufrufen](#lokale-testaufrufe-und-ausgabe).
  Den zusätzlichen Firefox-Nachweis liefert der erfolgreiche CI-Lauf des betreffenden Commits.
- Reine Spec-Nachweise und Archivierung entwerten grüne Ergebnisse bis zum Commit nicht, sofern keine Testeingaben betroffen sind.
- Reine Dokumentations-/IDE-Änderungen inhaltlich ohne App-E2E prüfen. Bei reiner Dokumentation ersetzt die manuelle Dokumentenabnahme durch den Nutzer die Browserprüfung.
- Produktrelevante Änderungen spätestens unmittelbar vor Commit lokal im Browser prüfen. Aussagekräftigen Storyablauf vorher festlegen; Desktop-/Mobiltests decken die übrige Breite ab. Browser, Ablauf und Ergebnis in der Spec festhalten. Keine zusätzliche Dokumentenabnahme als Regelschritt für Produktstories.

### OSV lokal wiederverwenden

[OSV offline](../../.agents/skills/scan-npm-dependencies-with-osv/SKILL.md) anwenden.
Unter Windows zuerst `%LOCALAPPDATA%\Lernluchs\osv-offline` und eigene temporäre OSV-Ordner prüfen.
Bei blockierter Paketerkennung bleibt der Nachweis ohne gültiges Vorresultat offen.

### Gitleaks lokal verwenden

[Git-Scan](../../.agents/skills/scan-git-secrets-with-gitleaks/SKILL.md) über
`node scripts/check-secrets.mjs range <base> <head>` für eigene Commits.
Geprüfte EXE in CI-Version etwa aus `%LOCALAPPDATA%\Lernluchs\gitleaks`
prozesslokal über `LERNLUCHS_GITLEAKS` angeben. Kein Download durch das Skript.
Fehlt sie, lokale Prüfung offenlassen. CI bleibt verbindlich.
`history` bei Änderungen an Prüfskript oder `.gitleaksignore`, sonst nur auf Wunsch.
Einzelfreigaben in eigener Spec begründen.

## Dokumentationstests

Bei Dokumentationsänderungen `.\scripts\local.ps1 docs` ausführen und die
Änderungen inhaltlich prüfen. `tests/documentation/` bleibt Teil der Unit-Suite.

Hier liegen ausschließlich Tests mit Repository-Dokumentation als Prüfgegenstand,
derzeit der Glossartest. Tests von Code, Laufzeitinhalten, Konfiguration oder
Skriptverhalten bleiben bei ihren bisherigen Besitzern, auch wenn sie Rohtext
oder Markdown-Dateinamen verwenden. Der Testbereich ist keine fachliche Vertikale.

## Testorganisation

[Regressionstests zuschneiden](../../.agents/skills/design-regression-tests/SKILL.md).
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

Für unabhängige Fälle z. B. Vitest-Soft-Assertions oder E2E-Fehlersammlung nutzen.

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

[Silent-Runner](../../.agents/skills/run-silent-vitest-playwright-tests/SKILL.md)
über `scripts/test-runner.mjs` auch bei `npm run check`. Selbsttests sind Pflicht.
`--silent` entfernt npm-Banner. Pro Lauf auch Größenmessung speichern.
`--log-dir ABSOLUTER_PFAD` wählt einen neuen externen Ordner. Fehler nennen
den Pfad. Rohdaten lokal außerhalb von Git und externen Diensten halten.

## Technische CI-Ausführung

- PR und Push auf `main`, kein Zeitplan. [OSV](../../.agents/skills/scan-npm-dependencies-with-osv/SKILL.md) vor Checkout mit Tagescache (Europe/Berlin) nur für das geprüfte öffentliche npm-Archiv. Parallele Erstläufe und getrennte Branch-Caches können mehrfach laden. Versionierter Linux-Scanner mit SHA-256, Scan lokal auf Runner.
- [Gitleaks](../../.agents/skills/scan-git-secrets-with-gitleaks/SKILL.md) parallel außerhalb von `npm run check`, Version aus `scripts/check-secrets.mjs`, Archiv per SHA-256 prüfen. Gleiche Node-Version, neuer Commitbereich bzw. Historie wie oben. Geschwärzter Prüfvermerk mit Commitanzahl und Freigabeliste.
- Beide Berichte bleiben temporär. Funde und technische Fehler blockieren `verify`.
- Beide Workflows verwenden `npm ci --no-audit` ohne npm-Cache-Upload. Lokal `audit=false` per `.npmrc`. Paketquellen bleiben erreichbar. [Browserinstallation](worktree-setup.md#installation-und-lokale-dateien).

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
