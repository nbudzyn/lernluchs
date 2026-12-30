# Secret-Scan-Befunde aus Test-Fixtures freigeben

## Auftrag

Der erste CI-Lauf von [0133](../implemented/0133-secret-scan-gitleaks.md) meldet
zwei Befunde. Auszugehen ist von dem gemeldeten Ergebnis:

```
Secret-Scan (history, 299 Commit(s) gezählt): 2 Befund/Befunde.
- generic-api-key: scripts/check-secrets.test.mjs:189 in Commit a10bb58c5872, Treffer secr…
- generic-api-key: scripts/check-secrets.test.mjs:241 in Commit a10bb58c5872, Treffer apiK…
```

Beide Stellen sind fingierte Werte im Test des Prüfskripts, kein echter
Schlüssel. Der Befund hängt am Commit `a10bb58`, weil `gitleaks git`
Commit-Patches prüft. Er kehrt zurück, sobald die gesamte Historie erneut
geprüft wird.

## Ziel und Abnahme

Die Dauerregel „Historie bei Änderung am Prüfskript" bleibt grün, ohne dass
Prüfwirkung verloren geht.

- Der Bereichs-Scan eines neuen Commits bleibt unabhängig von dieser Freigabe
  wirksam: ein echter Schlüssel in einem neuen Commit scheitert weiterhin.
- Der Historienlauf meldet die beiden Fixture-Befunde nicht mehr, alle übrigen
  Befunde weiterhin.
- Die Freigabe liegt im Repository, ist auf die beiden Fingerprints begrenzt
  und begründet. Kein pauschales Freischalten einer Regel, eines Pfades oder
  einer Datei.
- Der Quelltext des Tests enthält keine Zeichenkette mehr, die wie ein
  echtes Credential aussieht. Die Testaussage bleibt unverändert erhalten.
- Die Fundmeldung gibt den vom Werkzeug geschwärzten Treffer lesbar aus,
  statt vier Zeichen eines vor der Schwärzung stehenden Schlüsselwortes.
  Was das Werkzeug in derselben Zeile ungeschwärzt lässt, bleibt geschützt.
- Der Prüfvermerk nennt die angewandte Freigabeliste mit ihrer Eintragszahl.
  Ein Lauf mit Freigaben ist davon im Protokoll von einem Lauf ohne Freigaben
  zu unterscheiden.
- Ein Commit, der nur `.gitleaksignore` ändert, prüft die gesamte Historie. Die
  Freigabevalidierung darf nicht dem Bereichs-Scan überlassen bleiben, auf den
  die Freigabe selbst schon wirkt.
- `.\scripts\local.ps1 check`, Dokumentationstest und die Prüfung des
  Workflows sind grün; `.\scripts\local.ps1 docs` ist grün.

## Nicht-Ziele

- Keine umgeschriebene Historie. `a10bb58` ist die Spitze von `main`; eine
  Korrektur dort erfordert `--force` auf `main`, was der
  [Worktree-Ablauf](../../quality/worktrees.md) ausschließt. Der alte Commit
  bleibt außerdem über CI-Lauf, Pages-Deploy und Caches referenziert.
- Keine Ausweitung auf ganze Regeln, Dateipfade oder Mustervorlagen.
- Keine Änderung an Version oder Prüfsumme des Werkzeugs.

## Vom Entwickler festgelegte Umfangsentscheidungen

- Freigabeliste statt Historienumtragung, nachdem die Umtragung als nicht
  vertretbar geprüft war (Force-Push auf `main`).
- Einmaliger Download des Windows-Binaries 8.30.1 für den lokalen Nachweis,
  außerhalb des Repositorys in `%LOCALAPPDATA%\Lernluchs\gitleaks`, geprüft
  gegen die veröffentlichte Prüfsummenliste. Damit ersetzt diese Spec die
  frühere Annahme aus 0133, der Historienlauf sei nur über CI belegbar.

## Freigegebene Werkzeuge und Dateien

