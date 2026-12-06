# Änderungs-Specs und Archiv

## Eine Backlog-Story vollständig umsetzen

„Wir wollen Story 1 implementieren“ beauftragt die erste [Backlog-Story](../product/story-backlog.md):
Refinement → Aktivierung → Umsetzung → Prüfung. Diese Übergänge brauchen keinen weiteren Auftrag.
Neue Ideen in Umsetzungsreihenfolge ins Backlog aufnehmen.

1. Story nach [Refinement](#erste-backlog-story-vorbereiten) klären.
2. Arbeitsort und Schreibbesitz nach dem [Worktree-Ablauf](../quality/worktrees.md) prüfen; die geklärte Story als aktive Spec übernehmen und aus dem Backlog entfernen.
3. Nach [TDD und Spec-Nachweisen](#tdd-und-spec-nachweise) umsetzen und den endgültigen Stand nach [Qualitätsstrategie](../quality/verification-strategy.md#prüfumfang-und-nachweise) prüfen.
4. Änderung nach [Abschluss und Archivierung](#abschluss-und-archivierung) zur Abnahme bereitstellen.

Bei ausdrücklich auf Refinement oder Aktivierung begrenztem Auftrag dort enden.

## Erste Backlog-Story vorbereiten

Ziel, Umfang, Abnahme und betroffene Vertikalen bestimmen. Den Auftrag
und die vorhandenen Vorgaben für die Klärung nutzen. Offene
umsetzungsrelevante Fragen vor Aktivierung mit dem Nutzer klären.
Ergebnisse im [Backlog](../product/story-backlog.md) festhalten.

Produktstories liefern im Browser nachvollziehbaren Geschäftswert in vertikalen,
ergebnisorientierten Schritten. Interne Verträge, Datenbestände oder Grundlagen
gehören zur jeweiligen Scheibe; technische Schichten nicht als Vorab-Stories bauen.
Reine verhaltenserhaltende Refactoring-Stories mit überprüfbarem Wartbarkeitsziel
und reine Dokumentations-Stories mit überprüfbarem Dokumentationsziel sind zulässig.
Auch sie liefern ein abgeschlossenes Ergebnis statt einer unfertigen technischen Schicht.

Bei „Aktiviere die erste Story“ oder „Erzeuge eine active Spec“:

1. Überschrift und vollständigen Inhalt wortgetreu nach `active/` übernehmen.
2. Übernahme prüfen, danach die Story vollständig aus dem Backlog entfernen.
3. Ziel/Nicht-Ziele, Vertikalen, Entscheidungen, Risiken, Abnahme und Nachweise ergänzen, analog zu [0005](implemented/0005-weave-next-learning-path.md). Noch nicht erbrachte Nachweise nicht als erledigt darstellen.
4. Noch nichts implementieren.

Die **eine** Spec liegt direkt unter `active/` und hat einen kurzen englischen Namen
ohne Datum oder Nummer. Nicht anwendbare Nachweise begründen.
Vor dem Commit keine offenen Platzhalter.

## Prüfung mit gezieltem Aufwand

Testorganisation, Runner und Gültigkeit von Nachweisen stehen in der
[Qualitätsstrategie](../quality/verification-strategy.md).

### TDD und Spec-Nachweise

Neue oder geänderte Teil-Features:

1. **RED:** Vor Implementierung einen aus fachlich korrektem Grund fehlschlagenden Test schreiben und ausführen; zuvor Testorganisation lesen.
2. **GREEN:** Kleinste Implementierung bis zum bestandenen Test.

Verhaltenserhaltendes Refactoring weist unverändertes Verhalten durch passende
grüne Prüfungen vor und nach dem Umbau nach; neue Anforderungen brauchen RED → GREEN.

Reine Dokumentations-Stories benötigen keine künstlichen RED-/GREEN-Tests.

Bei fachlichen Inhalten vor dem Coding knapp Aussage, möglichst primäre Quelle,
Prüftag und Unsicherheit festhalten. Quellen gebündelt prüfen; Inhaltsregeln gelten zusätzlich.
Die unabhängige fachliche Fragenprüfung nach den [Fragenregeln](../content/question-authoring.md#unabhängig-prüfen-und-validieren)
ist vom einmaligen Code-Subagentenreview getrennt; ihre Wiederholungsregeln bleiben bestehen.

## Abschluss und Archivierung

Die [Qualitätsstrategie](../quality/verification-strategy.md#prüfumfang-und-nachweise)
bestimmt die Form der Abnahme. Für beauftragte Integration gilt der
[Worktree-Ablauf](../quality/worktrees.md#eigene-änderungen-abbruch-und-integration).

Unmittelbar vor Commit Arbeitsbaum, gestagten Diff und Whitespace prüfen;
keine fremden Änderungen übernehmen. Test- und Freigaberückmeldungen in Git nur
als erfolgt vermerken, ohne Wortlaut oder persönliche Details.

Nach fertiger Änderung, grünen Prüfungen und manueller Abnahme die ausgefüllte
Spec direkt nach `implemented/` verschieben: nächste vierstellige Nummer nach
Abschlussreihenfolge, ohne Datums-/Commit-Kennung. Archivierte Specs nicht ändern;
Korrekturen erhalten eine neue Spec. Archivierung und Änderung gehören in denselben Commit.
