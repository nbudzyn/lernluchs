## Praxisziele auf den KI-Einsatz ausrichten und beide Abenteuer anpassen

Als Lernender möchte ich getrennt anwendbare Praktiken einzeln abhaken und
dadurch die jeweils passenden Entscheidungen in beiden Abenteuern freischalten.

Nur **Themen und Architektur-Abenteuer** ändern. Themen übernimmt den
[Zielbestand mit 116 Praxiszielen](../../product/praxisziele-vorschlaege.md) einschließlich
Wortlaut, neuer Reihenfolge und fester Zuordnung. Acht bisherige Ziele werden
durch 18 ersetzt. Bei den übrigen 98 die Identität nach dem dort beschriebenen
Bedeutungsvergleich behandeln. Allgemeine Praktiken konkret an der Steuerung,
Unterstützung oder Prüfung der KI ausrichten. Betroffene Thementexte anpassen.

Themen besitzt das Enum `PracticeGoalFocus` mit genau drei Werten.

| Wert | Bezeichnung | Bestand nach Umstellung |
| --- | --- | ---: |
| `DevelopWithAI` | Mit KI entwickeln | 76 |
| `BuildAIApplications` | KI-Anwendungen entwickeln | 20 |
| `OperateAndGovernAI` | KI auswählen, betreiben und verantworten | 20 |

Pro Praxisziel ist genau ein Wert redaktionell verpflichtend. Fehlende, unbekannte
oder mehrfache Werte scheitern in der Inhaltsprüfung. Keine Ableitung aus
Lernpfad, Quelle, Relevanz oder Projektstatus. Nur die Ziele tragen den Wert.
Die Schwerpunkte des Themas ergeben sich aus seinen Zielen. Die Zahlen dienen
der Abnahme dieses Bestands und sind keine Quote für künftige Ziele.

Die Ränge 1–116 lückenlos und eindeutig vergeben. Kernkonzept und
Relevanzbezüge prüfen, mehr als vier Teilthemen gemäß Inhaltsrichtlinie begründen oder den
Themenzuschnitt überarbeiten. Das Abenteuer ordnet die neuen IDs in beiden
Geschichten passenden Handlungen zu. Keine fremden Speicher verändern.

Abnahme bei sonst unverändertem Bestand mit 116 Zielen. Die 18 neuen Ziele
starten auch bei alten Haken offen. Manuelle Haken an entfallenen IDs bleiben lokal erhalten
und zählen nicht mit. Unveränderte Ziele behalten ihren Lernstand. Bedienbarkeit allein hakt weder Darstellung noch
Barrierefreiheit ab. Beide Abenteuer decken alle aktuellen Ziele ab.
Bestehende Verläufe bleiben spielbar und getroffene Entscheidungen erhalten.
Schwerpunkte sind damit als Daten verfügbar. Ihre Anzeige und der Filter folgen
in der nächsten Story.

### Umsetzung und Abnahme

Zielbestand unter [Praxisziele](../../product/praxisziele-vorschlaege.md). Klärung mit dem Nutzer nach Aktivierung, vorrangig vor der übernommenen Abnahme: Jedes Ziel muss in mindestens einem aktuellen Abenteuer vorkommen. Die drei Abenteuer decken den Bestand gemeinsam ab. Neue Fassungen je Abenteuer, frühere Bausteine und Verläufe unverändert lassen. Entfallene Bezeichnungen einfrieren. Keine Migration, Filter, Schwerpunktanzeige oder neuen Abhängigkeiten. Browserprobe mit altem Haken, separater Bedienbarkeit und einer freigeschalteten Wahl.

### Fachprüfung am 18.12.2026

Wortlaut und Zuordnung folgen der Produktvorgabe. Abgleich der Änderungen mit den bestehenden Themen und Primärquellen:

