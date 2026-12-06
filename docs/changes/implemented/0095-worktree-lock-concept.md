# Schreibsperren-Konzept prüfen
Was bewirkt das Schreibsperrenkonzept? Welche Fehler verhindert es? Ist es nötig?

Mehrere Agenten sollen parallel auf diesem Rechenr arbeiten können. End-to-End-Tests (und Modelltests) sollen sich nicht gegenseitig stören
(getrennte Umgebungen oder aufeinander warten).

## Ziel und Abnahme

Die Leitfäden erklären anhand der bestehenden Implementierung, welche Fehler die
Schreibsperre verhindert, welche Annahmen für ihren Schutz gelten und wann getrennte
Worktrees oder zeitlich getrennte Läufe nötig sind. Die Anleitung deckt E2E,
Modellvorbereitung, Modelltests und optionale Berichte ab.

## Umfang und Entscheidung

Reine Dokumentations-Story, ohne betroffene fachliche Vertikalen. Die
Schreibsperre bleibt für die Wiederverwendung desselben Codex-Worktrees sinnvoll.
Parallele Story-Arbeit nutzt getrennte Worktrees. Die Testisolation erfolgt über
eigene Arbeitsverzeichnisse und Ports, getrennte Artefaktziele sowie bei Bedarf
zeitlich getrennte Ausführung. Änderungen an Hooks, Test-Runnern und
Modellverarbeitung gehören nicht zu dieser Konzeptprüfung.

Der [Worktree-Einstiegscheck](../../quality/worktrees.md#vor-dem-ersten-edit)
ist die Pflichtlektüre für den Start. Der Index verweist je nach Auftrag auf
die passenden Abschnitte. Das [Konzept](../../quality/worktree-lock-concept.md)
bündelt Schutzwirkung, Grenzen und Testisolation zum gezielten Nachlesen.

## Nachweise

- Die Leitfäden mit Hook-Definition, Guard, Silent-Runner, Portkonfiguration
  und lokalen Modell-Fixtures abgeglichen. Die aktive Spec übernimmt die
  bisherige Story vollständig. Der Backlog-Eintrag wurde entfernt.
- `npm run --silent test:docs` nach Straffung des Lesewegs: 1 bestanden,
  1,78 s, Exitcode 0. Zusätzlich 18 Worktree-Links und Abschnittsanker geprüft.
- `npm run --silent test:unit -- scripts/worktree-guard.test.mjs tests/quality/local-servers.test.ts`:
  27 bestanden, 55,98 s, Exitcode 0.
- `git diff --check`: Exitcode 0.
- Reine Dokumentationsänderung. RED/GREEN, Subagentenreview und
  Browserabnahme entfallen. Reale parallele E2E- und Modellläufe waren
  nicht Teil der Prüfung.
- Manuelle Dokumentenabnahme und Commit-Freigabe erfolgt.