- `.gitleaksignore` im Repository: zwei Fingerprint-Zeilen für genau die beiden
  Fixture-Befunde, darüber Kommentare mit Grund und Spec-Verweis. Die
  Standardregeln des Werkzeugs bleiben unverändert aktiv. Der Verweis nennt die
  Spec-Nummer statt eines Pfades, damit ihn die Archivierung nicht entwertet.
- `scripts/check-secrets.mjs` übergibt die Datei ausdrücklich über
  `--gitleaks-ignore-path`, wenn sie im geprüften Arbeitsbaum liegt. Die
  Wirkung hängt dann nicht an der stillen Suche des Werkzeugs; ohne die Datei
  meldet das Werkzeug jeden Befund. Gesucht wird die Datei im
  Repository-Stamm (`git rev-parse --show-toplevel`), nicht im Aufrufordner -
  sonst meldet ein Lauf aus einem Unterordner Befunde, für die es die Freigabe
  schon gibt. Der Scan selbst bleibt beim Aufrufverzeichnis.
- `.github/workflows/ci.yml`: die Bereichsauswahl prüft zusätzlich
  `.gitleaksignore` und schaltet bei dessen Änderung auf die Historiestufe um.
  `scripts/verify-ci.mjs` verlangt den Dateipfad in derselben Bedingung, damit
  die Steuerung nicht unbemerkt verschwindet.
- Kein `.gitleaks.toml`. Der erste Versuch mit `[[allowlists]]` und
  `fingerprints` lehnte Gitleaks 8.30.1 ab: eine Allowlist verlangt `commits`,
  `paths`, `regexes` oder `stopwords`. Die Fingerprint-Datei ist der
  vorgesehene Weg für einen einzeln freigegebenen Befund.

## Vertikalen

Keine fachliche Vertikale. Geändert werden ein Prüfskript mit seinem Test, eine
Konfigurationsdatei des Prüfs, die Qualitätsstrategie und diese Spec.

## Review

Ein Reviewer mit eigenem Kontext prüfte den Stand seit `a10bb58` (Diff, beide
neuen Dateien, die genannten Kontextdateien) nur lesend. Acht Befunde, kein
Priorität-1-Befund. Alle sind übernommen.

| Befund | Entscheidung |
| --- | --- |
| P2-1: `.gitleaksignore` war unversioniert; ohne sie fände der nächste CI-Lauf keine Freigabeliste und meldete beide Befunde erneut. | Übernommen. Die Datei geht in denselben Commit wie die Archivierung. Nach dem Commit geprüft mit `git ls-files .gitleaksignore`. |
| P2-2: Der neue Testinhalt war noch nie gescannt; `gitleaks git` prüft Patches, nicht den Arbeitsbaum. | Übernommen als Nachweislücke, vor dem Commit gemessen - siehe „Vor dem Commit gescannt". |
| P2-3: Eine Änderung nur an `.gitleaksignore` löste keinen Historienlauf aus. Die Freigabe hätte sich in dem Lauf selbst gedeckt, der sie prüfen müsste. | Übernommen: die Bereichsauswahl in `ci.yml` prüft zusätzlich `.gitleaksignore`; `scripts/verify-ci.mjs` verlangt den Pfad. Grenze bleibt: Die Historiestufe belegt, dass außer den Freigaben nichts in der Historie liegt - ungenutzte oder zu breite Einträge meldet Gitleaks nicht. |
| P3-1: Bei erkannter Schwärzung gab die Meldung die ganze Zeile aus. Ein zweiter, von dieser Regel nicht erfasster Wert derselben Zeile stünde ungeschwärzt im Protokoll. | Übernommen: wörtliche Texte ohne Schwärzungszeichen werden ersetzt. Neue Prüfung mit zwei Werten in einer Zeile. |
| P3-2: Die Freigabeliste wurde nur im Aufrufordner gesucht. | Übernommen: Suche im Repository-Stamm, Scan bleibt beim Aufrufordner. Neue Prüfung aus einem Unterordner. |
| P3-3: Der Spec-Verweis im Kommentar der Freigabeliste wäre mit der Archivierung ein toter Pfad. | Übernommen: Der Kommentar nennt Spec-Nummer und Titel statt eines Pfades. |
| P3-4: Erfolgs- und Befundmeldung nannten die angewandte Freigabeliste nicht. | Übernommen: der Prüfvermerk nennt Liste und Eintragszahl. |
| P3-5: Markierungskonstante als Zahl im Code, doppelte Kürzungslogik, fehlende Prüfungen für Bereichs-Scan mit Freigabeliste und den Exitcode des geschwärzten Falls. | Übernommen: Konstante `REDACTION_MARKER`, gemeinsame Kürzung, beide Prüfungen ergänzt. Die doppelte Kürzung ist die zweite Wiederholung und damit nach `docs/quality/code-review.md` noch kein Pflichtrefactoring; sie fiel hier ohnehin zusammen mit P3-1 weg. |

