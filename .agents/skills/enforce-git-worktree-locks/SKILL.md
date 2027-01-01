---
name: enforce-git-worktree-locks
description: Schreibzugriffe mehrerer Agentensitzungen im selben Git-Worktree über Codex- oder Qwen-Code-Hooks koordinieren.
---

## Guard bereitstellen

- Git und vorhandene Laufzeit prüfen. Bei Einrichtungsauftrag vorhandenen Guard prüfen oder z. B. mit Node.js und Betriebssystem-Mutex erstellen. Fehlende Werkzeuge vorschlagen und nach Freigabe projektlokal bereitstellen. Kopieren des Skills aktiviert keine Sperre.
- Pro kanonischem Git-Arbeitsordner außerhalb von Git Zuordnung (Branch, Aufgabe, HEAD) und Schreibbesitz getrennt halten. Kurze Zustandswechsel serialisieren, Sperre exklusiv anlegen. Beschädigten Zustand sperren, nie überschreiben.
- Hook-JSON von stdin lesen, nur Protokollantwort auf stdout. Sitzung und Turn aus Ereignis, bei wechselnder Qwen-`prompt_id` Besitz an Sitzung binden. Keine Nutzdaten protokollieren.
- `SessionStart` informiert. `PreToolUse` prüft Zielpfade, Arbeitsort und Zuordnung. Nur eindeutig lesende und eng begrenzte Verwaltungsaufrufe ausnehmen. Vor möglichen Änderungen exklusiv beanspruchen. Konkurrenz mit `hookSpecificOutput` für `PreToolUse`, `permissionDecision: deny` und `permissionDecisionReason` abweisen. Sonst normale Berechtigungsprüfung beibehalten.
- `PostToolUse` aktualisiert nur eigenen Stand. `Stop` und `SessionEnd` lösen nur passenden, ununterbrochenen Besitz. Codex-`Interrupt` markiert Unterbrechung. Kein Interrupt-Ereignis voraussetzen.
- Wiederaufnahme an unveränderten Prüffingerabdruck binden. PID samt Prozessstart prüfen, nie nach Alter entscheiden. Bei lebendem oder unbekanntem Besitzer zuerst Sitzung und Prozesse klären, stilllegen und Inaktivität ausdrücklich bestätigen.

## Projektweise installieren

- Im Repository-Stamm für [Codex](https://learn.chatgpt.com/docs/hooks) `.codex/hooks.json`, für [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/hooks/) `.qwen/settings.json` verwenden. Keine globalen Änderungen. Vorher mit `/hooks` wirksame Quellen einschließlich Hauptcheckout und Inline-Konfiguration prüfen.
- Pro unterstütztem Ereignis in `hooks` genau einen passenden Eintrag ergänzen. Schema für ein Ereignis, Platzhalter durch getesteten plattformgerechten Befehl ersetzen:

```json
{"hooks":{"PreToolUse":[{"matcher":".*","hooks":[{"type":"command","command":"<Guard-Aufruf>"}]}]}}
```

- Andere Einstellungen und Hooks erhalten. Beispiel für einen selbst erstellten Node-Guard unter POSIX, vor JSON-Kodierung:
  - Codex über Git-Projektwurzel: `root=$(git rev-parse --show-toplevel) && node "$root/scripts/guard.mjs" hook`
  - Qwen Code: `node "${QWEN_PROJECT_DIR:?}/scripts/guard.mjs" hook`
- Unter Windows passende PowerShell-Aufrufe mit `Join-Path` erzeugen. Zeitlimits je Ereignis beachten. Code und wirksame Pfade prüfen lassen, Projekt und Hooks bewusst freigeben, neue Sitzung starten.
- Im Test-Worktree pro Client und gemischt prüfen: ein Aufruf je Ereignis, erster Schreiber erfolgreich, zweiter vor Dateizugriff blockiert, anderer Worktree frei, reguläres Ende gibt frei, Abbruch erhält Arbeit. Fehlerfall mit nicht erreichbarem Guard prüfen. Ohne nachgewiesene Blockade nur organisatorischen Schutz annehmen. IDE und laufende Prozesse bleiben außerhalb.
