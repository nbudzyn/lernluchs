# Welcher Skill hilft mir?

Kopiere den gewünschten Ordner komplett nach `.agents/skills/` im Zielprojekt.
Jeder funktioniert einzeln. Für Pflichtabläufe den Skill in den Projektregeln verlinken.
Werkzeuge und Hooks werden beim Kopieren nicht installiert.

## Zusammenarbeit und Anforderungen

| Skill | Problem | Vorgehen |
|---|---|---|
| [refine-user-stories](../.agents/skills/refine-user-stories/SKILL.md) | Ticket zu groß oder unklar | Nutzbare Schritte und prüfbare Ergebnisse ausarbeiten. |
| [manage-markdown-specs](../.agents/skills/manage-markdown-specs/SKILL.md) | Backlog und Stand laufen auseinander | Story einmal übernehmen, Nachweise in der Spec führen und archivieren. |
| [manage-agent-instructions](../.agents/skills/manage-agent-instructions/SKILL.md) | Agent liest und meldet zu viel | Lektüre eingrenzen, Erfolg verdichten, Fehlerdetails erhalten. |
| [organize-project-instructions](../.agents/skills/organize-project-instructions/SKILL.md) | Regeln widersprechen sich | Zuständigkeiten und Lesepfade an Beispielaufträgen prüfen. |
| [maintain-agent-skills](../.agents/skills/maintain-agent-skills/SKILL.md) | Wiederkehrende Umwege | Erkenntnisse einordnen, Verfahren aktualisieren und einzeln erproben. |
| [evaluate-technology-adoption](../.agents/skills/evaluate-technology-adoption/SKILL.md) | Unklarer Nutzen eines Werkzeugs | Zehn Belegarten gewichten, Aufwand bis zur Abnahme vergleichen. |

## Entwurf und Qualität

| Skill | Problem | Vorgehen |
|---|---|---|
| [design-vertical-slice-architecture](../.agents/skills/design-vertical-slice-architecture/SKILL.md) | Änderungen greifen in fremde Module | Fachliche Besitzer und schmale Verträge festlegen. |
| [enforce-typescript-module-boundaries](../.agents/skills/enforce-typescript-module-boundaries/SKILL.md) | Verdeckte TypeScript-Abhängigkeiten | Importgraph mit dependency-cruiser, Syntax mit SWC prüfen. |
| [implement-with-tdd](../.agents/skills/implement-with-tdd/SKILL.md) | Neue Logik ohne Fehlernachweis | Test zuerst scheitern lassen, minimal umsetzen, grün prüfen. |
| [design-regression-tests](../.agents/skills/design-regression-tests/SKILL.md) | Doppelte Tests, unklare Fehler | Fälle je Regel bündeln und isoliert auswerten. |
| [run-silent-vitest-playwright-tests](../.agents/skills/run-silent-vitest-playwright-tests/SKILL.md) | Testausgabe überflutet den Chat | Node-Runner für Vitest oder Playwright mit JSON und Exitcodes einrichten. |
| [review-code-changes](../.agents/skills/review-code-changes/SKILL.md) | Review verliert den Fokus | Diff und Lesegrenzen festlegen, Risiken mit Fowler-Raster prüfen. |
| [plan-verification](../.agents/skills/plan-verification/SKILL.md) | Unnötige Wiederholungen oder veraltete Ergebnisse | Geänderte Eingaben den betroffenen Prüfungen zuordnen. |
| [prepare-change-handoff](../.agents/skills/prepare-change-handoff/SKILL.md) | Unklarer Freigabestand | Abnahmeschritte und getrennte Freigaben festhalten. |

## Git und Sicherheit

| Skill | Problem | Vorgehen |
|---|---|---|
| [manage-git-worktrees](../.agents/skills/manage-git-worktrees/SKILL.md) | Parallele Änderungen kollidieren | Git-Arbeitsorte trennen und Integration absichern. |
| [enforce-git-worktree-locks](../.agents/skills/enforce-git-worktree-locks/SKILL.md) | Zwei Agenten schreiben gleichzeitig | Guard für Codex oder Qwen Code einrichten und Sperrwirkung testen. |
| [scan-git-secrets-with-gitleaks](../.agents/skills/scan-git-secrets-with-gitleaks/SKILL.md) | Geheimnisse in Commits | Mit Gitleaks Bereich oder Historie prüfen, Befunde schwärzen. |
| [scan-npm-dependencies-with-osv](../.agents/skills/scan-npm-dependencies-with-osv/SKILL.md) | Paketliste soll lokal bleiben | npm-Lockdatei offline mit OSV-Scanner und Tagesdatenbank prüfen. |