Der Reviewer wies außerdem darauf hin, dass die Qualitätsstrategie die Klausel
„sonst nur auf ausdrücklichen Wunsch" für die Historiestufe verloren hatte. Das
war die Entscheidung aus 0133 und ist wieder ergänzt.

## Risiken

- Eine Freigabeliste kann echte Befunde verdecken. Begrenzt wird das durch den
  Fingerprint, der Commit, Datei, Regel und Zeile zusammen bindet; ein
  anderer Fundort derselben Regel bleibt gemeldet.
- Die Fingerprint-Form ist werkzeugabhängig (`Commit:Datei:Regel:Zeile`).
  Änderte Gitleaks das Format, fielen die Einträge wirkungslos ab und der
  Historienlauf würde erneut melden - sichtbar, nicht stillschweigend.
- Der lokal ausgeführte Historienlauf prüft denselben Arbeitsbaum wie CI, aber
  auf Windows. Plattformunterschiede des Werkzeugs sind nicht ausgeschlossen.

## Nachweise

| Teil-Feature | RED | GREEN |
| --- | --- | --- |
| Fixture-Freigabe im Historienlauf | Echter Gitleaks 8.30.1, lokal geprüft: `node scripts\check-secrets.mjs history` meldet 2 Befunde in `scripts/check-secrets.test.mjs` (Zeilen 189 und 241, Commit `a10bb58c5872`), Exitcode 1. 2026-12-30. | Derselbe Lauf mit `.gitleaksignore`: `Secret-Scan (history, 299 Commit(s) gezählt): keine Befunde.`, Exitcode 0. |
| Ausdrückliche Fingerprint-Übergabe | `.\scripts\local.ps1 unit -File scripts/check-secrets.test.mjs` vor der Umsetzung: 17 bestanden, 2 fehlgeschlagen, Exitcode 1 - die Prüfung verlangte den Dateipfad, erhalten: `git`. | Derselbe Lauf nach der Umsetzung: 19 bestanden, 0,89 s, Exitcode 0. Nach der Reviewrunde mit den Prüfungen aus dem Review: 22 bestanden, 5,49 s, Exitcode 0. |
| Lesbare Fundmeldung bei geschwärztem Bericht | Aus dem CI-Bericht: der Bericht enthält `Match: "secret = \"REDACTED\""` und `Secret: "REDACTED"`, die Meldung gab davon nur `secr…` wieder; die neue Prüfung schlug mit `Treffer zugr…` fehl. | Im Gegentest unten meldet das echte Werkzeug `Treffer openaiKey = "REDACTED"`. |

**Gegentest der Freigabe**

In einem kurzlebigen Repository außerhalb des Projektbaums, mit kopierter
`.gitleaksignore` und demselben Binary:

- `history` über zwei Commits meldet den im zweiten Commit eingefügten
  Schlüsseltreffer: `generic-api-key: src/config.ts:1 in Commit ee863c17fbb8`,
  Exitcode 1. Die Freigabe der beiden anderen Fingerprints dämpft ihn nicht.
- `range <erster>..<zweiter>` desselben Repositories meldet denselben Fund bei
  1 gezählten Commit, Exitcode 1. Der Bereichs-Scan wirkt also mit dem echten
  Werkzeug über `--log-opts`.
