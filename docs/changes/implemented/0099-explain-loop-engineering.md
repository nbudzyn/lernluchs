# Loop Engineering am Beispiel einer CI-Schleife erklären

## Ziel und Abnahme

Das Thema `coding-harness-design` erklärt den Unterschied zwischen der internen
Werkzeugschleife des Agenten und einem vom Team eingerichteten, wiederkehrenden
Ablauf. Ein Spring-CI-Beispiel zeigt Auslöser, begrenzten Auftrag, überprüfbaren
Befund, Ende und Übergabe. Lesende können entscheiden, wann sich der zusätzliche
Ablauf gegenüber einem einzelnen Auftrag lohnt.

Betroffene Vertikale: Themen. Die Ergänzung bleibt im bestehenden Thema, sodass
ID, Lernpfade und Quellenbindungen vorhandener Lernchecks erhalten bleiben.
Keine neuen Abhängigkeiten. Browserabnahme: „Loop Engineering“ im Textfilter
suchen, das Harness-Thema öffnen und Beispiel sowie die Quellenlinks prüfen.

## Fachliche Recherche

Prüftag: 06.12.2026. Gesucht wurden Primärbelege aus dem vergangenen Halbjahr,
die die Schleife für Coding-Agenten als konkreten Arbeitsablauf beschreiben.

- [Addy Osmani, Loop Engineering](https://addyosmani.com/blog/loop-engineering/)
  (Juni 2026) beschreibt seine CI-Triage mit Auslöser, gespeichertem
  Arbeitsstand, getrenntem Review und Übergabe. Produktspezifische Befehle und
  Aussagen über die Zukunft der Arbeitsweise bleiben außen vor.
- [Pang et al., Loop Engineering](https://arxiv.org/abs/2611.18571)
  (arXiv nennt als Einreichung den 24.07.2026) berichten aus einem
  Produktivprojekt und zeigen, wie ein neuer Commit bisherige Prüfbelege
  entwertet. Eine einzelne Fallstudie liefert keinen allgemeinen
  Produktivitäts- oder Sicherheitsnachweis. Das Spring-Beispiel ist eine
  redaktionelle Übertragung.
- [OpenAI, Production monitoring with Codex](https://developers.openai.com/blog/production-monitoring-with-codex)
  (24.11.2026) beschreibt einen Ablauf vom Alarm über lesende Diagnose und
  menschliche Freigabe zur Überprüfung der Wiederherstellung anhand vereinbarter
  Messwerte. Die Quelle belegt das vom Anbieter beschriebene Verfahren.

## Nachweise

- RED: Gezielter Themenlauf, 25 bestanden, 2 erwartungsgemäß fehlgeschlagen.
  Redaktioneller Prüftag und beide neuen Inhalts- und Quellenbezüge fehlten.
  Vor der November-Ergänzung fehlten im gezielten RED auch das
  Betriebskriterium und dessen Originalquelle (1 erwarteter Fehler).
- GREEN: Inhaltsvalidierung einschließlich bestehender Fragen- und
  Quellenbindungen, 38 bestanden.
- Fokussiertes Subagentenreview einschließlich der späteren Quellenprüfung.
  Das Spring-Beispiel zeigt, wie die letzte Testausgabe die nächste Prüfung
  eingrenzt. Der Betriebsablauf nennt die Messung nach dem Eingriff.
- Browserstichprobe in Edge: „Loop Engineering“ liefert genau das Harness-Thema.
  Die Detailansicht zeigt das Spring-CI-Beispiel, die ergänzte Betriebspassage
  und alle drei Primärquellen mit den geprüften Ziel-URLs.
- Der aktuelle Sammellauf `npm run --silent check` war grün (252 Unit- und
  Komponententests, 38 Inhaltsprüfungen, Build, Exitcode 0).
- Die aktuelle vollständige lokale E2E-Suite mit zwei Workern war grün
  (92 bestanden, Exitcode 0).
- Die beiden CI-Modelltests der Themensuche waren lokal grün
  (42 bestanden, Exitcode 0).
- Der lokale OSV-Offline-Scan prüfte 246 Pakete ohne Treffer (Exitcode 0).
  Die CI-Umstellung liegt im separaten CI-Branch. Manuelle Abnahme erfolgt.