- [Oracle](https://docs.oracle.com/en/java/javase/26/docs/specs/man/javadoc.html) belegt die Erzeugung aus Java-Quellen. Übergabe an den Agenten ist ein zusätzlicher Arbeitsschritt.
- [Storybook](https://storybook.js.org/docs/writing-stories) zeigt Komponentenzustände. [W3C](https://www.w3.org/WAI/test-evaluate/preliminary/) beschreibt u. a. Tastaturprüfungen. Einzelprüfungen belegen keine vollständige Barrierefreiheit.
- [Spring AI](https://docs.spring.io/spring-ai/reference/rag/index.html) beschreibt Auswahl und Übergabe von Dokumenten. [LangChain4j](https://docs.langchain4j.dev/intro/) trennt strukturierte Ausgabe, Gesprächskontext und Retrieval. Zugriff und Aktualität müssen am eigenen System geprüft werden.
- [GitHub](https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management) beschreibt Kontextverwaltung. Aufgabentrennung und konkrete Prüfaufträge sind redaktionelle Übungen. Keine neuen Versions-, Leistungs- oder Rechtsaussagen.

### Nachweise

- Identitätsvergleich aller 106 bisherigen Paare nach Bezug der Produktliste. Unveränderte Tätigkeit einschließlich bloßer Präzisierung des KI-Kontexts bei 3, 4, 5, 6, 7, 9, 10, 13, 16, 18, 19, 22, 23, 24, 32, 34, 35, 38, 39, 40, 41, 46, 47, 53, 54, 55, 58, 60, 61, 63, 66, 67, 68, 69, 70, 71, 72, 73, 75, 76, 77, 79, 80, 81, 83, 91, 92, 93, 95, 96, 97, 98, 100, 101, 102, 103, 104, 105, 106. Diese 59 Paare bleiben erhalten. Bei 39 weiteren Einzelzielen kommt ein konkreter Auftrag, eine Übergabe oder eine Prüfung der KI-Arbeit hinzu. Zusammen mit den acht Neuzuschnitten entfallen 47 Paare und 57 beginnen offen. Frühere Bezeichnungen liegen in retiredRequirementLabels. Quellen und Termine der letzten vollständigen Themenprüfung bleiben unberührt.
- Die Zielreihenfolge gilt global als Rang und innerhalb der Themen. Schwerpunktzahlen sind eine Bestandsaufnahme. Relevanzbezüge folgen der jeweiligen Technik, die fünf Themen mit mehr als vier Zielen begründen die Alternativen.
- RED: 106 statt 116 Ziele, ungültige Zuordnungen und Ränge akzeptiert, ein gemeinsames UI-Ziel. Auch nach Klärung der gemeinsamen Abdeckung blieb die Trennung zunächst rot. GREEN: 127 gezielte Tests, darunter sechs App-Fälle mit lokal gespeicherten alten Fassungen. Sie prüfen Zurück- und Vorblättern ohne Speichereffekt und eine weitere Entscheidung mit entfallener Voraussetzung ohne neue Haken. Unit-Tests spielen auch vollständige Wege durch.
- Ein fokussiertes Subagentenreview gegen 5fd2def zu beiden Vertikalen und ihren Tests. Ein Befund zum Widerspruch zwischen fehlendem Beleg und leerer Zeile. Nur die neue Fassung zeigt auch im Ende ausdrücklich „unbelegt“. Zielkapitel geprüft, Prüfwerte nur für den neuen Ergänzungsbaustein und die davon abhängige Fassung angepasst.

- Build nach dem Review: Mit 492.119 Bytes blieb dem ursprünglichen Abenteuerpaket kaum Reserve. Größe im Produktionsmodus messen. RED für gegenseitige statische Importe bei automatischer Aufteilung und für fehlende Trennung bei nur einer Datei. GREEN mit Handlungsbögen samt chapterArc (419.683 Bytes) und Lesestudio samt Fassungsverwaltung (72.658 Bytes). Eine fachliche Vertikale, unveränderte Grenze von 500.000 Bytes.
- Lokale Abnahme am 18.12.2026 mit Node 24. npm run check grün (396 Unit-/Komponententests, 47 Inhaltsprüfungen, Runner, Format, Lint, Typen, Architektur, Lizenzen und Produktionsbuild). 42 Modelltests und ein Dokumentationstest grün. OSV offline mit Tagesdatenbank für 253 Pakete ohne Befund. Pfad- und Vertikalprüfung des Arbeitsstands, Whitespace grün.
- Chromium Desktop und Smartphone: 121 bestanden, ein ausschließlich mobiler Fall auf Desktop planmäßig übersprungen. Alte UI-Markierung erhalten, nur Bedienbarkeit zählt, Darstellung und Barrierefreiheit offen. EARS-Ziel schaltet die aktuelle Wahl frei. Alte Geschichte bis zum Abschluss gespielt, neu geladen und zurück und vor geblättert. Gesonderte Chromium-Probe am Produktionsbuild mit synthetischer lokal gespeicherter Support-Fassung 3: zurück, vor, zweite Wahl, Neuladen und Fortsetzung im richtigen Kapitel mit beiden Entscheidungen und unveränderter Fassung. Ausgabedateien des Abenteuers im endgültigen Build identisch.
- Manuelle Nutzerabnahme und Commit-Freigabe erfolgt. Firefox ist Teil der CI.
