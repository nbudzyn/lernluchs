## Heruntergeladene und weitere Zusatzfolgen ergänzend integrieren

**Termin / erste Wiedervorlage: 29.11.2026 (Europe/Berlin), nach ausdrücklichem Fortsetzungssignal; weitere Übernahme nach Fertigstellung der beiden fehlenden Folgen.**

Die Zusatzfolgen zu Java-KI-Anwendungen, Agentenprotokollen, Altsoftware,
Tokenwerkzeugen, OKF, OpenRewrite, Modelllebenszyklen und Context7 nach dem
[Podcast-Ablauf](../content/notebooklm-podcasts.md) auf Fertigstellung prüfen.
Die fertigen Audios zu Java-KI-Anwendungen, Altsoftware und Tokenwerkzeugen wurden
am 28.11.2026 bereits lokal heruntergeladen und anhand von Dateikopf und Prüfsumme
verifiziert. Diese Downloads nicht wiederholen; lokale Dateien und Nachweise für
die weitere Übernahme verwenden. Speicherorte und Zuordnungen bleiben außerhalb
von Git. Die Integration dieser drei Folgen ist noch offen.
Weitere Folgen nach Fertigstellung lokal herunterladen und anschließend übernehmen;
der Download ist ausdrücklich Teil dieser Restarbeit.
Lokale Zuordnungen und vorhandene Themenlinks gemeinsam abgleichen; die vorstehende
Story liefert die noch fehlenden Beauftragungen. Vorhandene Aufträge erhalten und
keine Folge neu erzeugen, nur weil sie noch nicht fertig ist.

Fertige Folgen mit tatsächlicher Laufzeit, Deutsch, öffentlichem Audio-Link und
Prüftag als zusätzliche Sekundärquellen übernehmen; bestehende Podcasts und Links
erhalten. Quellenobergrenze und Reihenfolge vor bisherigen Sekundärquellen beachten.
Öffentliche fachliche Vorbereitung: [Podcast-Spec](../changes/implemented/0088-updated-topic-podcasts.md).
Konto-, Zuordnungs- und Erzeugungsdaten bleiben ausschließlich lokal.

Abnahme: alle acht Zusatzfolgen integriert, ohne alte Folgen zu ersetzen;
RED → GREEN für Inhaltsänderungen, genau ein fokussiertes Subagentenreview nach
letztem GREEN, grüne Pflichtsuite und lokaler Browsernachweis. Manueller Nutzertest
und ausdrückliche Commit-Freigabe bleiben erforderlich. Kein automatisches Polling
oder Terminauftrag; noch nicht fertige Folgen bei der Wiedervorlage offen benennen.
## Aktueller Umsetzungsumfang

