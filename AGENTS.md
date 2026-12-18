# Arbeitsanweisungen für KI-Änderungen

Lies zuerst `docs/INDEX.md` und bestimme alle Pflichtlektüren für den Auftrag.
Bei Story-Arbeit lies danach die relevante aktive Spec oder Backlog-Story.
Lies nur die verlinkten Abschnitte, die auf den Auftrag zutreffen.

## Arbeitsort

Platzhalter über `git worktree list --porcelain` auflösen. Der erste Eintrag ist der
geschützte Hauptcheckout, der mit `git worktree lock` gesicherte Codex-Arbeitsplatz
ist der dauerhafte Worktree. Bei unklarer Zuordnung vor Änderungen nachfragen.
Vor jedem Commit mit Node 24 `node scripts/check-paths.mjs` ausführen.
Die [Hook-Einrichtung](docs/quality/worktree-setup.md#pfadprüfung) gilt auch für andere Werkzeuge.

Der Entwickler-Worktree `<ENTWICKLER_WORKTREE>` wird von Codex nicht verändert, auch nicht bei einem Auftrag zum Merge oder Push nach `origin/main`.

Standard ist der dauerhafte Codex-Worktree
`<CODEX_WORKTREE>`.
Vor dem ersten Edit Arbeitsort, Branch, aktive Spec und Schreibbesitz nach dem
[Einstiegscheck](docs/quality/worktrees.md#vor-dem-ersten-edit) prüfen. Vorhandene Story-Arbeit
erhalten und fremde Änderungen weder übernehmen noch stagen.

## Node-Laufzeit

Für Installation, Skripte, Tests und Builds die bereits vorhandene Node-24-Laufzeit
verwenden. Keine weitere Node-Version installieren und die globale Node-Einstellung
nicht ändern. Die Laufzeit nur für den jeweiligen Prozess auswählen und vor dem
ersten Lauf mit `node --version` prüfen.

Unter PowerShell `%USERPROFILE%` und `%ProgramFiles%` über `$env:USERPROFILE` und
`$env:ProgramFiles` auflösen. Bei anderer Installation die lokalen Pfade verwenden.
Typischer Node-24-Pfad:
`%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe`.
Unter PowerShell das zugehörige `bin`-Verzeichnis dem Prozess-`PATH` voranstellen.
Das Voranstellen im `PATH` genügt hier für `npm`/`npx` nicht: Die globalen
PowerShell-Wrapper starten ihre nebenliegende Node-Version. Deshalb immer
`%ProgramFiles%\nodejs\node_modules\npm\bin\npm-cli.js` beziehungsweise
`npx-cli.js` ausdrücklich mit der Node-24-Executable starten. Bei verschachtelten
npm-Aufrufen einen temporären, nur im Prozess-`PATH` sichtbaren Delegator auf
denselben JavaScript-Einstieg verwenden. Keine globalen Wrapper ändern.

## SWC-Cache unter Windows

Vor jedem Prüf- oder Build-Aufruf in einem neuen PowerShell-/Toolprozess diese
Einstellung in derselben Shell setzen; Kindprozesse übernehmen sie automatisch:

```powershell
$swcProfile = [Environment]::GetFolderPath([Environment+SpecialFolder]::UserProfile)
if ([string]::IsNullOrWhiteSpace($swcProfile)) { throw 'Windows-Benutzerprofil für SWC nicht ermittelbar.' }
$env:SWC_NATIVE_BINDING_CACHE = Join-Path $swcProfile '.swc-cache'
```

Den Profilpfad zur Laufzeit für die ausführende Identität ermitteln, auch in neuen
Codex-Sessions. Geerbte Werte wie `$env:USERPROFILE`, `$env:LOCALAPPDATA` oder
`$HOME` sind dafür kein Ersatz: Sie können auf das normale Benutzerkonto zeigen.
Keine festen Rechnerpfade oder SIDs, keine globale Umgebungsvariable und keine
manuelle Cache-/ACL-Einrichtung; SWC legt seinen privaten Cache selbst an.

## Vor jedem Lesen und Tool-Aufruf

- Bei „erste Story“ nur bis zur nächsten gleichrangigen Backlog-Überschrift lesen.
- Vor Aktivierung gelten die Indexlinks. Lies keine unpassenden Specs.
- Verwende gelesene Dokumente in der Session wieder. Lies sie nur bei Änderungen oder konkreter Unsicherheit erneut.
- Begrenze umfangreiche Tool-Aufrufe auf eine konkrete offene Frage.
- Erfolg: nur Ergebnis, Exitcode, Anzahl und Laufzeit ausgeben. Fehler: nur betroffene Prüfungen mit vollständigen Fehlerdetails ausgeben.
  Exitcodes nie durch Ausgabekürzung verdecken.
- Halte Nachweise einschließlich RED und grüner Testsuite einmal in der aktiven Spec fest und aktualisiere sie.
  Melde knapp; der Abschluss nennt eigenständig Ergebnis, Prüfstatus und offene Schritte.

## Nicht verhandelbar

- Teil-Features nur mit aktiver Spec in der Reihenfolge RED → GREEN implementieren.
- Nach dem letzten GREEN genau ein fokussiertes [Subagentenreview](docs/quality/code-review.md)
  durchführen. Reine Dokumentations-Stories sind ausgenommen.
- Committe nur bei vollständig grüner lokaler Pflichtsuite gemäß [Prüfumfang und Nachweisen](docs/quality/verification-strategy.md#prüfumfang-und-nachweise) und positiver Bestätigung des manuellen Tests durch den Nutzer. Frage vor dem Abschluss nach Commit-Freigabe; eine reine Commit-Freigabe erlaubt keinen Push. Nur auf ausdrücklichen Auftrag nach `origin/main` integrieren oder pushen, ausschließlich aus dem eigenen Worktree. Vorher Remote-Stand aktualisieren und Fast-forward prüfen; bei abweichender Historie anhalten, nie Force-Push verwenden.
- Pro Commit höchstens zwei fachliche Vertikalen ändern; App und Shared zählen nicht mit.
  Bei mehr als zwei betroffenen Vertikalen immer vorab den Entwickler fragen,
  möglichst schon beim Refinement, sonst vor einer Erweiterung des Umfangs.
  Grund: Fachlichkeit lokal halten.
- Neue Abhängigkeiten brauchen eine begründete Freigabe in der Spec.
- Persönlichen Fortschritt und Fehlermeldungen weder nach Git noch an externe Dienste schreiben.
- Persönlicher Zustand bleibt bis zu eigens spezifizierter, nutzergesteuerter Synchronisation lokal.
  Lies vor produktrelevanten Änderungen die Datenschutzvorgaben laut Index.
- Unsichere fachliche Aussagen anhand von Quellen prüfen und verbleibende Unsicherheit dokumentieren; nicht raten.
- Bei Fragen, Screenshot-Prüfungen und reiner Diagnose keine Dateien ändern.

## Prüfaufwand begrenzen

- Für alle Unit-/Komponenten- und E2E-Einmalläufe die
  [verbindlichen Silent-Runner](docs/quality/verification-strategy.md#lokale-testaufrufe-und-ausgabe) verwenden.
- Runner-Ausgaben nicht zusätzlich kürzen und Tests nicht zum Wiederherstellen von Fehlerdetails wiederholen.
  Rohprotokolle liegen außerhalb von Git.
- Lies vor dem Anlegen oder Ändern von Tests die [Testorganisation](docs/quality/verification-strategy.md#testorganisation).
- Prüfzeitpunkt, Umfang und Gültigkeit grüner Nachweise stehen unter
  [Prüfumfang und Nachweise](docs/quality/verification-strategy.md#prüfumfang-und-nachweise).
