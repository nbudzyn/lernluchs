## Mehrdeutiges „Vertrag“ in übrigen Vertikalen präzisieren

Neun bekannte Vorkommen in `learning-checks/questions.json` nach Glossarregel
präzisieren; weitere betroffene Vertikalen gezielt prüfen. Fachliche Aussage,
richtige Antwort und Quellenbindung bewahren, nach Fragenregeln abnehmen.
Originaltitel und rechtliche Begriffe erhalten. Ausdrücklicher Folgeauftrag:
separat von der Content-Story und mit eigenem Commit, keine neuen Podcasts.

Die neun Stellen in P14, S11, S13, SF10, DL15, PD08 und PD16 sowie den
Kommentar zum Speicherschlüssel in Lernstand präzisieren. Abnahme über die
Lerncheck-Auswertung, stabile IDs und Lösungen sowie die externe Prüfung
aller Fragen der vier betroffenen Themen.

## Umfang und Abnahme

Lernchecks und Lernstand. Im Browser einen Lerncheck zu OpenSpec abschließen
und die Erklärung zu einer betroffenen Antwort im Ergebnis prüfen. Risiken
sind eine verratene Lösung, eine zu weit gefasste Aussage und eine versehentliche
Änderung der Quellen oder der Speicherung. Die neun Begriffsstellen separat gegen
den Ausgangsstand abgleichen. Lernstand erhält eine reine Kommentarpräzisierung.
Der Quellentitel in Themen, Liefervertrag in H22, die rechtliche Prüfung in
LC15 und Lizenzverträglichkeit in RV11 bleiben erhalten.

## Quellenprüfung am 17.12.2026

Die sieben Fragen mit allen Optionen und Erklärungen anhand der jeweils
verknüpften Originalquelle geprüft. Die konkreten Szenarien sind Anwendungen
der folgenden Aussagen. Quellen und Themenmetadaten bleiben bestehen.

