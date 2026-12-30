# Secret-Scan mit Gitleaks

## Auftrag aus dem Backlog

> ## Secret-Scan mit Gitleaks
> Ein separater Secret-Scan mit Gitleaks, würde zusätzlich versehentlich eingecheckte Schlüssel oder Tokens finden.

## Ziel und Abnahme

Ein von OSV-Scan und Lizenzprüfung getrennter Prüfschritt findet zufällig
eingecheckte Schlüssel und Tokens im eigenen Code. OSV prüft Pakete, die
Lizenzprüfung prüft Lizenztexte; beide sehen nicht, was eigener Code und seine
Historie enthalten. Der neue Schritt schließt diese Lücke.

**Abnahme:**

- `node scripts/check-secrets.mjs range <base> <head>` prüft nur die Commits
  dieses Bereichs, meldet jeden Befund mit Regel, Fundort und geschwärztem
  Treffer und endet ohne Treffer mit Exitcode 0.
- `node scripts/check-secrets.mjs history` prüft die gesamte erreichbare
  Historie. CI ruft diese Stufe bei einer Änderung am Prüfskript auf.
- Ohne erreichbare Gitleaks-Datei bricht das Skript mit Begründung ab; die
  Meldung nennt die freigegebene Version und die offizielle Prüfsummenliste.
  Das Skript lädt nichts herunter und behandelt einen fehlenden Scanner nicht
  als Erfolg.
- Eine Abweichung von der freigegebenen Version 8.30.1 bricht ab.
- Ein Befund wird ohne den getroffenen Schlüsseltext gemeldet. Ein technischer
  Scannerfehler bleibt von einem Befund unterscheidbar.
- Der CI-Job `secret-scan` holt das Linux-Archiv von 8.30.1, prüft es gegen die
  veröffentlichte SHA-256, führt den Scan aus und lässt den Pflichtstatus
  `verify` bei Befund oder technischem Fehler scheitern.
- `scripts/verify-ci.mjs` verlangt den Job und vergleicht Versionspin und
  Prüfsumme im Workflow mit den Werten des Skripts.
- Dauerhaft prüft CI nur den neuen Commitbereich. Ändert ein Pull Request
  `scripts/check-secrets.mjs` selbst, prüft der Job die gesamte Historie. Da
  diese Story das Skript neu anlegt, läuft der einmalige Historienlauf hier.
- [Qualitätsstrategie](../quality/verification-strategy.md) und Backlog sind
  zum neuen Stand abgestimmt; `.\scripts\local.ps1 docs` ist grün.

## Nicht-Ziele

- Kein Pre-Commit-Hook. Der Hook läuft nur auf dem auslösenden Rechner, ist mit
  `--no-verify` umgehbar und träfe als geteilter Git-Hook alle Worktrees.
  Vorhandene Backlog-Story zu inhaltsprüfenden Hooks.
- Keine `.gitleaks.toml`. Der Arbeitsbaum enthält keine Secret-Muster; eine
  Freigabeliste würde erst nach einem echten Befund mit Begründung angelegt.
- Keine npm-Abhängigkeit, kein Download durch Projektcode, keine Änderung an
  `package-lock.json`, keine GitHub Action fremder Herkunft.
- Die SAST-/Semgrep-Story bleibt getrennt.

## Vom Entwickler festgelegte Umfangsentscheidungen

- Laufort: CI-Job und lokales Prüfskript, kein Pre-Commit-Hook.
- Bereitstellung: piniertes Release-Binary mit SHA-256-Prüfung, analog dem
  bestehenden OSV-Scanner.
- Scan-Tiefe: gesamte Historie einmalig in dieser Story, danach nur der neue
  Diff.
- Kein Download auf der Entwicklermaschine, wenn das Werkzeug schon lokal
  verfügbar ist. Suchlauf in `.cache`-Runtimes, npm-/pnpm-Cache, scoop,
  Chocolatey, Program Files, `.codex` und App Data ergab keinen Bestand
  (2026-12-30). Der Historien-Nachweis läuft deshalb über CI.

