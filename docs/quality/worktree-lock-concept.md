# Schreibsperren-Konzept

## Schutzwirkung und Grenzen

[Schreibsperren](../../.agents/skills/enforce-git-worktree-locks/SKILL.md) schützen
unterstützte Aufrufe im selben Worktree. Die Zuordnung von Branch und Spec bleibt
erhalten. Ohne aktive vertrauenswürdige Hooks gilt nur der
[Arbeitsablauf](worktrees.md#vor-dem-ersten-edit). Kein Schutz vor IDE, externen
Prozessen oder Portkonflikten. Keine rechnerweite Warteschlange.

## E2E- und Modelltests koordinieren

| Situation | Vorgehen |
| --- | --- |
| Parallele E2E-Läufe | Je Lauf einen eigenen Worktree mit eigenem freien E2E-Port verwenden. Parallel laufenden Apps ebenfalls eindeutige Ports geben. Der Silent-Runner legt Artefakte pro Lauf in einem neuen Temp-Verzeichnis ab. |
| Parallele Modelltests oder E2E mit KI-Suche in mehreren Worktrees | Modellartefakte pro Worktree bereitstellen. Die Tests lesen die lokalen Modell- und Indexdateien. Optionale Forschungsberichte je Lauf an unterschiedliche Ziele außerhalb des Repositorys schreiben. |
| Mehrere Läufe im selben Worktree | Nacheinander ausführen. Installation und `prepare:ai` vor den Tests abschließen, da sie in Pfade schreiben, die die Läufe verwenden. |
| Getrennte Worktrees bei Ressourcenengpässen oder instabilen Laufzeiten | Das vollständige Ende des laufenden Tests abwarten. CPU, RAM und Datenträger bleiben gemeinsam. |

[Ports konfigurieren](worktree-setup.md#parallele-app--und-teststarts) und
[Modellartefakte bereitstellen](worktree-setup.md#vorhandene-modellartefakte-ohne-download-wiederverwenden).
