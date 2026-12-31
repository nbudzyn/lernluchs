# Worktree-Einrichtung und lokale Starts

Schreibbesitz und sichere Übergänge regelt der [Worktree-Ablauf](worktrees.md).

## Einrichtung und Chats

1. Dauerhaften Codex-Ordner als eigenes **lokales Projekt** hinzufügen, etwa „Lernluchs – Codex Primary“. Entwickler-Projekt erhalten.
2. `.codex/hooks.json`, `.qwen/settings.json`, `scripts/worktree-guard.ps1` und `scripts/worktree-guard.mjs` bewusst prüfen und Hooks über die Vertrauensprüfung freigeben; CLI: `/hooks`. Änderungen erneut prüfen. Ohne aktive vertraute Hooks gilt nur der Agentenablauf, keine automatische Schreibsperre. Tatsächliche Hook-Ausführung in einem neuen Chat manuell abnehmen.
3. Dauerhaften Codex-Ordner in IntelliJ als **zweites Projekt in neuem Fenster** öffnen.
4. Reguläre Chats im dauerhaften Projekt auf **Dieser Computer**, **New worktree AUS** starten.
5. Für parallele unabhängige Arbeit **New worktree EIN** und den Ausgangsbranch bewusst wählen.

Projektanlage und Hook-Vertrauen nimmt der Entwickler bewusst in der App vor;
Dateisystemeinrichtung erledigt diese Schritte nicht.

## Pfadprüfung

Nach Prüfung von `.githooks/pre-commit` und `scripts/check-paths.mjs` je Worktree
`git config --show-origin --get core.hooksPath` und vorhandene Hooks prüfen.
Bei aktiver `extensions.worktreeConfig` und ohne bestehende Hooks mit
`git config --worktree core.hooksPath .githooks` aktivieren. Andernfalls den Aufruf
`node scripts/check-paths.mjs` in den vorhandenen lokalen Pre-Commit-Ablauf aufnehmen.
Node 24 muss im PATH liegen. Keine gemeinsame Hook-Konfiguration überschreiben.

Der Hook und CI prüfen alle Namen und von Git als Text gelesenen Inhalte im Index
auf Laufwerkspfade und lokale Benutzer- oder Projektverzeichnisse. Bei einem
Treffer gestagte Änderungen lokal prüfen, durch Umgebungsvariablen oder Platzhalter
ersetzen und erneut stagen. Persönliche Werte in `.env.local` oder im lokalen
Profil halten. Alte Commits und Binärdaten sind nicht Gegenstand der Prüfung.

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

Vor Prüfungen in einem neuen Worktree zuerst nach bereits vorhandenen lokalen
Modellartefakten in einem eigenen Codex-Worktree suchen. So lassen sich erneute
Downloads und die dafür nötigen Netzwerkfreigaben möglichst vermeiden.

1. Zielverzeichnis, Dateinamen und SHA-256-Werte aus
   `src/verticals/topics/semanticModel.json` des aktuellen Worktrees lesen.
2. Ausschließlich die dort aufgeführten Modelldateien aus dem entsprechenden
   `public/<directory>` eines vorhandenen eigenen Codex-Worktrees lesen. Jede
   Quelldatei **vor dem Kopieren** gegen die erwartete SHA-256-Prüfsumme prüfen;
   fehlende oder abweichende Dateien nicht verwenden.
3. Die geprüften Dateien als eigenständige Kopien nach `public/<directory>` des
   aktuellen Worktrees übernehmen.
4. Mit Node 24 `node scripts/prepare-ai-search.mjs` im aktuellen Worktree
   ausführen. Der vorhandene Helfer prüft die Modelldateien erneut und ergänzt
   Laufzeitdateien, Lizenzen und Suchpassagen aus der eigenen Installation.
   Bei passenden Dateien benötigt dieser Schritt keinen Modelldownload und
   läuft innerhalb der Sandbox.

Nur wenn lokal kein vollständiger, passender Bestand vorliegt, ist ein Download
noch nötig. Fehlende Netzwerkrechte dann offen benennen. Globale
npm-Einstellungen bleiben unverändert.

`.idea/workspace.xml` bleibt lokal: weder kopieren noch versionieren.
IntelliJ erzeugt Projekt-ID, persönliche Einstellungen und Indizes je Projekt selbst.
Gemeinsame versionierte IDE-Einstellungen erhalten. Zeilenenden legt `.gitattributes`
fest; keine globale Git-Konfiguration ändern. Bestehende CRLF-Dateien werden dadurch nicht rückwirkend umgeschrieben.

## Parallele App- und Teststarts

Im jeweiligen Worktree eine unversionierte `.env.local` anlegen. Beispielpaare:

| Arbeitsort | App | E2E |
| --- | --- | --- |
| Entwickler-Checkout (Standard) | 5173 | 4173 |
| Zusätzlicher Worktree A | 5273 | 4273 |
| Zusätzlicher Worktree B | 5373 | 4373 |

```dotenv
LERNLUCHS_DEV_PORT=5273
LERNLUCHS_E2E_PORT=4273
```

```powershell
.\scripts\local.ps1 dev
.\scripts\local.ps1 unit
.\scripts\local.ps1 e2e
```

Explizite Shell-Variablen gehen Env-Dateien vor. Beispiel für nur einen Lauf:

```powershell
$env:LERNLUCHS_E2E_PORT = '4274'
.\scripts\local.ps1 e2e -File e2e/verticals/topics/learning-videos.spec.ts
Remove-Item Env:LERNLUCHS_E2E_PORT
```

Ports: ganze Dezimalzahlen von 1 bis 65535, App/E2E verschieden und bei parallelen
Worktrees frei und eindeutig. Keine automatische Portsuche: Vite bricht bei
Kollision ab. Playwright startet einen eigenen Server und übernimmt keinen
vorhandenen. CLI-Optionen wie `--port` bleiben möglich, bevorzugt Env-Werte verwenden.

App-URL, Test-URL und Testpräferenz verwenden dieselbe konfigurierte E2E-Origin;
der Datenschutztest erkennt daran lokale Requests. Andere App-Ports trennen
`localStorage`; Lernstand und Präferenzen werden weder kopiert noch synchronisiert.
E2E nutzt eigene Browserkontexte. Der Silent-Runner startet den E2E-Server auf
dem konfigurierten Port und legt Protokolle und Browserartefakte pro Lauf in
einem neuen Temp-Verzeichnis ab. Ein zweiter Lauf mit demselben Port scheitert
beim Serverstart. Auch bei unterschiedlichen Ports können Läufe im selben
Worktree auf dieselben lokalen Dateien und Caches zugreifen.

Testläufe im selben Worktree nacheinander starten. Hinweise zur
[Koordination von E2E- und Modelltests](worktree-lock-concept.md#e2e--und-modelltests-koordinieren)
bei Bedarf nachlesen.

Quellen: [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/),
[Vite-Ports](https://vite.dev/config/server-options#server-port),
[Playwright-Webserver](https://playwright.dev/docs/test-webserver),
[Browserinstallation](https://playwright.dev/docs/browsers#managing-browser-binaries),
[IntelliJ-Worktrees](https://www.jetbrains.com/help/idea/use-git-worktrees.html).