## Freigegebene neue Abhängigkeit

Gitleaks 8.30.1, freigegeben als reines Prüfwerkzeug, nicht als Paket des
Anwendungs- oder Entwicklungsbaums.

- Nutzen: findet eingecheckte Schlüssel und Tokens in Commit-Patches; ergänzt
  OSV (Pakete) und Lizenzprüfung (Lizenztexte) um den eigenen Code.
- Wartung: Release 8.30.1 vom 21.03.2026, Repository am 09.12.2026 zuletzt
  geändert, nicht archiviert, rund 32.000 Sterne.
- Lizenz: MIT. Wirksam wird sie nur für das externe Werkzeug; der
  npm-Lizenzprüfung entsteht kein neuer Eintrag.
- Datenschutz: keine Konten, keine Registrierung, keine fremde Action. Die
  README des Werkzeugs dokumentiert weder Telemetrie noch das Hochladen von
  Befunden. Der JSON-Bericht liegt im temporären Verzeichnis außerhalb des
  Repositorys und wird nicht hochgeladen.
- Sicherheitslage: Download ausschließlich von den offiziellen
  GitHub-Releases, Version piniert, Archiv gegen die veröffentlichte SHA-256
  geprüft. Der Projektcode lädt nichts herunter.

## Vertikalen

Keine fachliche Vertikale betroffen. Geändert werden ein Prüfskript mit seinem
Test, der CI-Workflow, `scripts/verify-ci.mjs`, die Qualitätsstrategie und das
Backlog. App und Shared bleiben unverändert.

## Risiken

- Die Historie könnte Befunde enthalten, die im Arbeitsbaum nicht sichtbar
  sind. Der Mustervergleich über 298 Commits und 445 getrackte Dateien fand am
  2026-12-30 keine typischen Muster (`sk-…`, `AKIA…`, `ghp_…`, private Schlüssel,
  `AIza…`, Passwortzuweisungen). Findet der CI-Historienlauf trotzdem etwas,
  wird es gemeldet und nicht über eine Freigabeliste freigeschaltet.
- Gitleaks meldet Befunde und technische Fehler mit demselben Exitcode 1.
  Das Skript unterscheidet beide über den JSON-Bericht.
- Verhalten und Laufzeit des Historienlaufs bei großen Binäranteilen in der
  Historie sind nicht vorab gemessen. Dauer und Ergebnis des CI-Laufs werden in
  dieser Spec festgehalten; eine Größenbegrenzung gibt es nur nachgewiesen und
  begründet, nicht vorsorglich.
- Der Versionsvergleich verlässt sich auf die Ausgabe von `gitleaks version`.
  Die README beschreibt für diesen Befehl weder Aktualitätsprüfung noch
  Netzwerknutzung; der CI-Lauf zeigt, ob die Ausgabe tragfähig ist.

## Nachweise

| Teil-Feature | RED | GREEN |
| --- | --- | --- |
| Bereichs-Scan mit Befund, Versionssperre und fehlendem Scanner | `.\scripts\local.ps1 unit -File scripts/check-secrets.test.mjs` vor der Implementierung: `Cannot find module './check-secrets.mjs'`, Exitcode 1. | Erster Grünlauf 11 bestanden, Exitcode 0. Nach dem Review auf 16 Tests erweitert: 16 bestanden, 0,86 s, Exitcode 0. |
| CI-Job `secret-scan` als Pflicht für `verify` | `node scripts/verify-ci.mjs` vor dem Workflow: `CI is missing required check: needs: [dependency-security, secret-scan]`, Exitcode 1. | `node scripts/verify-ci.mjs` Exitcode 0, auch nach der Umstellung auf Scope-Auswahl und Node-Pin im Job. |
| Dokumentation der neuen Pflichtprüfung | `.\scripts\local.ps1 docs` vor der Dokuänderung grün genommen, Rückfall nicht erneut erzeugt; die neue Pflichtprüfung war vorher nicht beschrieben. | `.\scripts\local.ps1 docs`: 1 bestanden, 1,45 s, Exitcode 0. |

