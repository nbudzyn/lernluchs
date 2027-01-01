# Worktree-Einrichtung und lokale Starts

Schreibbesitz und sichere Übergänge regelt der [Worktree-Ablauf](worktrees.md).

## Einrichtung und Chats

- Dauerhaften Codex-Ordner als lokales Projekt und in IntelliJ im eigenen Fenster öffnen. Entwicklerprojekt erhalten. Regulär „Dieser Computer“, „New worktree“ aus. Für parallele Arbeit einschalten und Basis bewusst wählen.
- [Hook-Einrichtung](../../.agents/skills/enforce-git-worktree-locks/SKILL.md) anwenden. Vorhandene `.codex/hooks.json`, `.qwen/settings.json` und `scripts/worktree-guard.ps1`/`.mjs` einschließlich Änderungen prüfen. Entwickler gibt Hooks bewusst in der App frei (`/hooks`) und nimmt Funktion in neuem Chat ab. Ohne Vertrauen keine automatische Sperre.

## Pfadprüfung

Pro Worktree `.githooks/pre-commit`, `scripts/check-paths.mjs`, `git config --show-origin --get core.hooksPath` und bestehende Hooks prüfen. Node 24 im PATH.
Nur bei aktiver `extensions.worktreeConfig` ohne bisherige Hooks `git config --worktree core.hooksPath .githooks` setzen. Sonst `node scripts/check-paths.mjs` im lokalen Pre-Commit ergänzen. Gemeinsame Konfiguration erhalten.

Hook und CI prüfen Namen und Textinhalte im Git-Index auf Laufwerkspfade und lokale Benutzer-/Projektordner. Binärdaten und Historie ausgenommen. Treffer lokal durch Platzhalter oder Umgebungsvariablen ersetzen, erneut stagen. Persönliches in Profil oder `.env.local`.

## Node 24 unter Windows

[local.ps1](../../scripts/local.ps1) startet `unit`, `docs`, `e2e`, `check`,
`build` oder `dev` aus diesem Worktree. Die npm-Skripte führen Projektcode aus.
Vor `check`, `build` und `dev` lokale Modellartefakte bereitstellen, sonst kann
die bestehende Vorbereitung einen Download anfordern. Keine Installation oder
Rechteerweiterung durch den Einstieg.

Für Installation, Pfadprüfung und Sonderläufe einmal pro neuer PowerShell-Sitzung
`. .\scripts\local-node.ps1` ausführen. Das ist dieselbe Einrichtung wie in `local.ps1`.
Nur vorhandenes Node 24 verwenden. Bei abweichendem Pfad `LERNLUCHS_NODE_BIN`
prozesslokal setzen. SWC verwaltet Cache und Rechte selbst. npm und npx
jeweils über `& $node "$cli\npm-cli.js"` bzw. `& $node "$cli\npx-cli.js"`
starten. Für verschachtelte npm-Aufrufe den temporären Delegator des
Einstiegsskripts verwenden. Globale Wrapper unverändert lassen.

## Installation und lokale Dateien

Je neuem Worktree `npm ci --no-audit`; bei fehlendem Chromium `npx playwright install chromium`.
Chromium wird bereits für die NotebookLM-Unit-Tests benötigt. CI installiert
mit `npx playwright install --with-deps chromium firefox`, Pages nur Chromium.

`node_modules`, Vite-Caches, `dist` und Testartefakte bleiben getrennt;
keine Symlinks, Junctions oder Kopplung. Gemeinsam bleiben Git-Historie,
npm-Downloadcache und versionierte Browser-Binaries im Benutzercache.
Browserprofile und persönlicher Lernzustand werden nicht geteilt.

### Vorhandene Modellartefakte ohne Download wiederverwenden

1. Vor Downloads Verzeichnis, Dateinamen und SHA-256 aus `src/verticals/topics/semanticModel.json` des Ziel-Worktrees lesen.
2. Nur gelistete Dateien aus `public/<directory>` eigener Codex-Worktrees verwenden. Vor Kopieren einzeln gegen Ziel-SHA-256 prüfen. Passende Dateien eigenständig unter demselben relativen Pfad ablegen.
3. Im Ziel mit Node 24 `node scripts/prepare-ai-search.mjs` ausführen. Prüft erneut und ergänzt Runtime, Lizenzen und Suchpassagen aus eigener Installation. Nur fehlenden Bestand herunterladen, fehlende Netzwerkrechte melden. Keine globalen npm-Änderungen.

`.idea/workspace.xml` weder kopieren noch versionieren. IntelliJ erzeugt persönliche Einstellungen und Indizes selbst. Gemeinsame IDE-Dateien erhalten. `.gitattributes` bestimmt Zeilenenden ohne rückwirkende CRLF-Umstellung oder globale Git-Änderung.

## Parallele App- und Teststarts

Pro Worktree freie, eindeutige App-/E2E-Ports (1–65535) in unversionierter `.env.local` wählen. Standard 5173/4173, Beispiel:

```dotenv
LERNLUCHS_DEV_PORT=5273
LERNLUCHS_E2E_PORT=4273
```

Shell-Werte gehen vor. CLI-Optionen wie `--port` bleiben möglich. Start per `.\scripts\local.ps1` mit `dev`, `unit` oder `e2e`. Vite bricht bei Kollision ab. Playwright nutzt eigene Kontexte und einen eigenen Server ohne Wiederverwendung.

App-URL, Test-URL und Testpräferenz verwenden dieselbe E2E-Origin zur Erkennung lokaler Requests im Datenschutztest. Verschiedene App-Ports trennen `localStorage`. Lernstand und Präferenzen weder kopieren noch synchronisieren.
Pro Worktree wegen gemeinsamer Dateien und Caches nacheinander testen. [E2E- und Modelltests koordinieren](worktree-lock-concept.md#e2e--und-modelltests-koordinieren).

Quellen: [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/),
[Vite-Ports](https://vite.dev/config/server-options#server-port),
[Playwright-Webserver](https://playwright.dev/docs/test-webserver),
[Browserinstallation](https://playwright.dev/docs/browsers#managing-browser-binaries),
[IntelliJ-Worktrees](https://www.jetbrains.com/help/idea/use-git-worktrees.html).
