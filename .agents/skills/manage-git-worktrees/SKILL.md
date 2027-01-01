---
name: manage-git-worktrees
description: Parallele Git-Arbeit isolieren, fortsetzen und integrieren.
---

- Worktree, Branch, Änderungen und Schreibbesitz nach Projektverfahren prüfen, sonst mit `git worktree list --porcelain` und `git status` beginnen. Unklare Zuordnung vor Änderungen klären.
- Parallele Aufgaben auf eigene Worktrees und Branches verteilen. Git-Sperren schützen vor Entfernen und Pruning, nicht vor gleichzeitigem Schreiben.
- Bestehende Arbeit auch bei Abbruch erhalten. Sperren nie allein nach Alter aufheben.
- Fremde Checkouts und belegte Branches schützen. Vor beauftragter Integration Remote-Stand aktualisieren und Voraussetzungen des Projektverfahrens prüfen. Bei unklarer Strategie oder Abweichung stoppen. Kein Force-Push.
- Vor beauftragtem Entfernen eigene Prozesse schließen, auch ignorierte Dateien prüfen und sichern. Verwaltungswerkzeug oder `git worktree remove` nutzen, nie rekursiv löschen.