Gemessene Aufrufe des fertigen Skripts (`$LASTEXITCODE` unter PowerShell):
ohne Stufe 2, unbekannte Stufe `everything` 2, `history` mit Commitangabe 2,
`range` mit in diesem Arbeitsbaum fehlendem Commit 1, `history` ohne
erreichbares Binary 1. Die Fehlermeldungen nennen Grund, freigegebene Version
und Prüfsummenliste; ein Download fand nicht statt.

**Review nach letztem GREEN**

Fokussiertes Subagentenreview nach dem letzten GREEN über den vollständigen
Änderungsumfang: 12 Befunde, keine Nebeneffekte (das Review hat selbst keine
Prüfungen ausgeführt). Übernommen:

- P1-1: `history` war an keiner Stelle verdrahtet, die Historienabnahme damit
  unerreichbar. Der CI-Job wählt das Scope jetzt über die Änderung an
  `scripts/check-secrets.mjs` (Entscheidung des Entwicklers).
- P1-2: Der Erfolg meldete „keine Befunde" ohne Beleg geprüfter Commits und CI
  verwarf die Skriptausgabe. Das Skript zählt jetzt `git rev-list --count` und
  nennt die Zahl im Prüfvermerk; CI schreibt die Ausgabe auch im Erfolgsfall
  ins Protokoll.
- P1-3: Die Auswertung las `ruleId`, `file` und `line`. Der veröffentlichte
  Bericht liefert PascalCase (`RuleID`, `File`, `StartLine`, `Commit`,
  `Match`); ausgewertet wird PascalCase mit camelCase-Rückfall, getestet mit
  dem offiziellen Schema.
- P2-4: Platzhalter in dieser Spec. Nachweise sind jetzt ausgefüllt.
- P2-5: Fehlgeschlagene Läufe ohne lesbaren Bericht konnten Befunde verdecken.
  Der Bericht entscheidet jetzt zwischen Befund, fehlendem Befund und
  unlesbarem Bericht; die Werkzeugausgabe wird gekürzt übergeben.
- P2-6: Testlücken. Der Test-Harness erfasst `options` (Prüfung des
  Arbeitsverzeichnisses), dazu Fälle für Befund bei Exitcode 0, unlesbaren
  Bericht, `history` mit Commitangabe und abweichende Version; temporäre
  Verzeichnisse werden aufgeräumt.
- P2-7: `maxBuffer` der Scanner-Ausgabe war unbegrenzt klein, die
  Fehlerbehandlung sah nur `ENOENT` und ließ einen Lese- oder
  Berechtigungsfehler als Versionsproblem erscheinen. Jetzt 32 MiB und eine
  gemeinsame Deutung aller Spawn-Fehler mit Fehlercode.
- P2-8: Dateiname und Prüfsumme des Archivs standen dreimal. `verify-ci.mjs`
  bezieht beides aus `GITLEAKS_LINUX_ASSET` und prüft zusätzlich die
  Scope-Auswahl und das Protokoll im Job.
- P3-9: Der Job nutzte das vorinstallierte Node des Runners; jetzt
  `actions/setup-node` mit derselben Version wie die übrigen Jobs.
- P3-10: Fehlende Grundlage nach erstem Push oder Force-Push wurde nicht
  eingeordnet; die Meldung nennt jetzt beide Fälle und verweist auf die
  Historie.
- P3-11: Doku-Nachziehen: `.exe`-Hinweis für Windows und die ungeprüften
  Werkzeugannahmen sind jetzt benannt.
- P3-12: Die Fehlarausgabe lief auf stdout; Erfolg geht an stdout, alles
  andere an stderr.