- `range <erster>..<erster>` meldet `0 Commit(s) gezählt): keine Befunde`,
  Exitcode 0. Ein leerer Bereich bleibt als solcher lesbar.
- Das Testrepository und seine Berichte sind anschließend entfernt.

**Neuer Testinhalt vor dem Commit gescannt**

`gitleaks git` prüft Commit-Patches, nicht den Arbeitsbaum. Der geänderte Test
wäre also erstmals im CI-Lauf selbst gelesen worden, und die beiden Freigaben
gelten nur für `a10bb58`. Deshalb ist der neue Inhalt vor dem Commit mit dem
freigegebenen Binary gemessen (2026-12-30), in einem kurzlebigen Repository
außerhalb des Projektbaums mit einem Commit und ohne kopierte Freigabeliste:

- `scripts/check-secrets.test.mjs` im Stand dieses Commits:
  `Secret-Scan (history, 1 Commit(s) gezählt): keine Befunde.`, Exitcode 0.
  Der neue Commit braucht also keine eigene Freigabe.
- Eine Sonde mit vier Zeilen klärt die Ursache der beiden CI-Befunde: ein
  ausgeschriebener Wert wird gemeldet
  (`generic-api-key: scripts/check-secrets.test.mjs:9 in Commit 179f500648a6`,
  Exitcode 1), dieselben Zeilen mit zur Laufzeit zusammengesetztem Wert dagegen
  nicht - auch nicht die Zeile, die das Regelwort behielt. Die Regel meldet die
  Wertform, nicht das Schlüsselwort allein. Das bestätigt die gewählte
  Fixture-Bauweise und schließt aus, dass der nächste Commit nur wegen eines
  Schlüsselwortes meldet.
- Die Testzeile, die das Regelwort noch nannte, ist trotzdem auf einen neutralen
  Namen umgestellt: keine Prüfung hängt an dem Wort, und der Quelltext soll
  erst gar nicht in Frage kommen.
- Sonde und Testrepository sind entfernt.

**Gegentest der neuen Prüfungen**

Belegt, dass die aus dem Review ergänzten Prüfungen und Steuern wirklich wirken:

- Mit der Ersetzung ungeschwärzter Werte im Prüfskript ausgesetzt schlägt genau
  die neue Prüfung „masks the values that the scanner left unredacted in the
  same line" fehl; mit ihr sind alle 22 Prüfungen grün.
- Ohne `.gitleaksignore` in der Bereichsauswahl des Workflows wirft
  `node scripts/verify-ci.mjs` und endet mit Exitcode 1; mit dem Pfad endet er
  mit 0. Die Steuerung ist also im Vertragsprüfstein verankert.

**Werkzeugschnittstelle**

Das geprüfte Binary klärt vier Annahmen aus 0133: `gitleaks version` schreibt
`8.30.1`; der Bericht nutzt PascalCase; `--redact` schwärzt auch im Bericht; und
der Konfigurationsschalter heißt `--config` - `--config-path` kennt 8.30.1
nicht. `[[allowlists]]` mit `fingerprints` lehnt es ab, eine Allowlist verlangt
`commits`, `paths`, `regexes` oder `stopwords`; die Fingerprint-Datei ist der
vorgesehene Weg. Der Historienlauf braucht 4,34 s bei 9,84 MB Scanvolumen.

Dabei meldet das Werkzeug 308 geprüfte Commits, während
`git rev-list --count HEAD` 299 zählt (alle Refs lokal: 313). Das Skript benennt
die von `HEAD` erreichbare Menge, das Werkzeug läuft über mehrere Refs und
prüft damit mehr, nicht weniger.

**Abschlussprüfungen**

Nach der Reviewrunde, im gleichen Stand wie dieser Commit:

