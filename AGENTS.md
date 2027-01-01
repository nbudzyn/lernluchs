# Arbeitsanweisungen für KI-Änderungen

Lies zuerst `docs/INDEX.md` und bestimme alle Pflichtlektüren für den Auftrag.
Bei Story-Arbeit lies danach die relevante aktive Spec oder Backlog-Story.
Lies die zutreffenden Abschnitte und die dort verlinkten Skills verbindlich,
auch wenn das Werkzeug sie nicht automatisch auswählt.

## Arbeitsort

Vor dem ersten Edit den [Einstiegscheck](docs/quality/worktrees.md#vor-dem-ersten-edit)
ausführen. Vorhandene Story-Arbeit erhalten, fremde Änderungen weder übernehmen noch stagen.
Vor jedem Commit mit Node 24 `node scripts/check-paths.mjs` ausführen.
Die [Hook-Einrichtung](docs/quality/worktree-setup.md#pfadprüfung) gilt auch für andere Werkzeuge.

Der Entwickler-Worktree `<ENTWICKLER_WORKTREE>` wird von Codex nicht verändert, auch nicht bei einem Auftrag zum Merge oder Push nach `origin/main`.

## Lokale Laufzeit

Unter Windows für Tests, Builds und App-Start [scripts/local.ps1](scripts/local.ps1)
verwenden. Für Installation und Sonderläufe gilt die [Node-24-Einrichtung](docs/quality/worktree-setup.md#node-24-unter-windows).
Keine globale Umstellung oder pauschale Sandbox-Freigabe.

## Vor jedem Lesen und Tool-Aufruf

- Freigegebene Einzelbefehle einzeln und unverändert aufrufen.
- Bei „erste Story“ nur bis zur nächsten gleichrangigen Backlog-Überschrift lesen.
- Vor Aktivierung gelten die Indexlinks. Lies keine unpassenden Specs.
- Verwende gelesene Dokumente in der Session wieder. Lies sie nur bei Änderungen oder konkreter Unsicherheit erneut.
- Begrenze umfangreiche Tool-Aufrufe auf eine konkrete offene Frage.
- Erfolg: nur Ergebnis, Exitcode, Anzahl und Laufzeit ausgeben. Fehler: nur betroffene Prüfungen mit vollständigen Fehlerdetails ausgeben.
  Exitcodes nie durch Ausgabekürzung verdecken.
- Melde knapp. Der Abschluss nennt Ergebnis, Prüfstatus und offene Schritte.

## Nicht verhandelbar

- Nur mit aktiver Spec nach dem [Story-Ablauf](docs/changes/README.md#eine-backlog-story-vollständig-umsetzen)
  implementieren. [Silent-Runner](docs/quality/verification-strategy.md#lokale-testaufrufe-und-ausgabe) und [Reviewvertrag](docs/quality/code-review.md) sind verbindlich.
- Vor Commit grüne lokale Pflichtsuite, positive manuelle Abnahme und ausdrückliche
  Commit-Freigabe einholen. [Integration und Push](docs/quality/worktrees.md#eigene-änderungen-abbruch-und-integration)
  nur auf gesonderten ausdrücklichen Auftrag aus dem eigenen Worktree, nie Force-Push.
- Pro Commit höchstens zwei fachliche Vertikalen ändern; App und Shared zählen nicht mit.
  Bei mehr als zwei betroffenen Vertikalen immer vorab den Entwickler fragen,
  möglichst schon beim Refinement, sonst vor einer Erweiterung des Umfangs.
- Neue Abhängigkeiten brauchen eine begründete Freigabe in der Spec.
- Persönlichen Fortschritt und Fehlermeldungen weder nach Git noch an externe Dienste schreiben.
- Persönlicher Zustand bleibt bis zu eigens spezifizierter, nutzergesteuerter Synchronisation lokal.
  Lies vor produktrelevanten Änderungen die Datenschutzvorgaben laut Index.
- Unsichere fachliche Aussagen anhand von Quellen prüfen und verbleibende Unsicherheit dokumentieren; nicht raten.
- Bei Fragen, Screenshot-Prüfungen und reiner Diagnose keine Dateien ändern.