Begründet nicht übernommen: die Längen- und Namensgebungsrefactorings aus
P3-12 (die Funktionen bilden die Prüfschritte in Aufrufreihenfolge ab, ein
Umbau hätte ohne neuen Nachweiswert nur Bewegung erzeugt); der Test auf das
npm-Skript in `package.json` (sichert den dokumentierten lokalen Einstieg);
der Vorschlag, die TruffleHog-Erwähnung in der Brainstorm-Liste des Backlogs zu
streichen (eigener ungeordneter Eintrag, nicht Teil dieser Story); eine
Freigabeliste und die Aufnahme in `npm run check` (beides Nicht-Ziele).

**Abschlussprüfungen**

- `.\scripts\local.ps1 check` mit `VITEST_MAX_WORKERS=2`: Exitcode 0. Format,
  Type-Aware-Lint mit 0 Warnungen, Typprüfung, 12 Runner-Selbsttests, 432
  Unit-/Komponententests (153,16 s), 47 Inhaltsprüfungen (4,53 s), 4
  Vertikalgrenztests, Architektur und statische Modulverbindungen, Lizenzen,
  Produktionsbuild.
- `node scripts/check-paths.mjs`: Exitcode 0. `git diff --check`: leer.
- Lokale E2E mit vier Workern: 133 bestanden, 1 übersprungen, 138,03 s,
  Exitcode 0.
- Echte Modelltests: beide vorgeschriebenen Dateien einzeln mit
  `LERNLUCHS_AI_TESTS=1`: 41 bestanden (17,13 s) und 1 bestanden (16,69 s),
  je Exitcode 0. Zusammen 42 bestanden.
- `.\scripts\local.ps1 docs`: 1 bestanden, Exitcode 0.
- OSV lokal wiederverwendet: vorhandener gescannter Scanner 2.7.1 aus
  `%LOCALAPPDATA%\Lernluchs\osv-offline` mit der öffentlichen npm-Datenbank
  vom Prüftag 30.12.2026 aus einem eigenen früheren Lauf
  (`OSV_SCANNER_LOCAL_DB_CACHE_DIRECTORY` auf dessen Verzeichnis):
  `scan source --offline -L package-lock.json` meldet 253 Pakete,
  „No issues found", Exitcode 0. `git diff --exit-code 201ce96 --
  package-lock.json` meldet 0, die gescannte Paketliste ist unverändert.
  Kein Download für diesen Nachweis.
- `actionlint` ist lokal nicht verfügbar. Der Workflow ist mit Prettier
  formatiert und durch `scripts/verify-ci.mjs` auf die verlangten Schritte
  geprüft; die syntaktische Abnahme liefert der CI-Lauf.

**Offene Werkzeugannahmen**

Lokal steht kein Gitleaks-Binary zur Verfügung und darf nicht geladen werden.
Das Skript ist deshalb gegen eine eingespielte Fake-Ausführung getestet; die
Ausgabe des echten Werkzeugs 8.30.1 bleibt unbestätigt für: das Berichtschema je
Fassung, die Wirkung von `--redact` auf den JSON-Bericht, die Semantik von
`--log-opts` innerhalb `gitleaks git` und die Schreibweise von
`gitleaks version`. Der CI-Lauf dieser Story prüft alle vier Punkte; eine
Abweichung wird korrigiert, nicht durch eine Freigabeliste umgangen.

**Ausstehende Nachweise**

- Mustervergleich im Arbeitsbaum als Voruntersuchung: durchgeführt am
  2026-12-30, keine Treffer. Kein Scan mit Gitleaks, weil lokal kein Binary
  vorliegt und keiner heruntergeladen werden soll.
- Der erste CI-Lauf steht noch aus. Er liefert den einzigen Nachweis für den
  echten Aufruf von Gitleaks 8.30.1: Bereichs-Scan, Historienlauf wegen der
  neuen Prüfskriptdatei, Berichtschema, Wirkung von `--redact` im
  JSON-Bericht, Ausgabe von `gitleaks version` und Dauer des Historienlaufs.
  Das Ergebnis meldet Codex dem Entwickler; braucht die Abweichung eine
  Korrektur, erhält die Korrektur eine eigene Spec, weil archivierte Specs
  unverändert bleiben.
- Manuelle Abnahme am 30.12.2026 erfolgt.
