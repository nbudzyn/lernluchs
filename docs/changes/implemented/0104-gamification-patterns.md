## Gamification Patterns auflisten, dann jeweils vorschläge für LL, dann Stories
20 Gängige Gamification Patterns auflisten priorisiert nach Häufigkeit der Verwendung und Erfolgsaussichten

Dann jeweils für jedes Pattern Vorschläge an den Entwikckler, wie es in Lernluchs integriert werden könnte

Nach Abstimmung mit dem Entwickler konkrete Stories anlegen, priorisiert nach Erfolgsaussichten für erhöhte Leselust und erhöhten Lernerfolg

## Ziel und Nicht-Ziele

Reine Dokumentations-Story: 20 verbreitete Gamification-Patterns mit Quellen,
Verbreitungseinordnung, konkreter Lernluchs-Idee und begründeter Priorität für
Leselust und Lernerfolg zur Auswahl vorlegen. Nach der Entwicklerauswahl daraus
abgeschlossene, priorisierte Backlog-Stories formulieren und bestehende Stories
gezielt ergänzen. Abschlussentscheidung: Ergebnisse übernehmen und nur eine
kurze Folgestory am Backlog-Ende anlegen; konkrete Auswahl und Umsetzung werden
auf später verschoben. Damit ist die Recherche-Story abgeschlossen.

Keine App-Implementierung, neuen Lerninhalte, Abhängigkeiten oder persönlichen
Nutzungsdaten. Betroffene fachliche Vertikalen: keine; spätere Produktstories
bestimmen ihre Vertikalen einzeln.

## Entscheidungen und Risiken

- Arbeitsort: zugeordneter paralleler Codex-Worktree
  `C:\Users\nbudzyn\.codex\worktrees\49f7\lernluchs`, Branch
  `codex/gamification-patterns`. Einstieg geprüft: sauber, keine aktive Spec,
  kein fremder Schreibbesitz; nach Remote-Aktualisierung lokales `main` und
  `origin/main` identisch. Schreibbesitz für diese Sitzung bestätigt.
- Ergebnis: [Patterns und Vorschläge](../../product/gamification-patterns.md).
- Forschungshäufigkeit ist keine Marktverbreitung. Für fünf ergänzende Patterns
  fehlt ein vergleichbarer Häufigkeitswert; keine erfundene Gesamtrangliste.
- Erfolgseinschätzungen sind Produkt-Hypothesen. Studien zu Elementkombinationen
  belegen keinen isolierten Effekt eines einzelnen Patterns für Lernluchs.
- Persönlicher Zustand bleibt lokal; keine Analytics oder soziale Infrastruktur.
  Bestehende Lernziel-Stories werden bei einer Auswahl wiederverwendet.

## Abnahme

- Genau 20 nummerierte Patterns mit Erklärung, Verbreitungsbeleg oder expliziter
  Evidenzgrenze und je einer konkreten Lernluchs-Idee.
- Leselust und Lernerfolg getrennt einschätzen; Priorität, Risiken und aktuelle
  Produktanschlüsse nachvollziehbar darstellen.
- Quellenprüfung mit Prüftag, Aussage und Unsicherheit dokumentieren.
- Ergebnisse sind abgenommen. Gemäß Abschlussentscheidung hält eine kurze
  Folgestory am Backlog-Ende die spätere Auswahl und Umsetzung offen.

## Nachweise und Stand

- Recherche am 06.12.2026: Quellen und Grenzen im Ergebnisdokument festgehalten.
- Original-Story vor Ergänzungen wortgetreu übernommen und anschließend aus dem
  Backlog entfernt.
- RED/GREEN und Code-Subagentenreview entfallen für diese reine Dokumentations-Story.
- Dokumentationsprüfung mit Node 24.22.1 und prozesslokalem SWC-Cache:
  `npm run --silent test:docs` — PASS, 1 Test, 15,94 s, Exitcode 0
  (Abschlussstand einschließlich Folgestory).
- Inhaltlich geprüft: genau 20 Patterns und 20 zugehörige Vorschläge,
  getrennte Nutzenbewertungen, vollständige Prioritätsgruppen, Grenzen der
  Quellen und Überschneidungen mit bestehenden Lernziel-Stories.
  Originalübernahme automatisiert verglichen; `git diff --check` grün.
- Keine App-E2E oder Browserprüfung erforderlich: ausschließlich Dokumentation.
- Manuelle Dokumentenabnahme und Freigabe für Abschluss, Commit und Push erfolgt.
- Kurze Folgestory am Backlog-Ende ergänzt; die Ergebnisse bleiben als
  Entscheidungsgrundlage erhalten. Keine Produktauswahl oder Implementierung
  für den Abschluss erforderlich.
