# Mit Worktrees arbeiten

## Vor dem ersten Edit

`powershell.exe -NoProfile -File scripts/worktree-guard.ps1 review` genügt.
[Git-Worktrees nutzen](../../.agents/skills/manage-git-worktrees/SKILL.md). Arbeitsort, Branch, aktive Spec, Änderungen und Schreibbesitz prüfen. Kein zusätzliches `git status`. Vorhandene Diffs gezielt lesen.
Passende Story im eigenen aktuellen, ununterbrochenen Turn fortsetzen. Sonst vor Änderungen [Zuordnung klären](#start-fortsetzung-und-wiederaufnahme).

## Feste Arbeitsorte

`review` ermittelt aus `git worktree list --porcelain` den ersten Checkout
(`entry.developer`) und gesperrte weitere Worktrees (`entry.locked`).
Den dauerhaften Standard anhand der Projektzuordnung bestätigen.
Bei unklarer Zuordnung vor Änderungen nachfragen.

| Zweck | Ordner | Git-Branch |
| --- | --- | --- |
| Entwickler | `<ENTWICKLER_WORKTREE>` | normalerweise `main`, eigene Arbeit auf eigenem Branch |
| Dauerhafter Codex-Arbeitsplatz | `<CODEX_WORKTREE>` | wechselnd `codex/<story>` |
| Parallele Entwicklung | eigener temporärer Codex-Worktree; tatsächlichen Pfad nennen | eigener `codex/<story>`-Branch |

Dauerhaften Worktree mit `git worktree lock` schützen. Entwickler-Checkout und
Branch-Referenz auch bei Integration unverändert lassen. Keine globale Rechteausweitung.

## Einmalige Einrichtung und neue Chats

Für Projektanlage, bewusstes Hook-Vertrauen und IDE-Einrichtung die
[Einrichtungsanleitung](worktree-setup.md#einrichtung-und-chats) lesen.

## Start, Fortsetzung und Wiederaufnahme

Den [Einstiegscheck](#vor-dem-ersten-edit) ausführen. Sitzung und Turn aus aktuellen Hook-Ereignissen übernehmen. Pro Ordner nur ein schreibender Chat.

- **Neu:** sauber, keine aktive Spec oder fremde/unterbrochene Sperre. Nach `git fetch origin` erneut `review`. Nur bei vorhandenen identischen `entry.main` und `entry.originMain` starten. `start` prüft, dass main den Stand enthält. Bei eigener Sperre `-Turn` aus `review`.
- **Fortsetzung:** Story und Diff prüfen, Arbeit erhalten. Ohne Sperre Zuordnung ggf. mit `adopt` bestätigen.
- **Abbruch:** [Wiederaufnahme](../../.agents/skills/enforce-git-worktree-locks/SKILL.md) beachten. Nur Codex liefert Prozessnachweis. Qwen-Besitz bleibt unbekannt. Bei lebendem oder unbekanntem Besitzer alten Chat samt Servern und Tests prüfen und stilllegen, erst dann konkrete Sitzung bestätigen.

Alternativen je Situation; Platzhalter ersetzen:

```powershell
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 start -Session AKTUELLE_SITZUNG -Turn AKTUELLER_TURN -Branch codex/neue-story
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 adopt -Session AKTUELLE_SITZUNG -Review FINGERABDRUCK
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 recover -Session AKTUELLE_SITZUNG -Review FINGERABDRUCK
# Nur nach tatsächlicher Prüfung und Stilllegung der konkreten alten Sitzung:
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 recover -Session AKTUELLE_SITZUNG -Review FINGERABDRUCK -ConfirmInactive ALTE_SITZUNG
```

Geänderter Fingerabdruck verlangt erneute Prüfung. Ein Windows-Mutex serialisiert Guard-Aufrufe.
Status unter `%LOCALAPPDATA%\Lernluchs\codex-worktrees\<Pfad-Hash>` bei Schäden nicht überschreiben.
Sitzungsdaten, Sicherungen und Fehler bleiben lokal außerhalb von Git.

[Hook-Verfahren](../../.agents/skills/enforce-git-worktree-locks/SKILL.md) beachten.
Auch umhüllende oder lesende Aufrufe können sperren. Nach Abbruch kann die Sperre
auch ohne Interrupt erhalten bleiben. Story-Zuordnung bleibt über das Turn-Ende hinaus.

## Eigene Änderungen, Abbruch und Integration

Eigene Korrekturen nach Turn-Ende im zugeordneten Projekt mitteilen. Unabhängige Arbeit im Entwickler-Checkout lassen. Abbruch erhält Story. Vor beauftragter Bereinigung lokal sichern:

```powershell
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 checkpoint -Session AKTUELLE_SITZUNG
```

Checkpoint sichert Patch gegen HEAD und nicht ignorierte neue Dateien außerhalb
des Repositorys, ohne den Arbeitsbaum zu ändern. Gestagt/ungestagt bleibt nicht getrennt.
Ignorierte Dateien wie `.env.local`, IDE-Daten und lokale Zustände separat sichern;
kein automatisches Bereinigen oder Übernehmen der Sicherung nach Git.

Bei beauftragter Integration unmittelbar vorher sauberen Arbeitsbaum und
fertigen Story-Branch prüfen. Die erforderliche Historienprüfung läuft so:

```powershell
git fetch origin
git merge-base --is-ancestor origin/main HEAD
# Nur bei Exitcode 0 und ausdrücklicher Veröffentlichungsfreigabe:
git push origin HEAD:refs/heads/main
```

Bei abgelehntem Push anhalten. Die Entwickler-Branch-Referenz darf auch nicht
über `branch -f main` oder `update-ref refs/heads/main` verändert werden.
Der Entwickler aktualisiert seinen Checkout selbst. Für die nächste Story einen
neuen lokalen Chat verwenden. Kein Hintergrundprozess zum Story-Start.

## Parallele App- und Teststarts

Vor Installation oder parallelen Starts die
[Port-, Installations- und Speicherregeln](worktree-setup.md#parallele-app--und-teststarts) lesen.
Alle Edits und Tests bleiben im zugeordneten Worktree.

## Worktrees sicher entfernen

Vorbereitung gemäß [Git-Worktrees](../../.agents/skills/manage-git-worktrees/SKILL.md).

- **Codex-verwaltet:** Codex-Archivierung verwenden; sie sichert Git-Zustand, nicht benötigte ignorierte Dateien.
- **Dauerhafter Codex-Arbeitsplatz:** behalten. Nur nach ausdrücklicher Entscheidung, Stilllegung und Sicherung erst `git worktree unlock '<CODEX_WORKTREE>'`, dann regulär entfernen.
- **Andere manuelle Worktrees:** aus einem anderen Checkout `git worktree remove 'ABSOLUTER_WORKTREE_PFAD'`. Kein `--force` als Standard; Ablehnungsgrund klären. Branch nur gesondert und bei gesicherter Integration löschen.

`git worktree prune --dry-run` dient nur zur Diagnose bereits fehlender Ordner.
Festen Hauptcheckout erhalten.

## Quellen

[Git-Worktrees](https://git-scm.com/docs/git-worktree),
[Codex-Worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees),
[Hooks](https://learn.chatgpt.com/docs/hooks),
[Windows-Sandbox](https://learn.chatgpt.com/docs/windows/windows-sandbox).
Maßgeblich sind tatsächlicher Arbeitsordner und effektives Berechtigungsprofil.