- `.\scripts\local.ps1 check` mit `VITEST_MAX_WORKERS=2`: Exitcode 0. Format,
  Type-Aware-Lint mit 0 Warnungen, Typprüfung, 12 Runner-Selbsttests, 438
  Unit-/Komponententests (126,83 s), 47 Inhaltsprüfungen (4,00 s), 4
  Vertikalgrenztests, Architektur und statische Modulverbindungen, Lizenzen,
  Produktionsbuild.
- Lokale E2E mit vier Workern: 133 bestanden, 1 übersprungen, 140,10 s,
  Exitcode 0. Echte Modelltests getrennt: 41 bestanden (16,73 s) und 1
  bestanden (18,77 s), je Exitcode 0.
- `.\scripts\local.ps1 docs`: 1 bestanden, Exitcode 0.
  `node scripts/verify-ci.mjs`, `node scripts/check-paths.mjs`: je Exitcode 0.
  `git diff --check`: leer. Prettier über die geänderten Dateien: unverändert.
- Echter Gitleaks 8.30.1 im Repository: `history` meldet
  `Secret-Scan (history, 299 Commit(s) gezählt): keine Befunde.` mit
  `Freigabeliste: 2 Eintrag/Einträge aus …\.gitleaksignore`, Exitcode 0.
  `range 201ce96 HEAD` meldet dasselbe bei 1 gezählten Commit, Exitcode 0. Die
  Freigabeliste ist also im Bereichs-Scan wie im Historienlauf wirksam und im
  Protokoll ablesbar.
- Vor dem Push auf den endgültigen Stand gebracht: `origin/main` war um zwei
  Commits weitergeläufen, die ausschließlich `docs/product/story-backlog.md`
  ändern (`1999c19`, `8efbef7`). Dieser Commit ist konfliktfrei darauf gesetzt,
  `check` erneut mit Exitcode 0 (438 Unit-/Komponententests in 113,44 s, 47
  Inhaltsprüfungen in 3,50 s), `docs`, `verify-ci.mjs` und `check-paths.mjs` je
  Exitcode 0, `git diff --check` leer. Derselbe Historienlauf meldet nun
  `302 Commit(s) gezählt`, weiterhin keine Befunde und mit derselben
  Freigabeliste; `range 8efbef7 HEAD` meldet 1 gezählten Commit, keine Befunde,
  Exitcode 0.
- OSV lokal wiederverwendet: Scanner 2.7.1 mit npm-Datenbank vom Prüftag
  30.12.2026, `scan source --offline -L package-lock.json` meldet 253 Pakete,
  „No issues found", Exitcode 0; `git diff --exit-code 201ce96 --
  package-lock.json` meldet 0. Der Abhängigkeitsstand ist unverändert.

**Abschluss**

- Review gehalten; die acht Befunde und ihre Entscheidungen stehen oben.
- Manuelle Abnahme am 30.12.2026 erteilt, einschließlich Freigabe für Commit
  und Push.
- Archivierung als `docs/changes/implemented/0134-secret-scan-fixture-allowlist.md`
  im selben Commit. Geändert werden `.github/workflows/ci.yml`,
  `docs/quality/verification-strategy.md`, `scripts/check-secrets.mjs`,
  `scripts/check-secrets.test.mjs`, `scripts/verify-ci.mjs` sowie neu
  `.gitleaksignore` und diese Spec. `git ls-files .gitleaksignore` nach dem
  Commit: ohne die Datei fände der CI-Lauf keine Freigabe und meldete beide
  Befunde erneut.
- Ausstehend bleibt der CI-Lauf auf `main`. Er prüft den neuen Commit im
  Bereichs-Scan; die Historienstufe läuft erneut, weil `scripts/check-secrets.mjs`
  und `.gitleaksignore` geändert sind. Ihr Protokoll mit der Zeile
  `Freigabeliste: 2 Eintrag/Einträge …` ist der endgültige Beleg, dass die
  Freigabe in CI wirkt und `main` wieder grün ist.
- Das für den lokalen Nachweis heruntergeladene Windows-Binary bleibt bis zum
  grünen CI-Lauf in `%LOCALAPPDATA%\Lernluchs\gitleaks` liegen und wird danach
  entfernt.
