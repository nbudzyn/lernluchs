## Zusätzliche Podcasts zu aktualisierten Themen erstellen

Aufbauend auf der Quellenprüfung „Themen aktualisieren“ zusätzliche Podcasts zu wesentlichen Änderungen erstellen. Bestehende Podcasts erhalten; die neuen Folgen auf den unten genannten geänderten oder neuen Primärquellen aufbauen. Vor Produktion Aktualität und Nutzungsumfang erneut prüfen. Reihenfolge nach Wartungs- und Migrationsrisiko:

1. **Java-KI-Anwendungen:** Spring AI 2.1/2.0.3, Boot 4.2, Session Memory und DecisionModel; verfügbare Funktionen von angekündigtem Spring AI Agent unterscheiden. [GA 20.11.2026](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/) und [Upgrade Notes](https://docs.spring.io/spring-ai/reference/upgrade-notes.html).
2. **Agentenprotokolle:** Java SDK 2.2.0, moderne/ältere MCP-Revision und ACP stable/unstable unterscheiden; konkrete Releasebelege statt veralteter Roadmap. [SDK-Release](https://github.com/modelcontextprotocol/java-sdk/releases/tag/v2.2.0), [ACP-Changelog](https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md).
3. **Altsoftware verstehen und sicher weiterentwickeln:** reproduzierbarer Ausgangszustand, echte Ausführungspfade und schrittweise Java-Restaurierung; Fachfehler nicht konservieren. [Malykhin, Juli 2026](https://www.martinfowler.com/articles/archaeologist-copilot.html), neu ergänzter älterer Praxisbericht.
4. **Tokenwerkzeuge und Datenfluss:** Caveman Code wieder aktiv; Skill, Kompression, Routing und Telemetrie trennen, Herstellerbenchmarks eingrenzen. [Aktuelle Projektquelle](https://github.com/JuliusBrussee/caveman).
5. **OKF 0.3:** neue Projektheimat, Linkauflösung und Gültigkeit von Prüfereignissen nach Inhaltsänderungen; v0.2 als historischen Vertrag einordnen. [Neue Spezifikation](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md).
6. **OpenRewrite-Migrationen:** Boot 4, Framework/Security, aussagekräftige Bestandstests und konkrete Rezeptlizenz. [Boot-4-Rezeptdefinition](https://github.com/openrewrite/rewrite-spring/blob/main/src/main/resources/META-INF/rewrite/spring-boot-40.yml), neu ergänzte Quelle.
7. **Modelllebenszyklen:** automatische Anbieterumleitungen trotz unveränderter Modell-ID; angekündigten Termin vom beobachteten Verhalten unterscheiden. [Gemini-Abkündigungen](https://ai.google.dev/gemini-api/docs/deprecations).
8. **Versionsdokumentation mit Context7:** verified-Version und Fallback auf aktuelle Dokumentation bei fehlendem Index; Altversionen gegen Originalreferenz prüfen. [Aktualisierter API-Guide](https://github.com/upstash/context7/blob/master/docs/api-guide.mdx).

Abnahme: zusätzliche statt ersetzte Folgen, fachlich abgegrenzte Skripte, geprüfte Primärquellen und Prioritäten; Produktion und Integration nach dem NotebookLM-Podcast-Ablauf. Keine neuen Lernfragen als Nebenarbeit.

## Umsetzung

- Status: abgeschlossen und zur Archivierung freigegeben. Die verbleibende Beauftragung sowie Prüfung und Integration sind ausdrücklich in neue Backlog-Stories ausgelagert.
- Ziel: acht zusätzliche deutsche Folgen in der vorgegebenen Priorität, fachlich auf die aktualisierten Primärquellen begrenzt. Bestehende Folgen bleiben erhalten.
- Vertikale: Themen; keine Lernfragen, keine neuen Abhängigkeiten oder App-Funktionen.
- Entscheidungen: nach Nutzerpräzisierung bestehende Notebooks verwenden, soweit ihre Quellenobergrenze die Ergänzung zulässt. Nur fehlende Primärquellen hinzufügen; bestehende Quellen und Audios nicht überschreiben oder entfernen. Bei Schwierigkeiten ist ein neues Notebook ausdrücklich erlaubt, insbesondere wenn der aktuelle Text geänderter Webquellen sonst nicht verlässlich importiert werden kann. Für jeden Audio-Auftrag ausschließlich die unten festgelegten Quellen gezielt auswählen, nicht standardmäßig alle Notebook-Quellen. Eine bereits gestartete Zusatzfolge nicht erneut beauftragen. Stichtag 28.11.2026 und Zeitraum 28.05.–28.11.2026; Standardlänge, Wunschdauer etwa 35 Minuten. Quellenstatus und Grenzen ausdrücklich im Fokusfeld behandeln. Keine Wiederholung der bisherigen breiten Grundlagenfolgen.
- Datenschutz: Browserprofil, Zuordnungen, Auftragsstatus, Kontingente und Diagnosen ausschließlich lokal außerhalb von Git. Nur öffentliche fachliche Quellenprüfung und Ergebnisse in dieser Spec.
- Abnahme dieses Abschlusses: fachliche Vorbereitung, lokale Downloads der fertigen Audios und dokumentierte Übergabe sämtlicher Restarbeiten; manuelle Dokumentenabnahme erfolgt. Die ursprüngliche Produktabnahme mit öffentlichen Audio-Links, Deutsch, tatsächlicher Laufzeit, Prüftag, ergänzender Quellenreihenfolge und lokalem App-Browsernachweis gehört zur Integrations-Folgestory.
- Risiken: veränderliche Quellen, Importlücken und abweichende NotebookLM-Oberfläche; bei wesentlichen Lücken zurückstellen und keinen unklaren Auftrag erneut absenden.
- Benennung: nach weiterer Nutzerpräzisierung neue Notebooks mit Datum im Namen, Format `<Thementitel> - Primärquellen - 2026-11-28`; bestehende Notebook-Namen erhalten.

## Nachweise

- Worktree-Start: sauberer eigener Worktree, keine aktive Spec oder Schreibsperre; Remote aktualisiert und main/origin/main identisch.
- Quellenprüfung: fachliche Schwerpunkte unten gegen die Originalquellen geprüft am 28.11.2026. Import-, Auswahl- und Erzeugungsnachweise bleiben lokal; die abschließende Prüfung und Integration erfolgt in den Folgestories.
- Dokumentationstest: 1 bestanden, 1,67 s, Exitcode 0. Installation mit vorhandener Node-24-Laufzeit; npm audit ohne Befund ab Schweregrad high, Exitcode 0.
- RED → GREEN und Code-Subagentenreview: für diesen abgeschlossenen Stand nicht anwendbar, da ausschließlich Dokumentation und externe Produktionsvorbereitung geändert wurden; keine Laufzeitinhalte, Tests oder Skripte im Repository geändert. Die produktrelevante Integration samt Review ist ausdrücklich Teil der Folgestory.
- Dokumentarischer Abschluss: Quellenprüfung, acht abgegrenzte Fokusvorgaben und Nutzerentscheidungen festgehalten; alle Restarbeiten in den ersten beiden Backlog-Stories mit Wiedervorlage 29.11.2026 beschrieben. Keine automatische Ausführung eingerichtet.
- Ergänzender Download-Auftrag am 28.11.2026: fertige Audios zu Java-KI-Anwendungen, Altsoftware und Tokenwerkzeugen lokal heruntergeladen; Dateiköpfe und SHA-256-Prüfsummen verifiziert. Dateien, Zuordnungen und Erzeugungszustände bleiben außerhalb von Git. Keine App-Integration erfolgt; Backlog um erledigte Downloads und verbleibende Übernahme ergänzt.
- Abschließender Dokumentationstest nach Backlog-Anpassung zum Download: 1 bestanden, 23,43 s, Exitcode 0; Whitespace-Prüfung grün. Manuelle Dokumentenabnahme sowie Commit- und Push-Freigabe erfolgt; keine App-Browserabnahme für diesen reinen Dokumentationsstand erforderlich. Reine Abschlussnachweise und Archivierung verändern keine Testeingaben.

## Quellenprüfung und Folgen-Skripte

Prüftag für alle folgenden Einträge: 28.11.2026. Die Skripte sind redaktionelle
Fokusvorgaben für eine quellengebundene Diskussion, keine zusätzlichen Notebook-Quellen.
Veröffentlichungsdatum und Prüftag bleiben getrennt. Öffentliche Quellen werden
analysiert und verlinkt; keine Volltext-Reproduktion oder Freigabe zum Kopieren
des Notebooks. Importierte Inhalte und öffentliche Freigabe vor Absenden prüfen.

1. **Java-KI-Anwendungen** (`java-ai-applications`, zwei Quellen):
   [GA-Mitteilung](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)
   und [Upgrade Notes](https://docs.spring.io/spring-ai/reference/upgrade-notes.html).
   Skript: von einer bestehenden Java-Webanwendung zum konkreten Upgradepfad;
   Spring AI 2.1 auf Boot 4.2 gegenüber dem Wartungsrelease 2.0.3 einordnen,
   ChatMemory → Session API/Session Memory, Kompaktion und Recall sowie
   DecisionModel für typisierte Entscheidungen erklären. Moderne MCP-Anbindung,
   Tool-Freigaben und Integrationsrisiken an einem begrenzten Beispiel diskutieren.
   **Grenze:** Spring AI Agent ist laut Mitteilung erst für Anfang Dezember zur
   Inkubation angekündigt; keine bereits verfügbare Agent-Orchestrierung behaupten.
   Andere Java-KI-Frameworks und ältere Grundlagenreferenzen bleiben bewusst außen vor.

2. **Agentenprotokolle** (`agent-protocol-integration`, vier Quellen):
   [MCP-Revision](https://blog.modelcontextprotocol.io/posts/2026-07-28/),
   [Java SDK 2.2.0](https://github.com/modelcontextprotocol/java-sdk/releases/tag/v2.2.0),
   [ACP v1](https://agentclientprotocol.com/protocol/v1/overview) und
   [ACP-Changelog](https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md).
   Skript: Java-MCP-Integration vor und nach Revision 2026-07-28;
   zustandsloser Kern ohne Initialize-Handshake, Multi-Round-Trip-Requests,
   getrennte modern-/legacy-Pakete und explizite Migrationsentscheidungen.
   ACP als Client-Agent-Vertrag mit v1, v2 Preview und einzelnen unstable-Einträgen
   unterscheiden. SDK-Release ist keine pauschale Implementierung aller Protokolloptionen.
   **Grenze:** moderne Java-API kann sich bis 3.0 in Minor-Releases ändern;
   keine Verfügbarkeit aus Roadmaps ableiten. A2A ist nicht Schwerpunkt dieser Zusatzfolge.

3. **Altsoftware** (`design-and-legacy-specification`, zwei Quellen):
   [Malykhins Java-Restaurierung](https://www.martinfowler.com/articles/archaeologist-copilot.html)
   (16.07.2026) und [Black Box to Blueprint](https://martinfowler.com/articles/black-box-to-blueprint.html)
   (28.08.2025, zeitlose Grundlage).
   Skript: reproduzierbare Laufumgebung, überprüfter Ausgangszustand, tatsächliche
   Einstiegspunkte und Ausführungspfade; irreführende Tests erkennen und Baseline
   durch echte Ausführung absichern. Von Analyse über Kapselung zur schrittweisen
   Java-Migration führen. Beobachtetes Verhalten mit fachlich gewünschtem Verhalten
   vergleichen und Fachfehler ausdrücklich entscheiden, statt sie zu konservieren.
   **Grenze:** Praxisberichte sind kontextgebundene Erfahrungen, kein allgemeiner
   Produktivitätsnachweis. Der ältere Bericht ist keine neue Entwicklung von 2026.

4. **Tokenwerkzeuge** (`token-efficiency-tools`, fünf Quellen):
   [Caveman](https://github.com/JuliusBrussee/caveman),
   [Headroom](https://github.com/headroomlabs-ai/headroom),
   [RTK](https://github.com/rtk-ai/rtk),
   [Ponytail](https://github.com/DietrichGebert/ponytail) und
   [Codemode](https://lucumr.pocoo.org/2026/10/6/codemode/).
   Skript: von langen Test-/Toolausgaben zur gezielten Tokenreduktion;
   Antwortstil/Skill, Ausgabe- und Kontextkompression, Originalabruf, Routing und
   ausführende Werkzeuge getrennt erklären. Caveman ist wieder aktiv; lokaler Skill,
   standardmäßige CLI-Nutzungsstatistik und optionaler Cloud-/Routing-Datenfluss
   haben verschiedene Grenzen. Informationsverlust an Fehlerdetails und
   Entscheidungsqualität prüfen; Codemode bringt eigene Ausführungs-/Vertrauensgrenzen.
   **Grenze:** Einsparungszahlen sind Herstellerangaben mit bestimmter Messaufgabe,
   keine Zusage für dieses Projekt. Keine Werkzeuge installieren oder Cloudfunktionen aktivieren.

5. **OKF** (`open-knowledge-format`, eine Quelle):
   [Spezifikation v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md).
   Skript: Wissensbündel mit index.md, Fachkonzepten und Quellen an einem
   Java-/Web-Fachbeispiel aufbauen; absolute URL, bündelwurzelbezogene und
   dateirelative Pfade korrekt auflösen. generated.at und verified-Ereignisse
   getrennt betrachten: frühere Prüfung gilt nach wesentlicher Inhaltsänderung
   nicht mehr für den neuen Stand. Vertrauensstufe von stale_after und Status trennen.
   **Grenze:** v0.2 als historischer Vertrag; Vertrauensmetadaten beweisen keine
   fachliche Wahrheit, Verbreitung oder Google-Standardisierung.

6. **OpenRewrite** (`refactorings-and-migrations-with-openrewrite`, zwei Quellen):
   [Ausführungsablauf](https://docs.openrewrite.org/running-recipes/getting-started)
   und [konkrete Boot-4-Rezeptdefinition](https://github.com/openrewrite/rewrite-spring/blob/main/src/main/resources/META-INF/rewrite/spring-boot-40.yml).
   Skript: Bestand bauen und aussagekräftig testen, passendes Rezept wählen,
   Änderungen prüfen und Anwendung inklusive Security-/Framework-Verhalten erneut
   ausführen. Die Rezeptkette umfasst Boot 3.5 als Zwischenschritt, Framework 7,
   Security 7 und weitere Migrationen; Ausführung ersetzt keine fachliche Prüfung.
   **Grenze:** Rezeptdatei trägt die Moderne Source Available License; nicht von
   der Engine-Lizenz auf alle Rezepte schließen. Die bisher verlinkte separate
   Boot-3.5-Community-Seite liefert bei dieser Webprüfung keinen lesbaren Inhalt
   und wird nicht als neue Produktionsquelle verwendet. Keine Lizenzfreigabe für
   einen Einsatz ableiten, keine Bibliothek hinzufügen.

7. **Modelllebenszyklen** (`model-and-api-lifecycle`, zwei Quellen):
   [Abkündigungen](https://ai.google.dev/gemini-api/docs/deprecations) und
   [Release Notes](https://ai.google.dev/gemini-api/docs/changelog).
   Skript: unveränderte Modell-ID kann dennoch anderes Verhalten liefern;
   dokumentierte automatische Umleitung von gemini-3.7-flash auf gemini-3.8-flash
   als Beispiel. Modell-ID, tatsächlich dokumentiertes Ziel, Prompt-/Toolvertrag
   und wiederholbare Regressionsevaluation getrennt erfassen; Rückfallplan für
   eine Java-Anwendung diskutieren. Abkündigung, frühestmögliche Abschaltung und
   beobachtete Laufzeit unterscheiden.
   **Grenze:** keine eigene API-Beobachtung durchgeführt, Anbieterinformation
   ausdrücklich als solche benennen. Keine pauschale Aussage über andere Anbieter;
   deren allgemeine Prompt-Guides liegen außerhalb dieses fokussierten Updates.

8. **Context7** (`versioned-library-docs-with-context7`, zwei Quellen):
   [API-Guide](https://github.com/upstash/context7/blob/master/docs/api-guide.mdx) und
   [Originalreferenz Spring Boot 3.5](https://docs.spring.io/spring-boot/3.5/reference/index.html).
   Skript: angefragte und tatsächlich gelieferte Version getrennt prüfen.
   Bei explizitem nicht indexiertem numerischem Tag können passende, neuere oder
   aktuelle Dokumente geliefert werden; JSON-version beziehungsweise Texthinweis
   lesen. Bei nur im Fragetext genannter Altversion erklärt der Guide verified
   bei vorhandenem Index und aktuelle Dokumentation ohne version-Objekt bei
   fehlendem Index. An einer Boot-3.5-Frage mit der Originalreferenz gegenprüfen.
   **Grenze:** nicht indexierter Branch/Kanal kann 404 liefern; erfolgreiche
   Anfrage allein beweist keine Versionspassung. Keine eigene Context7-API-Abfrage
   und kein Benchmark; versionierte Herstellerreferenz bleibt Gegenprüfung.
   Der allgemeine Projektüberblick ist für diese Aktualisierungsfolge nicht nötig;
   im bestehenden Grundlagen-Notebook nur API-Guide und Boot-Referenz auswählen.
