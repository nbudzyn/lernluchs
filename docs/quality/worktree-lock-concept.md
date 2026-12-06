# Schreibsperren-Konzept

## Schutzwirkung und Grenzen

Im wiederverwendeten Codex-Worktree bleibt die Schreibsperre sinnvoll. Bei
aktiven, vertrauenswürdigen Hooks weist der Guard unterstützte Werkzeugaufrufe
eines zweiten schreibenden Chats im selben Worktree ab. Das schützt
uncommittete Änderungen vor Überschreiben und die laufende Story vor
konkurrierenden Branchwechseln. Die gespeicherte Zuordnung von Branch und
aktiver Spec sichert die Story-Fortsetzung. Nach einem Abbruch erhält der
Wiederaufnahmeablauf die Arbeit und verlangt eine Prüfung des Schreibbesitzes.

Der Mutex serialisiert kurze Guard-Aufrufe pro Worktree. Die gespeicherte
Schreibsperre gilt für den Chat-Turn. Manuelle Änderungen aus IDE oder Terminal
und bereits gestartete Hintergrundprozesse liegen außerhalb der Hook-Kontrolle.
Bei inaktiven oder nicht vertrauten Hooks beruht der Schutz auf dem
[Worktree-Ablauf](worktrees.md#vor-dem-ersten-edit).

Gleichzeitig arbeitende Chats nutzen eigene Worktrees und Story-Branches.
Eine rechnerweite Schreibsperre ist dafür nicht nötig. Die Schreibsperre
koordiniert Chat-Turns. Die Test-Runner haben keine rechnerweite Warteschlange
und warten nicht automatisch auf freie Ports.

## E2E- und Modelltests koordinieren

| Situation | Vorgehen |
| --- | --- |
| Parallele E2E-Läufe | Je Lauf einen eigenen Worktree mit eigenem freien E2E-Port verwenden. Parallel laufenden Apps ebenfalls eindeutige Ports geben. Der Silent-Runner legt Artefakte pro Lauf in einem neuen Temp-Verzeichnis ab. |
| Parallele Modelltests oder E2E mit KI-Suche in mehreren Worktrees | Modellartefakte pro Worktree bereitstellen. Die Tests lesen die lokalen Modell- und Indexdateien. Optionale Forschungsberichte je Lauf an unterschiedliche Ziele außerhalb des Repositorys schreiben. |
| Mehrere Läufe im selben Worktree | Nacheinander ausführen. Installation und `prepare:ai` vor den Tests abschließen, da sie in Pfade schreiben, die die Läufe verwenden. |
| Getrennte Worktrees bei Ressourcenengpässen oder instabilen Laufzeiten | Das vollständige Ende des laufenden Tests abwarten. CPU, RAM und Datenträger bleiben gemeinsam. |

[Ports konfigurieren](worktree-setup.md#parallele-app--und-teststarts) und
[Modellartefakte bereitstellen](worktree-setup.md#vorhandene-modellartefakte-ohne-download-wiederverwenden).
