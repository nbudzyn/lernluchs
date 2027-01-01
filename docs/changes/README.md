# Änderungs-Specs und Archiv

## Eine Backlog-Story vollständig umsetzen

„Wir wollen Story 1 implementieren“ beauftragt alle Schritte für die erste
[Backlog-Story](../product/story-backlog.md), sofern nicht ausdrücklich begrenzt.

1. [Verfeinern und aktivieren](#erste-backlog-story-vorbereiten). Vor Aktivierung [Arbeitsort und Schreibbesitz](../quality/worktrees.md) prüfen.
2. [Testgetrieben umsetzen](#tdd-und-spec-nachweise).
3. [Abschluss](#abschluss-und-archivierung) einschließlich [Pflichtprüfungen](../quality/verification-strategy.md#prüfumfang-und-nachweise) durchführen und zur Abnahme vorlegen.

Neue Ideen in Umsetzungsreihenfolge ins Backlog aufnehmen.

## Erste Backlog-Story vorbereiten

[Story verfeinern](../../.agents/skills/refine-user-stories/SKILL.md).
Betroffene Vertikalen bestimmen und Ergebnis im [Backlog](../product/story-backlog.md) festhalten.
Produktstories müssen im Browser nachvollziehbaren Geschäftswert liefern.
Reine Refactoring- und Dokumentations-Stories sind zulässig.

Zur Aktivierung:

1. Überschrift und vollständigen Inhalt wortgetreu nach `active/` übernehmen.
2. Übernahme prüfen, danach die Story vollständig aus dem Backlog entfernen.
3. Ziel/Nicht-Ziele, Vertikalen, Entscheidungen, Risiken, Abnahme und Nachweise ergänzen, analog zu [0005](implemented/0005-weave-next-learning-path.md).
4. Bei reinem Aktivierungsauftrag („Aktiviere die erste Story“, „Erzeuge eine active Spec“) hier enden.

Die **eine** Spec liegt direkt unter `active/` und hat einen kurzen englischen Namen
ohne Datum oder Nummer. Nicht anwendbare Nachweise begründen.
Vor dem Commit keine offenen Platzhalter.

Zentrale Dokumente erst mit der Umsetzung um geltende Entscheidungen und Nachweise ergänzen.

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

Nach fertiger Änderung, grünen Prüfungen und manueller Abnahme die ausgefüllte
Spec direkt nach `implemented/` verschieben: nächste vierstellige Nummer nach
Abschlussreihenfolge, ohne Datums-/Commit-Kennung. Archivierte Specs nicht ändern;
Korrekturen erhalten eine neue Spec. Archivierung und Änderung gehören in denselben Commit.