- Basis: 5bcfc98 (aktualisiertes main einschließlich beider neuer Dokumentations-Commits). Eigener Branch codex/integrate-updated-topic-podcasts im zugewiesenen Worktree; Entwickler-Checkout unverändert.
- Ziel: alle bei der aktuellen einmaligen Prüfung fertigen Zusatzfolgen ergänzend in der Themenanzeige anbieten. Die ursprüngliche Gesamtplanung mit acht Folgen wird dafür aufgeteilt; noch nicht fertige oder noch nicht beauftragte Folgen verbleiben ausdrücklich im Backlog.
- Vertikale: ausschließlich Themen. Keine neuen Fragen, Abhängigkeiten oder Player; bestehende öffentliche Audio-Links öffnen nach Nutzeraktion extern.
- Quellenprüfung: fachliche Vorbereitung aus archivierter Spec 0088 bleibt maßgeblich. Hier öffentliche Erreichbarkeit, deutscher Titel, tatsächliche Laufzeit und Quellenanzahl der neuen Audio-Ausgaben prüfen; keine neuen fachlichen Thementexte erfinden.
- Datenschutz: Profile, Auftragszuordnung, Downloads und Wartedaten bleiben lokal außerhalb von Git. Nur öffentliche Audio-Metadaten in der Anwendung.
- Abnahme: neue Folgen zuerst innerhalb der Sekundärquellen; alle bisherigen Podcasts und stabilen Themen-IDs erhalten; keine doppelten URLs, höchstens zwanzig Quellen je Thema. Metadaten audio-summary/audio/secondary/de mit geprüftem Datum und tatsächlicher Dauer. Lokaler Browsernachweis und grüne Pflichtsuite.
- Redaktionelle Ausnahme beim Java-Thema: bereits zwanzig Quellen; für die zusätzliche Folge entfällt ausschließlich der allgemeine Spring-AI-Einstieg (https://docs.spring.io/spring-ai/reference/getting-started.html). Am 28.11.2026 geprüft: Einstieg zu Initializr, Repositories und BOM; keine Bindung aus Fragen oder Tests. Die vorhandenen konkreten API-, Release- und Upgrade-Quellen decken den Lernschwerpunkt weiterhin ab. Alle alten Audio- und Videoquellen bleiben erhalten; keine anderen Primärquellen entfallen.
- Tatsächlicher Umfang: sechs fertige Zusatzfolgen (Java-KI, Altsoftware, Tokenwerkzeuge, OKF, OpenRewrite, Modelllebenszyklen), alle heruntergeladen und ihre öffentlichen Audio-Ausgaben ohne Anmeldung geprüft. Titel, Laufzeit und Quellenanzahl am 28.11.2026 abgelesen. Offene Beauftragung und spätere Integration von Agentenprotokollen und Context7 bleiben im Backlog.

## Nachweise

- RED: bestehende Datenregressionen erweitert, gezielter Silent-Runner: 2 fachlich erwartete Fehlschläge, 25 übersprungen, 25,60 s, Exitcode 1. Neue Folgen fehlten und die bisherigen ersten Sekundärquellen standen noch an ihrer Stelle.
- GREEN: sechs öffentliche Audioquellen ergänzt, bestehende Audioquellen erhalten; Themen-Silent-Runner: 27 bestanden, 1,92 s, Exitcode 0. Vorhandene Tests prüfen die neuen ersten Sekundärquellen, tatsächliche Laufzeiten und den Erhalt bisheriger Podcasts.
- Genau ein fokussiertes Subagentenreview nach letztem GREEN durchgeführt: Diff gegen 5bcfc98 einschließlich neuer Spec, Themenkatalog, Datenregressionen und Backlog rein lesend geprüft. Keine belegten Fehler oder verhältnismäßigen Refactoring-Vorschläge; daher keine Reviewkorrekturen oder Ablehnungen. Keine zweite Runde.
- Abschließender Pflichtcheck (`npm run check`): grün, 91,91 s, Exitcode 0; darin 234 Unit-/Komponententests und 38 Inhaltsprüfungen bestanden, Formatierung, Lint, TypeScript, Runner-Selbsttests, Architektur, Lizenzen und Produktionsbuild grün. Lokale KI-Assets für 48 Themenpassagen vorbereitet und geprüft. Audit-Nachweis aus derselben Installation bleibt gültig: keine Abhängigkeiten oder Lockdateien geändert, keine Befunde ab high.
- Abschließende Browser-E2E: 88 bestanden (Desktop-Chromium, Mobil-Chromium und KI-Firefox), 73,00 s, Exitcode 0. Getrennte Tests mit echtem lokalem Modell: 42 bestanden, 13,64 s, Exitcode 0.
- Vertikalgrenze und Whitespace-Prüfung grün; ausschließlich Themen betroffen. Browsernachweis in Google Chrome lokal auf Port 5483: alle sechs Themen geöffnet, jeweils erste Sekundärquelle, öffentliche Ziel-URL, externes Öffnen, deutscher Titel, Laufzeit, Audiosymbol und sämtliche bisherigen Podcast-Links geprüft. Desktop 1280×900 und Mobilansicht 390×844 visuell geprüft; keine Layoutprobleme. Dateien und Screenshots bleiben lokal außerhalb von Git.
- Manueller Nutzertest positiv abgenommen; ausdrückliche Commit- und Push-Freigabe erfolgt.
- Story abgeschlossen und als 0089 archiviert. Abschließende Freigabe- und Archivierungsnachweise ändern keine relevanten Testeingaben; die grünen Prüfungen bleiben gültig.

## Öffentlich geprüfte Audio-Ausgaben

Alle Links am 28.11.2026 ohne Anmeldung mit sichtbarer Audiowiedergabe geprüft. Deutsche Erzeugungskonfiguration, Titel, tatsächliche Laufzeit und Quellenanzahl abgeglichen; keine neue fachliche Aussage in den Thementexten.

| Thema | Zusatzfolge | Laufzeit |
| --- | --- | --- |
| java-ai-applications | [Spring AI 2.1 Upgrade und Breaking Changes](https://notebook.google.com/notebook/ee75ad0f-61d0-4895-a97d-d1cd5deb36a7/artifact/416e4209-b5f3-4fff-a57c-b8cbd604faf3) | 25:12 |
| design-and-legacy-specification | [Wie der Archäologie-Prompt Legacy-Code rettet](https://notebook.google.com/notebook/8382adb5-cf70-4292-8606-063ded9faec9/artifact/b4a39ffa-e0bc-4176-82f7-e7b3e0b9613a) | 12:58 |
| token-efficiency-tools | [Token-Explosion bei KI-Coding-Agenten stoppen](https://notebook.google.com/notebook/2bd3ad40-6db7-4ef5-8dac-350448099a89/artifact/d6ff40b6-78ec-47f6-bf4c-1d58bd14af6d) | 23:22 |
| open-knowledge-format | [Vertrauen in KI-Dokumentation mit OKF v0.3](https://notebook.google.com/notebook/f4fdeb4c-1bf6-4afb-a262-575ee3d26afe/artifact/88fad341-ba98-4457-8af3-b5bbf3c5e42f) | 28:26 |
| refactorings-and-migrations-with-openrewrite | [Spring Boot 4 Migration mit OpenRewrite](https://notebook.google.com/notebook/36d5b562-aed2-4927-85ea-eccb53409037/artifact/7a6fd3f0-fcc1-4fa3-9c16-e7e91655a9d3) | 18:12 |
| model-and-api-lifecycle | [Die Illusion statischer Modell-IDs in KI-APIs](https://notebook.google.com/notebook/5baa409a-dcbf-4afb-858c-7508f2411dba/artifact/221e6e34-b7f9-48c6-b429-515667650442) | 21:11 |