- P14 – [OpenAI, Code understanding](https://openai.com/business/guides-and-resources/how-openai-uses-codex/) nennt Beziehungen zwischen Diensten und Modulen. Signatur und einzelne UI zeigen nur einen Ausschnitt. Die zwei bisherigen „Nur“-Hinweise in den Distraktoren beim Präzisieren beseitigen.
- S11, S13, SF10 – [OpenSpec](https://openspec.dev/docs/schemas/spec-driven) trennt beobachtbares Verhalten je Fähigkeit, technische Entscheidungen und Aufgaben. Berechtigungen zeigen sich an erlaubten und abgewiesenen Aufrufen. Klassen und Reihenfolge betreffen die Umsetzung.
- DL15 – [Evans, Intention-Revealing Interfaces](https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf#page=27) fordert Namen, die die Wirkung ausdrücken. Kürze und ein Kommentar können beim Lesen helfen, lassen den Aufruf selbst aber unklar. Originalabschnitt über den Suchindex geprüft, direkter PDF-Abruf im Webwerkzeug eingeschränkt.
- PD08 und PD16 – [Referenz](https://diataxis.fr/reference/) und [Diátaxis-Karte](https://diataxis.fr/map/) unterscheiden Nachschlagen und Verstehen. Bericht und Tutorial können Beispiele liefern, eine Tabelle und eine Klickfolge können die Umsetzung zeigen. Das beantwortet jeweils eine andere Frage. Verräterische „Nur“-Hinweise in PD16 entfernen.

Die Einschätzung der Ablenkungen ist eine redaktionelle Hypothese. Bestehende
Pools behalten Umfang und IDs. Externe Prüfung aller vier Pools durch den Nutzer
und erneute Prüfung etwaiger Korrekturen vor Abschluss.

## Umsetzung und Review

- RED im Pooltest mit 5 bestandenen und 2 fehlgeschlagenen Tests (Exitcode 1,
  2,28 s). Die Regel fand neun technische Verwendungen und fünf „Nur“-Hinweise
  in P14, PD08 und PD16. Die Kombination aus Themen- und Fragen-ID grenzt
  gleichnamige Fragen anderer Pools aus.
- GREEN mit 7 bestandenen Tests (Exitcode 0, 12,93 s). P14 fragt nach der
  Auswirkung auf weitere Systemteile. Antwortoptionen, die auf Signatur oder
  einzelne UI begrenzt sind, bleiben damit eindeutig unzureichend.
- Ein fokussiertes Subagentenreview gegen f1f3d70 umfasste beide Vertikalen,
  Pooltest, Backlog und neue Spec. Alle Vorschläge übernommen. DL15 grenzt
  die Wirkung auf den sichtbaren Methodenaufruf ein. Ein Kommentar kann bei
  der Deklaration helfen, bleibt am Aufruf aber unsichtbar. In PD08 und PD16
  beziehen sich die Erklärungen auf Beispiel und Schrittfolge. Den Fingerabdruck
  des überprüften Bestands aktualisiert.
- Der erste Strukturvergleich bestätigte 18 geänderte Textfelder in den
  sieben Fragen einschließlich der neun Begriffsstellen. Alle IDs, Reihenfolgen,
  Lösungsschlüssel und Quellen-URLs stimmen überein. Das externe Prüfdokument
  enthält alle 132 Fragen (49, 33, 25, 25) samt Optionen, Lösungen, Erklärungen
  und URLs der vier Themen. Inhalt maschinell gegen die erste Fassung geprüft.
- Offline-Scan mit OSV-Scanner 2.7.1 und aktuellem npm-Archiv ohne Befund
  für 253 Pakete (Exitcode 0).

## Lokale Abnahme am 17.12.2026

- Dokumentationstest grün (1 Test). Vollständiger Check inklusive
  Format, Lint, Typen, 12 Runner-Selbsttests, 372 Unit-/Komponententests
  (110,47 s), 47 Inhaltsprüfungen (5,02 s), Architektur, Lizenzen und Build
  erfolgreich. Modelltests separat 42 bestanden (19,60 s).
- Chromium Desktop und Mobil 119 bestanden (107,70 s), ein vorgesehener
  Desktop-Skip für die einspaltige Abenteueransicht. Alle Läufe Exitcode 0.
- Im lokalen Produktionsbuild mit dem Chromium der Projektinstallation
  den OpenSpec-Lerncheck mit fünf Antworten abgeschlossen und in der
  Auswertung die neue Erklärung zu SF16 samt Quellenlink gesehen.
- Zwei Vertikalen nach Projektprüfung im Arbeitsdiff. Die
  manuelle Abnahme der korrigierten Fassung und die Commit-Freigabe sind erfolgt.

## Korrekturen nach externer Prüfung am 17.12.2026

Die externe Prüfung beanstandete 21 Fragen. Der Nutzer hat die korrigierten
Fassungen erneut unabhängig prüfen lassen und ohne Beanstandungen abgenommen. IDs, Lösungsschlüssel, Quellen
und Bestände erhalten.

- P06 – [GitHub](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results) empfiehlt für den Einstieg einfache Aufgaben wie zusätzliche Tests. Authentifizierung und Migration sind sinnvolle Projekte, bergen im konkreten Fall Sicherheitsrisiken bzw. ungeklärte Abhängigkeiten.
- P15 – [OpenAI](https://openai.com/business/guides-and-resources/how-openai-uses-codex/) beschreibt den Weg vom Eingang bis zur Antwort. Eingang und Datenzugriff sind jeweils wichtige Teiluntersuchungen. Spring ist keine Voraussetzung.
- S02–S05, S07, S10–S18 – [OpenSpec-Standardschema](https://openspec.dev/docs/schemas/spec-driven) im Fragetext verankern. Proposal begründet, Specs legen Verhalten fest, Design enthält Entscheidungen und Tasks planen die Umsetzung. Reihenfolge bei erforderlichen Artefakten prüfen, da Design entfallen kann. Delta-Pfade von dauerhaften Specs unterscheiden. Szenarien koppeln Bedingung und Ergebnis. Die vier Delta-Operationen trennen neue Anforderungen, vollständige Änderungen, begründete Entfernung mit Migration und reine Umbenennung.
- SF12, SF14, SF16 – [Spec Kit](https://github.com/github/spec-kit/blob/main/docs/index.md) beschreibt die Abfolge Specify, Plan, Tasks, Implement und Converge, Markdown und den Einstieg für bestehende Projekte. Benachbarte Phasen, alternative Dokumentformate und Fehlannahmen zur Initialisierung dienen als plausible Ablenkungen.
- SF20 – [Kiro](https://kiro.dev/docs/specs/) trennt Aufgaben von fachlichen Abnahmekriterien und technischem Entwurf. Alle drei betreffen dieselbe Funktion und haben eigene Dateien.
- PD08 – [Diátaxis](https://diataxis.fr/reference/) ordnet das Nachschlagen der Referenz zu. Tutorial und Anleitung können ebenfalls Typangaben enthalten, verfolgen aber andere Ziele.

Die Ablenkungen beruhen auf vermuteten Verwechslungen. Die Prüfung umfasst
alle Optionen und Erklärungen der betroffenen Fragen. Keine Quellenänderung.

SF16 konkretisiert den Pilot anhand der im Spec-Kit-Index verlinkten
[Einführungsanleitung](https://github.com/github/spec-kit/blob/main/docs/how-to/existing-projects.md).
Regeln erfassen und kleine Änderung wählen. Vollständiges Nacherfassen würde
den Pilot ausweiten, Initialisierung erzeugt keine Verhaltensspezifikationen.

### Nachweis der Korrekturen

- RED im Pooltest (7 bestanden, 1 fehlgeschlagen, 24,06 s, Exitcode 1).
  In 14 OpenSpec-Fragen und PD08 fehlte das Bezugsmodell. Beim zusätzlichen
  Treffer SF14 akzeptiert der Test inzwischen auch die deutsche Bindestrichschreibung.
- GREEN im Pooltest (8 bestanden, 2,72 s, Exitcode 0). Erneuter Abgleich
  mit der Basis ergab 25 geänderte Fragen einschließlich der drei Überschneidungen
  S11, S13 und PD08. Alle übrigen Fragen, IDs, Lösungsschlüssel, Reihenfolgen
  und Quellenbindungen sind erhalten. Prüfaufträge für 21 korrigierte Fragen
  sowie für alle 132 Fragen der vier Themen aus dem aktuellen Bestand erstellt.
