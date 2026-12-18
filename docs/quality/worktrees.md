# Mit Worktrees arbeiten

## Vor dem ersten Edit

Im zugeordneten Codex-Worktree `powershell.exe -NoProfile -File scripts/worktree-guard.ps1 review`
ausführen. Arbeitsort, Branch, aktive Spec, Diff und Schreibbesitz prüfen.
Den [Entwickler-Worktree](#feste-arbeitsorte) und dessen Branch-Referenz unverändert lassen.

| Ergebnis | Weiter |
| --- | --- |
| Passende Story und eigener aktueller, nicht unterbrochener Turn | Vorhandene Änderungen erhalten und fortsetzen. |
| Neue Story, bestehende Arbeit ohne Sperre oder unterbrochene beziehungsweise fremde Sperre | Passenden Fall unter [Start, Fortsetzung und Wiederaufnahme](#start-fortsetzung-und-wiederaufnahme) lesen. Bis zur geklärten Zuordnung und Schreibberechtigung nichts ändern. |

## Feste Arbeitsorte

`git worktree list --porcelain` zeigt die tatsächlichen Pfade. Der erste Eintrag
ist der Entwickler-Checkout. Den dauerhaften Codex-Ordner anhand der lokalen
Projektzuordnung und der Markierung `locked` bestätigen. Platzhalter in Befehlen
durch den geprüften lokalen Wert ersetzen.

| Zweck | Ordner | Git-Branch |
| --- | --- | --- |
| Entwickler | `<ENTWICKLER_WORKTREE>` | normalerweise `main`, eigene Arbeit auf eigenem Branch |
| Dauerhafter Codex-Arbeitsplatz | `<CODEX_WORKTREE>` | wechselnd `codex/<story>` |
| Parallele Entwicklung | eigener temporärer Codex-Worktree; tatsächlichen Pfad nennen | eigener `codex/<story>`-Branch |

Der dauerhafte Codex-Worktree ist mit `git worktree lock` gegen Entfernen und
Pruning geschützt. Diese Sperre ist unabhängig von der Schreibsperre je Chat.

Entwickler-Worktree und dessen ausgecheckte Branch-Referenz bleiben unverändert,
auch bei Integrationsaufträgen. Kein `--force` zum Umgehen der Branch-Belegung.
Worktrees ersetzen keine Sandbox; Zugriffsrechte nicht global aufweiten.

## Einmalige Einrichtung und neue Chats

Für Projektanlage, bewusstes Hook-Vertrauen und IDE-Einrichtung die
[Einrichtungsanleitung](worktree-setup.md#einrichtung-und-chats) lesen.

## Start, Fortsetzung und Wiederaufnahme

Den [Einstiegscheck](#vor-dem-ersten-edit) ausführen. Der Fingerabdruck muss
für eine Übernahme unverändert sein. Pro Arbeitsordner schreibt höchstens ein Chat.
Sitzung und Turn aus dem aktuellen Hook-Ereignis verwenden; keine IDs erfinden.

- **Neue Story:** sauber, keine aktive Spec, keine fremde oder unterbrochene Sperre. Nach `git fetch origin` das lokale `main` mit `origin/main` vergleichen. `start` verwendet das lokale `main`; ist es veraltet oder enthält es den bisherigen Stand nicht, anhalten. Weder Entwickler-Checkout noch dessen Branch-Referenz aktualisieren. Eine Umstellung auf Remote-Basis braucht eine eigene geprüfte Änderung. Besteht bereits die eigene Sperre, `-Turn` mit dem tatsächlichen Turn aus `review` übergeben; Sitzung und Turn müssen exakt passen. Ohne Sperre ist `-Turn` optional.
- **Fortsetzung:** passende Story und Diff prüfen; uncommittete Arbeit erhalten. Ohne Sperre kann `adopt` die geprüfte Zuordnung bestätigen. Bei passender Zuordnung sind normale weitere Turns möglich.
- **Abbruch/Absturz:** Sperre und Änderungen erhalten. `recover` nur nach Prüfung des bisherigen Besitzers: PID und Prozessstartzeit gemeinsam, keine Altersheuristik. Bei lebendem oder unbekanntem Prozess zuerst alten Chat samt Servern/Tests prüfen und stilllegen; erst danach dessen konkrete Sitzung als inaktiv bestätigen. Keine laufende Sitzung übergehen.

Alternativen je Situation; Platzhalter ersetzen:

```powershell
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 start -Session AKTUELLE_SITZUNG -Turn AKTUELLER_TURN -Branch codex/neue-story
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 adopt -Session AKTUELLE_SITZUNG -Review FINGERABDRUCK
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 recover -Session AKTUELLE_SITZUNG -Review FINGERABDRUCK
# Nur nach tatsächlicher Prüfung und Stilllegung der konkreten alten Sitzung:
powershell.exe -NoProfile -File scripts/worktree-guard.ps1 recover -Session AKTUELLE_SITZUNG -Review FINGERABDRUCK -ConfirmInactive ALTE_SITZUNG
```

Geänderter Fingerabdruck verlangt erneute Prüfung. Ein Windows-Mutex serialisiert
Schutzoperationen. Status liegt unter `%LOCALAPPDATA%\Lernluchs\codex-worktrees\<Pfad-Hash>`;
beschädigten Status nicht überschreiben. Sitzungsdaten, Sicherungen und Fehlermeldungen
bleiben lokal außerhalb von Git.

Hooks schützen unterstützte Werkzeugaufrufe, keine beliebigen externen Änderungen.
Auch lesende/umhüllende Aufrufe können eine Schreibsperre setzen.
`Stop` am regulären Turn-Ende und `SessionEnd` geben nur die passende Sperre frei;
die Story-Zuordnung bleibt. Nach Unterbrechung bleibt die Sperre bis zur geprüften
Wiederaufnahme erhalten, auch wenn ein Interrupt-Hook beim Absturz ausfällt.

## Eigene Änderungen, Abbruch und Integration

Eigene Korrekturen im zugeordneten Projekt nach Ende des Agenten-Turns vornehmen
und danach mitteilen. Unabhängige Entwicklerarbeit bleibt im Entwickler-Checkout.

Abbruch verwirft nichts und wechselt keine Story. Vor ausdrücklich beauftragter
Bereinigung lokal sichern:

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

Eigene Server/IDE schließen, Git-Status und ignorierte Dateien prüfen und sichern.
`git worktree list` zeigt Pfad und Branch/detached HEAD.

- **Codex-verwaltet:** Codex-Archivierung verwenden; sie sichert Git-Zustand, nicht benötigte ignorierte Dateien.
- **Dauerhafter Codex-Arbeitsplatz:** behalten. Nur nach ausdrücklicher Entscheidung, Stilllegung und Sicherung erst `git worktree unlock '<CODEX_WORKTREE>'`, dann regulär entfernen.
- **Andere manuelle Worktrees:** aus einem anderen Checkout `git worktree remove 'ABSOLUTER_WORKTREE_PFAD'`. Kein `--force` als Standard; Ablehnungsgrund klären. Branch nur gesondert und bei gesicherter Integration löschen.

Nie Worktree-Ordner rekursiv löschen. `git worktree prune --dry-run` dient nur zur
Diagnose bereits fehlender Ordner. Festen Hauptcheckout erhalten.

## Quellen

[Git-Worktrees](https://git-scm.com/docs/git-worktree),
[Codex-Worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees),
[Hooks](https://learn.chatgpt.com/docs/hooks),
[Windows-Sandbox](https://learn.chatgpt.com/docs/windows/windows-sandbox).
Maßgeblich sind tatsächlicher Arbeitsordner und effektives Berechtigungsprofil.
