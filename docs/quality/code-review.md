# Subagentenreview nach jeder Story

## Zeitpunkt und Verantwortung

Nach dem letzten GREEN genau ein fokussiertes Subagentenreview vor den
abschließenden Prüfungen. Reine Dokumentations-Stories prüft der Hauptagent
selbst auf Inhalt, Verweise und Konsistenz. Nur der Hauptagent editiert.

## Umfang und Qualitätsmaßstab

[Änderungen prüfen](../../.agents/skills/review-code-changes/SKILL.md)
einschließlich der dort verlinkten 24 Code Smells. Umfang auf die genannten
Vertikalen sowie App und Shared begrenzen.

- Einfache, idiomatische TypeScript-Lösungen bevorzugen. Gleiche fachliche Lösungen innerhalb einer Vertikale höchstens zweimal. Technischen Code ab der dritten Wiederholung an zulässiger Stelle bündeln.
- React und TypeScript sinngemäß prüfen. Datentypen, Props und Re-Exports allein belegen keinen Smell. Keine künstlichen Vererbungsbefunde.

## Verbindliche Lesegrenzen

Neuen Reviewer mit eigenem Kontext ohne Chat-Historie starten
(`spawn_agent` mit `fork_turns="none"`). Die Lesegrenzen aus dem Skill
ausdrücklich im Auftrag verbindlich machen.

## Übergabe und Rückgabe

- Den Auftrag aus dem Skill um Reviewvertrag, absoluten Arbeitsort, Basis-Commit, aktive Spec und betroffene Bereiche ergänzen. Alle Änderungen seit der Basis einbeziehen.
- Keine separate „Akzeptiert“-Bestätigung oder zusätzliche Reviewrunde.
- Umfang, Ergebnis und Entscheidungen in der aktiven Spec dokumentieren. Danach den endgültigen Stand prüfen.
