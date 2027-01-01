## Steuerdateien bottom-up in inhaltlich zusammengehörige lokale Skills aufteilen
Steuerdateien (...md) bottom-up in inhaltlich zusammengehörige
lokale Skills aufteilen

Am Ende möchte ich alle Inhalte, die auch für ein anderes Projekt relevant sein könnten als separaten Skill vorliegen haben.
- Skills nur lokal im Projekt, sodass Folge-Agenten Änderungen dort weiter pflegen können.
- Die Skills sollten möglichst unabhängig sein, sodass man eine "beliebige" Auswahl in ein anderes (neues oder bestehendes) Projekt übernehmen kann.
- Die Skills sollten möglichst weitergegeben werden können - auf einen anderen Rechner, an einen anderen Entwickler.
- Ein Skill soll alles enthalten, was er braucht (Sub-Dateien).
  - Brauchen zwei potenzielle Skills dieselben Dateien (z.B. Skripte o.Ä.), dann besser bei einem einzelnen Skill belassen und nicht trennen. - Oder die benötigten Dateien auftrennen.
- Skills sollen projektunabhängig verwendbar sein.
- Wenn möglich Skills so schneiden, dass einige von ihnen technologie-unabhängig sind (z.B. auch für eine Java-Server-Anwendung oder für eine Angular- oder C#-Client-Server-Anwendung geeignet sind).

Skills auf Englisch benennen und auf Deutsch schreiben (knappe Formulierungen, Stichpunkte statt Fließtext).
- Skills standardmäßig benennen (Kleinbuchstaben, Minuszeichen)
- Wenn ein Skill technologieabhängig ist, dann Technologie im Skill-Namen nennen.

Skills dürfen keine Referenzen zu Lernluchs enthalten - diese Informationen bleiben als projektspezifische Steuerdateien in Lernluchs.

Vorher mit dem Entwickler abstimmen: Wie viele Skills werden sich in etwa ergeben?

Die Ergebnis-Qualität in diesem Projekt (Lernluchs) darf NICHT LEIDEN (das hat Vorrang).

### Auftrag und Abnahme

- Acht einzeln kopierbare deutschsprachige Skills einschließlich Skill-Pflege. Englische Tätigkeitsnamen, nur name und description, relative interne Links.
- Direkte Pflichtlinks im Index, Erkenntnisse beim Story-Abschluss prüfen. Testentwurf ohne TDD und Git-Integration nach Projektverfahren ermöglichen. Fast-forward bleibt hier Pflicht.
- Gemeinsamer Projektordner für Codex und Qwen Code. Auch für Jira und Java ohne feste Dateiablage oder Buildwerkzeuge geeignet.
- Projektpflichten über Index und Steuerdateien erhalten. Umfang vorher/nachher vergleichen, Regelabdeckung und Verweise prüfen.
- Reine Dokumentation, keine Vertikale. Keine Änderungen an Hooks, Laufzeit oder anderen Projekten. Bestehende automatische Sperre unabhängig von der Skill-Auswahl erhalten.
- Risiko selektiver Aktivierung durch verbindliche Lesepfade absichern. Dokumentationstest und manuelle Dokumentenabnahme. Kein fachliches RED/GREEN oder App-Test erforderlich.

### Nachweise

- Originalstory und verbleibendes Backlog mit Basis verglichen. Sechs Steuerdateien einschließlich Skills von 4.443 auf 4.851 Wörter (+9,2 %), ohne Storyverwaltung.
- 8/8 gültig (quick_validate), als aktive Repo-Skills in Codex CLI 0.163.0 und mit dem Skill-Loader aus Qwen Code 0.26.8 erkannt. Direkte Indexpfade und 96 lokale Verweise geprüft. Alle 24 Smells erhalten.
- Manueller Durchlauf mit Android-Favoriten aus Jira, ohne App-Build oder Veröffentlichung. Testentwurf auch nach Implementierung möglich. Squash-Merge im Zielprojekt möglich, hier bleibt Fast-forward Pflicht. Beide Erkenntnisse in bestehende Skills übernommen.
- Dokumentationstest grün (1), Whitespace geprüft. Keine Garantie automatischer Auswahl. Dokumentenabnahme und Commit-Freigabe erfolgt.
