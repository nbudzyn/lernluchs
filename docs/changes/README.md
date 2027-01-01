# Änderungs-Specs und Archiv

## Eine Backlog-Story vollständig umsetzen

„Wir wollen Story 1 implementieren“ beauftragt alle Schritte für die erste
[Backlog-Story](../product/story-backlog.md), sofern nicht ausdrücklich begrenzt.

1. [Verfeinern und aktivieren](#erste-backlog-story-vorbereiten). Vor Aktivierung [Arbeitsort und Schreibbesitz](../quality/worktrees.md) prüfen.
2. [Testgetrieben umsetzen](#tdd-und-spec-nachweise).
3. [Abschluss](#abschluss-und-archivierung) einschließlich [Pflichtprüfungen](../quality/verification-strategy.md#prüfumfang-und-nachweise) durchführen und zur Abnahme vorlegen.

## Erste Backlog-Story vorbereiten

[Markdown-Specs verwalten](../../.agents/skills/manage-markdown-specs/SKILL.md).
[Story verfeinern](../../.agents/skills/refine-user-stories/SKILL.md), betroffene Vertikalen und Ergebnis im Backlog festhalten.
Produktstories liefern im Browser nachvollziehbaren Geschäftswert. Reines Refactoring und Dokumentation sind zulässig.

Bei Aktivierung genau eine Spec direkt in `active/`, kurzer englischer Name ohne Datum oder Nummer.
Aufbau wie [0005](implemented/0005-weave-next-learning-path.md). „Erzeuge eine active Spec“ beauftragt nur die Aktivierung.

## TDD und Spec-Nachweise

[Testgetrieben entwickeln](../../.agents/skills/implement-with-tdd/SKILL.md).
RED und grüne Prüfungen einmal in der aktiven Spec nachführen.
Nach dem letzten GREEN gilt der [Reviewvertrag](../quality/code-review.md).

Bei fachlichen Inhalten vor dem Coding knapp Aussage, möglichst primäre Quelle,
Prüftag und Unsicherheit festhalten. Quellen gebündelt prüfen; Inhaltsregeln gelten zusätzlich.
Die unabhängige fachliche Fragenprüfung nach den [Fragenregeln](../content/question-authoring.md#unabhängig-prüfen-und-validieren)
ist vom einmaligen Code-Subagentenreview getrennt; ihre Wiederholungsregeln bleiben bestehen.

## Abschluss und Archivierung

Vor den Abschlussprüfungen jeder Story nach besseren Verfahren und vermeidbaren
Umwegen suchen. Bei dauerhafter Erkenntnis [Skills pflegen](../../.agents/skills/maintain-agent-skills/SKILL.md)
anwenden und Verfahrensänderungen mit dem Entwickler abstimmen. Sonst kein Eintrag.

[Abnahme](../../.agents/skills/prepare-change-handoff/SKILL.md) gemäß
[Qualitätsstrategie](../quality/verification-strategy.md#prüfumfang-und-nachweise) vorbereiten.
Für beauftragte Integration gilt der [Worktree-Ablauf](../quality/worktrees.md#eigene-änderungen-abbruch-und-integration).

Nach Prüfungen und Abnahme die vollständige Spec im selben Commit nach `implemented/` verschieben.
Nächste vierstellige Nummer in Abschlussreihenfolge, ohne Datum oder Commit-Kennung.
