# Praxisziele für Projekte – fachlicher Zielbestand

Die [106 bisherigen Praxisziele](../../src/verticals/topics/topics.ts) aus 51 Themen
(Version 18) ergeben nach dem Neuzuschnitt **116 Praxisziele**. Die Liste legt
Wortlaut, Schwerpunkt und Reihenfolge für die Umsetzung fest. Bis zur Umsetzung
bleibt der veröffentlichte Bestand gültig.

## Fachliche Schwerpunkte

Jedes Ziel hat genau einen Schwerpunkt. Entscheidend ist das Ergebnis der Handlung.

| Kürzel | Schwerpunkt | Leitfrage | Ziele |
| --- | --- | --- | ---: |
| B1 | Mit KI entwickeln | Wie steuere, unterstütze oder prüfe ich die Arbeit der KI an meiner Software? | 76 |
| B2 | KI-Anwendungen entwickeln | Welche KI-Funktion baue oder prüfe ich im eigenen System? | 20 |
| B4 | KI auswählen, betreiben und verantworten | Wie wähle, betreibe, überwache oder verantworte ich den KI-Einsatz? | 20 |

Die Kürzel dienen nur der Abstimmung. Allgemeine Entwicklung ist kein vierter
Schwerpunkt. Bei B1 muss die KI die Handlung oder den Prüfmaßstab verändern.
Ein Thema kann über seine Ziele mehrere Schwerpunkte abdecken. So gehört das
Fortsetzen eines Agentenlaufs zu B1, das Speichern des Zustands im eigenen
Agentensystem zu B2. Die Wahl der Betriebsumgebung gehört zu B4.

## Reihenfolge und Leseschlüssel

- Die ersten sechs Ziele führen vom Auftrag zur Übernahme. Danach haben breit
  einsetzbare Praktiken mit KI Vorrang. Situationen, in denen eine KI-Funktion
  gebaut oder betrieben wird, folgen vor spezialisierten Werkzeugen.
- „Bezug“ nennt den bisherigen Rang und gegebenenfalls den Buchstaben des
  Neuzuschnitts. Bis zur Umstellung gilt die bisherige Reihenfolge 1–106.
  Danach gilt die neue Spalte „Rang“. Identität ist immer das Paar aus Themen-ID
  und Teilthemen-ID. Weder Nummern noch Titel sind Speicherschlüssel.
- Der Einstieg ist eine Orientierung für die Redaktion. Die GUI nutzt weiter
  die Alltagsanker der Themen. Für die spätere Auswahl ist der Schwerpunkt
  verbindlich, auch wenn ein Ziel in mehreren Kontexten nützlich ist.

### Der erste Durchgang

| Rang | Bezug | Teilthema im Bestand | Schwerpunkt | Einstieg | Praxisziel |
| ---: | --- | --- | --- | --- | --- |
| 1 | 1 | Umfang und Abnahme | B1 | Der Agent erweitert den Auftrag. | Umfang, Nicht-Ziele und prüfbare Abnahme mit der KI geklärt |
| 2 | 2 | Beobachtetes Verhalten | B1 | Die KI behauptet, die Funktion existiere schon. | Behauptungen der KI über bestehendes Verhalten am laufenden System oder an Tests geprüft |
| 3 | 3 | Gezielter Kontext | B1 | Der KI fehlen die entscheidenden Stellen. | Relevante Ausschnitte mit Fundstellen für die KI zusammengefasst |
| 4 | 4 | Kontrollierte Agentenaktionen | B1 | Der Agent will etwas Riskantes ausführen. | Toolrechte begrenzt und riskante Aktionen selbst geprüft |
| 5 | 5 | Auftrag und Architektur prüfen | B1 | Der Diff ist plausibel, passt er zum Auftrag? | KI-Diff mit Auftrag, Fach-Spec und Projektregeln abgeglichen |
| 6 | 6 | Belegte Übernahme | B1 | Kann ich die Änderung übernehmen? | Prüfungen ausgeführt, unabhängige Reviewhinweise nachvollzogen und über die KI-Änderung entschieden |

### Weitere häufige Aufgaben

| Rang | Bezug | Teilthema im Bestand | Schwerpunkt | Einstieg | Praxisziel |
| ---: | --- | --- | --- | --- | --- |
| 7 | 7 | Minimierte Daten | B1 | Darf dieser Ausschnitt in den Chat? | KI-Eingaben auf Nötiges reduziert und sensible Werte entfernt |
| 8 | 8 | Ziel und Nutzen | B1 | Die KI löst das falsche Problem. | Vor dem KI-Auftrag Zielgruppe, Bedarf und gewünschtes Ergebnis geklärt |
| 9 | 9 | Unabhängige Gegenprüfung | B1 | Die Antwort klingt überzeugend. Stimmt sie? | KI-Aussagen je nach Risiko an Originalquellen, Tests und Gegenbeispielen geprüft |
| 10 | 10 | Dauerhafte Projektanweisungen | B1 | Der Agent vergisst die Projektregeln. | AGENTS.md für einen konkreten Agentenauftrag genutzt |
| 11 | 11 | Plan und Umsetzungsschritte | B1 | Der Auftrag ist zu groß für einen Durchgang. | Entscheidungen und Prüfungen in überprüfbare Agentenaufgaben übersetzt |
| 12 | 12 | Triage und Reproduktion | B1 | Nach der KI-Korrektur taucht der Fehler wieder auf. | Den Agenten den Fehler einordnen, reproduzieren und mit einem Regressionstest absichern lassen |
| 13 | 13 | Nicht vertrauenswürdige Inhalte | B1 | In fremden Dateien stehen Anweisungen. | Externe Inhalte mit Herkunft gekennzeichnet und der KI als Daten übergeben |
| 14 | 14 | Fertigkriterien | B1 | Die KI meldet zu früh „fertig“. | Eine Definition of Done mit Pflichtprüfungen für den KI-Auftrag genutzt |
| 15 | 15 | Gemeinsame Fachsprache | B1 | Der Agent nennt dieselbe Sache unterschiedlich. | Begriffe im KI-Auftrag mit Fachgespräch, Spec, Code und Tests abgeglichen |
| 16 | 16 | Begrenzter Codeumfang | B1 | Die KI baut vorhandene Funktionen nach. | Vorhandenen Code wiederverwendet und unnötige KI-Änderungen vermieden |
| 17 | 17 | RED, GREEN und Refactoring | B1 | Der Agent liefert Lösung und Tests auf einmal. | Den Coding-Agenten vom roten Fachtest über die kleinste grüne Lösung zum Refactoring geführt |
| 18 | 18 | Fakten und offene Fragen | B1 | Welche Annahmen sind noch ungeklärt? | Bei der KI-Recherche geprüfte Fakten und offene Fragen festgehalten |
| 19 | 19 | Zweck und Verantwortung | B4 | Wer trägt die Entscheidung? | Zweck, Grenzen und Verantwortlichkeiten für den KI-Einsatz geklärt |
| 20 | 20 | Geltende Regeln | B1 | Welche Regeln soll der Agent beachten? | Für den Agenten Zweck, Geltungsbereich und Fundstelle der Projektregeln dokumentiert |
| 21 | 21 | Spec und Code abgleichen | B1 | Die Spec und der KI-Diff widersprechen sich. | Widersprüche zwischen KI-Änderung und versionierten Anforderungen, Design und Aufgaben behoben |
| 22 | 22 | Geschützte Zugangsdaten | B1 | Der Agent braucht Zugang zu einem Dienst. | Zugangsdaten des Agenten geschützt gespeichert und seine Rechte begrenzt |
| 23 | 23 | Gezielte Kontextübergabe | B1 | Wie kann ein neuer Chat weiterarbeiten? | Auftrag, Fakten, Entscheidungen, Prüfstand und offene Punkte an den nächsten Agenten übergeben und Übernahme bestätigt |
| 24 | 24 | Menschliche Kontrolle | B4 | Wo muss ich selbst eingreifen? | Prüfkriterien und menschliche Kontrolle für KI-Ergebnisse festgelegt |
| 25 | 25a | Neu geordneter Kontext | B1 | Welche Angabe im Chat stimmt noch? | Widersprüchliche Angaben im KI-Kontext erkannt und bereinigt |
| 26 | 25b | Neu geordneter Kontext | B1 | Der Chat vermischt zwei Aufgaben. | Für eine unabhängige Aufgabe einen neuen KI-Kontext begonnen |
| 27 | 26 | Gekapselte Module | B1 | Der Agent greift in Moduldetails ein. | Dem Agenten die öffentliche Modulschnittstelle vorgegeben und die Kapselung im Diff geprüft |
| 28 | 27 | Prüfbare Einschränkungen | B1 | Die KI übersieht immer dieselbe Regel. | Automatisch geprüft, ob der Agent die technischen Projektregeln eingehalten hat |
| 29 | 28 | Gezielte Staging-Auswahl | B1 | Der KI-Diff enthält mehrere Anliegen. | Aus dem KI-Diff nur zusammengehörige Änderungen für einen Commit ausgewählt |
| 30 | 29 | Abhängigkeiten bewerten | B1 | Die KI schlägt eine neue Bibliothek vor. | Eine von der KI vorgeschlagene Abhängigkeit nach Nutzen, Einsatzbereich, Lizenz und Wartungsaufwand bewertet |
| 31 | 30 | Lösungsskizze | B1 | Die Lösung wirkt unnötig kompliziert. | Mit der KI Datenstrukturen, Pseudocode und Gegenbeispiele skizziert |
| 32 | 31 | Nachvollziehbarer Commit | B1 | Was macht dieser KI-Commit eigentlich? | Den KI-Diff in fachlich zusammengehörige Commits mit aussagekräftigen Beschreibungen aufgeteilt |
| 33 | 32 | Blockierende Pflichtprüfungen | B1 | Der Agent ignoriert rote Prüfungen. | Pflichtprüfungen mit auswertbaren Exitcodes im Agentensystem oder in CI verankert |
| 34 | 33a | Begrenzte Komplexität | B1 | Die KI verteilt neue Logik quer durchs Projekt. | Den KI-Änderungsauftrag auf klar abgegrenzte Modulzuständigkeiten beschränkt |
| 35 | 34 | Bedarfsgerecht geladene Regeln | B1 | Die AGENTS.md wird zu lang. | Projektregeln aus AGENTS.md in gezielt verlinkte Dokumente ausgelagert |
| 36 | 35 | Regeln und Rechte abgrenzen | B1 | Ein Arbeitsablauf soll keine neuen Rechte geben. | Projektregeln, Skill-Abläufe und Toolrechte getrennt festgelegt |
| 37 | 36a | Knappe Antworten und Abläufe | B1 | Der Agent redet zu viel und arbeitet umständlich. | Unnötige Arbeitsschritte des Agenten erkannt und vermieden |
| 38 | 37 | Kontrollierte PR-Erstellung | B1 | Wie kommt die KI-Änderung kontrolliert ins Review? | Eine begrenzte Agentenänderung über Branch, Review und PR mit prüfbaren Übergängen geführt |
| 39 | 38 | Begrenzte Zugriffsrechte | B1 | Alle Agenten sehen dieselben Daten. | Tools, Datenquellen und Zugangsdaten je Agentenrolle auf das Nötige begrenzt |
| 40 | 39 | Gezielte Dokumentation | B1 | Die KI findet Regeln nur in langen Anleitungen. | Anleitung, Referenz und Erklärung getrennt verlinkt, damit der Agent gezielt nachschlagen kann |
| 41 | 40 | Abgesicherte Aktionen | B1 | Eine Rückfrage allein reicht mir bei riskanten Aktionen nicht. | Riskante Agentenaktionen technisch blockiert und an manuelle Freigaben gebunden |
| 42 | 41 | Aufgabenspezifische Skills | B1 | Ich erkläre dem Agenten immer denselben Ablauf. | Einen wiederkehrenden Ablauf als Skill mit gezielt geladenen Hilfsmitteln genutzt |

### Konkrete Arbeitssituationen

| Rang | Bezug | Teilthema im Bestand | Schwerpunkt | Einstieg | Praxisziel |
| ---: | --- | --- | --- | --- | --- |
| 43 | 42 | Ergänzende Codezugänge | B1 | Wo steckt die Fachlogik hinter diesem Begriff? | Mit semantischer Suche und IDE-Werkzeugen die für den Agenten relevanten Codestellen ermittelt |
| 44 | 43 | Sichtbares Browserverhalten | B1 | Die KI sagt, der Browserablauf funktioniere. | Den vom Agenten geänderten Webablauf mit Playwright-Locators und Assertions geprüft |
| 45 | 44a | Visuelle Prüfung | B1 | Ist die Oberfläche gut lesbar? | Die KI-erstellte Oberfläche auf Darstellung und Lesbarkeit geprüft |
| 46 | 44b | Visuelle Prüfung | B1 | Kann ich den Ablauf zuverlässig bedienen? | Die KI-erstellte Oberfläche auf Bedienbarkeit geprüft |
| 47 | 44c | Visuelle Prüfung | B1 | Kann ich die Ansicht mit Hilfstechnologien nutzen? | Die KI-erstellte Oberfläche auf Barrierefreiheit geprüft |
| 48 | 45 | Erwartungen explizit machen | B1 | Was darf die KI an dieser Schnittstelle voraussetzen? | Von der KI angenommene Vorbedingungen, Nachbedingungen und erlaubte Nullwerte explizit gemacht und geprüft |
| 49 | 46 | Zuständigkeiten und Grenzen | B1 | Zwei Agenten ändern dieselbe Datei. | Dateibesitz, Entscheidungen und Abbruchbedingungen vor der Delegation geklärt |
| 50 | 47 | Begrenzte Teilaufträge | B1 | Wie teile ich Arbeit zwischen Agenten auf? | Teilaufträge mit Kontext, Tools, Ergebnis und Abnahmekriterien an Subagenten vergeben |
| 51 | 48 | Isolierte Checkouts | B1 | Zwei Änderungen stören sich beim Testen. | Parallele KI-Änderungen in getrennten Git-Worktrees desselben Repositorys bearbeitet |
| 52 | 49 | Kontextgerechte Ausgabe | B1 | Die KI zeigt fremde Inhalte in der Oberfläche an. | KI-generierte Weboberflächen auf kontextgerechte Ausgabe und sichere DOM-Zugriffe geprüft |
| 53 | 50 | Implementierte Zustände | B1 | Die KI zeigt mir nur den Erfolgsfall. | Die vom Agenten umgesetzten Komponentenzustände dargestellt und mit dem Entwurf verglichen |
| 54 | 51 | Eigenschaften über viele Fälle | B1 | Die KI testet nur meine Beispiele. | KI-generierte Beispieltests um eine Fachregel mit erzeugten Eingaben und nachvollziehbarem Gegenbeispiel ergänzt |
| 55 | 52 | Schwachstellen priorisieren | B1 | Welche gemeldete Schwachstelle hat Vorrang? | Die Priorisierung von Schwachstellen durch den Agenten anhand von Auswirkung und Erreichbarkeit geprüft |
| 56 | 53 | Nutzenorientierte Pilotierung | B1 | Lohnt sich dieser wiederkehrende Agentenauftrag? | Einen wiederkehrenden Agentenauftrag mit klaren Regeln erprobt und den Zeitgewinn gemessen |
| 57 | 54 | Lokale und asynchrone Arbeit | B4 | Wo soll der Agent arbeiten? | Für den Agenten lokale oder cloudbasierte Ausführung anhand von Tools, Debugging und asynchroner Arbeit gewählt |
| 58 | 55 | Verdichteter Kontext | B1 | Der Kontext wird voll. Was muss erhalten bleiben? | KI-Kontext verdichtet und Originale für Rückfragen verfügbar gehalten |
| 59 | 56 | Entwurfskomponenten | B1 | Die KI entwirft denselben Button mehrfach. | Dem Agenten wiederverwendbare Entwurfskomponenten als verbindliche UI-Vorgabe bereitgestellt |
| 60 | 57 | Fehler erkennen | B1 | Würden meine grünen Tests einen Fehler erkennen? | KI-generierte Tests mit Mutationstests geprüft und überlebende Mutationen fachlich eingeordnet |
| 61 | 58 | Kontrollierter Workflow | B1 | Der Agent überspringt einen Freigabeschritt. | Agentenablauf durch feste Zustände, Pflichtprüfungen und Freigaben für riskante Übergänge abgesichert |
| 62 | 59 | Passende Sicherheitsbaselines | B1 | Welche Prüfliste passt zu dieser KI-Funktion? | Aus Web- und LLM-Risiken passende Sicherheitsanforderungen für den KI-Auftrag abgeleitet |
| 63 | 36b | Knappe Antworten und Abläufe | B1 | Die KI antwortet viel zu ausführlich. | Die KI zu knappen, auftragsbezogenen Antworten angeleitet |
| 64 | 60 | Verdichtete Werkzeugausgabe | B1 | Das Testprotokoll füllt den ganzen Chat. | Toolausgaben für den Agenten verdichtet und ihre Verwendbarkeit geprüft |
| 65 | 61 | Arbeitsumgebungen vergleichen | B4 | Welcher Agent passt zu meinem Arbeitsablauf? | Coding-Agenten am selben Auftrag nach Umgebung, Rechten, Review und Kosten verglichen |
| 66 | 62 | Geprüfte Schutzmaßnahmen | B1 | Welche Schutzmaßnahmen sind tatsächlich geprüft? | Vom Agenten umgesetzte Zugriffsregeln, Konfiguration, Ausgaben und Header unabhängig geprüft |
| 67 | 63 | Ereignisgebundene Hooks | B1 | Der Agent vergisst eine Prüfung nach dem Bearbeiten. | Nach Agentenaktionen Prüfungen per Hook ausgelöst und fehlerhafte Schritte blockiert |
| 68 | 64 | Prüfbare Anforderungen | B1 | Wann genau soll die KI welches Verhalten umsetzen? | Anforderungen für den Agenten mit passenden EARS-Satzmustern präzisiert |
| 69 | 65 | Symbole und Beziehungen | B1 | Wie weit reicht diese Änderung im großen Repository? | Den Suchbereich des Agenten anhand von Symbolen und Abhängigkeiten im Codegraphen eingegrenzt |
| 70 | 66 | Abläufe nachvollziehen | B4 | Warum hat der Agent dieses Tool gewählt? | Agenten-Traces auf Toolwahl, Übergaben, Kontext und Fehlerursachen untersucht |
| 71 | 67 | Repräsentative Evals | B4 | Ist die neue Agentenversion wirklich besser? | Typische Agentenaufgaben mit Erfolgsmaßstäben und Vergleichsvarianten ausgewertet |
| 72 | 68 | Begrenzte Ausführungsschleifen | B1 | Der Agent versucht es endlos weiter. | Auslöser, Erfolgsnachweis, Budget, Abbruch und Übernahme für einen Agentenauftrag festgelegt |
| 73 | 69 | Ergänzende Evals | B4 | Grüne CI, aber unbrauchbare Agentenergebnisse? | Technische Pflichtprüfungen um typische Agentenaufgaben mit Bewertungskriterien ergänzt |
| 74 | 70 | Sichtbare Übergänge | B2 | Wo verzweigt der Agentenablauf? | Schritte, Verzweigungen und Übergänge eines Agentenablaufs sichtbar gemacht |
| 75 | 94a | Strukturierte Ausgabe, Memory und RAG | B2 | Kann meine Anwendung die KI-Antwort verarbeiten? | KI-Antworten in einem vorgegebenen Datenformat entgegengenommen und automatisch validiert |
| 76 | 71 | Regression und Verbesserung | B4 | Wie verhindern wir denselben Agentenfehler beim nächsten Update? | Eval-Ergebnisse zum Erkennen von Regressionen und Verbessern des Agentenablaufs genutzt |
| 77 | 72 | Technische Grenzen | B4 | Was begrenzt den Agenten außerhalb des Prompts? | Modell, Tools, Kontext und Zustände mit Sandbox, Netzwerkregeln und Prüfungen begrenzt |
| 78 | 73 | Vergleichbare Agentenabläufe | B1 | Sparen parallele Agenten wirklich Zeit? | Parallele und serielle Agentenarbeit bei gleicher Aufgabe nach Qualität, Zeit, Kosten und Reviewaufwand verglichen |
| 79 | 74a | Wiederaufnahme und Memory | B1 | Ein langer Agentenlauf wurde unterbrochen. | Einen unterbrochenen Agentenlauf aus einem gespeicherten Zustand fortgesetzt |
| 80 | 74b | Wiederaufnahme und Memory | B2 | Wo hält mein Agent seinen Arbeitsstand fest? | Im eigenen Agentensystem den aktuellen Bearbeitungszustand eines Agenten gespeichert |
| 81 | 75 | Modell- und API-Bestand | B4 | Welche KI-Schnittstellen müssen wir aktualisieren? | Modell-IDs, API- und SDK-Versionen, Formate und Abkündigungen erfasst |
| 82 | 76 | Abgesicherter Wechsel | B4 | Können wir das Modell ohne Qualitätsverlust wechseln? | Modellwechsel mit angepassten Prompts, typischen Aufgaben, Freigabekriterien und Rückfallplan geprüft |
| 83 | 77 | Dokumente aufbereiten | B2 | Die KI findet die falsche Stelle im Dokument. | Dokumente mit Struktur, Herkunft und passenden Abschnitten für die KI-Suche aufbereitet |
| 84 | 78a | Berechtigte Belege | B2 | Darf die KI diese Antwort überhaupt belegen? | Geprüft, dass die KI nur Dokumente nutzt, auf die der Nutzer zugreifen darf |
| 85 | 78b | Berechtigte Belege | B2 | Die KI zitiert längst gelöschte Dokumente. | Geprüft, dass geänderte oder gelöschte Dokumente korrekt berücksichtigt werden |
| 86 | 78c | Berechtigte Belege | B2 | Was tut die KI, wenn die Quellen nichts hergeben? | Geprüft, dass die KI fehlende Belege kenntlich macht |
| 87 | 79 | Treffer auswählen | B2 | Die beste Quelle steht weit unten. | Hybride Suche und Reranking mit typischen Dokumentenfragen verglichen |
| 88 | 80 | Routing und Rückfallroute | B2 | Was passiert, wenn das gewählte Modell ausfällt? | Modelle nach Fähigkeiten, Qualität, Latenz und Kosten zugeordnet und eine Rückfallroute festgelegt |
| 89 | 81 | Strukturierte Entscheidungen | B2 | Wie nutzt die Anwendung die Modellauswahl? | Eine strukturierte Auswahl aus vorgegebenen Modelloptionen verarbeitet |
| 90 | 82a | Erkennbare KI-Beteiligung | B4 | Wie erkennen Menschen und Systeme den KI-Anteil? | KI-Beteiligung für die Nutzer sichtbar gekennzeichnet |
| 91 | 83 | Lokales Modell | B4 | Reicht meine Hardware für ein lokales Modell? | Lokales Modell auf Qualität und Hardwarebedarf erprobt |
| 92 | 84 | Ausführbare Architekturregeln | B1 | Der KI-Diff verletzt unbemerkt Modulgrenzen. | KI-Änderungen mit ArchUnit auf erlaubte Abhängigkeiten, öffentliche Schnittstellen und Zyklenfreiheit geprüft |

### Werkzeuge und Spezialfälle

| Rang | Bezug | Teilthema im Bestand | Schwerpunkt | Einstieg | Praxisziel |
| ---: | --- | --- | --- | --- | --- |
| 93 | 85 | Versionsbezogene Dokumentation | B1 | Die KI verwendet eine veraltete Bibliotheksversion. | Bibliotheksaufrufe der KI mit Context7 und der Originaldokumentation der eingesetzten Version abgeglichen |
| 94 | 86 | OpenSpec | B1 | Wie beschreibe ich eine Änderung mit OpenSpec? | Eine Änderung mit OpenSpec spezifiziert und die Agentenarbeit an den Abnahmekriterien geprüft |
| 95 | 87 | Spec Kit | B1 | Wie organisiere ich einen Auftrag mit Spec Kit? | Eine Änderung mit Spec Kit spezifiziert und die Agentenarbeit an den Abnahmekriterien geprüft |
| 96 | 88 | Kiro | B1 | Wie bearbeite ich eine Änderung mit Kiro? | Eine Änderung mit Kiro spezifiziert und die Agentenarbeit an den Abnahmekriterien geprüft |
| 97 | 89 | Rezeptbasierte Migration | B1 | Die KI muss viele gleichartige Stellen ändern. | Den Agenten eine wiederkehrende Migration mit OpenRewrite-Rezepten durchführen lassen |
| 98 | 90 | Geprüfte API-Dokumentation | B1 | Passt die erzeugte API-Dokumentation zum Java-Projekt? | Java-API-Dokumentation mit passendem JDK erzeugt, geprüft und dem Agenten als Referenz bereitgestellt |
| 99 | 91 | Direkter Modellzugriff | B2 | Ich brauche nur einen begrenzten Modellaufruf. | Eine begrenzte Modellanbindung über ein Anbieter-SDK umgesetzt |
| 100 | 92 | Spring-AI-Integration | B2 | Wie verbinde ich meine Spring-Anwendung mit der KI? | Modellzugriff, Tools und Kontext mit Spring AI integriert |
| 101 | 93 | LangChain4j-Integration | B2 | Wie verbinde ich meine Java-Anwendung über LangChain4j mit der KI? | Modellzugriff, Tools und Kontext mit LangChain4j integriert |
| 102 | 94b | Strukturierte Ausgabe, Memory und RAG | B2 | Meine Anwendung vergisst die letzte Frage. | Im eigenen Agentensystem den Gesprächskontext über mehrere KI-Anfragen hinweg erhalten |
| 103 | 94c | Strukturierte Ausgabe, Memory und RAG | B2 | Wie bekommt mein Agent die passenden Dokumentstellen? | Im eigenen Agentensystem relevante Dokumentenausschnitte für die Beantwortung einer Anfrage bereitgestellt |
| 104 | 95 | Werkzeuge und Kontext | B2 | Wie bekommt die KI Zugang zu Projektwerkzeugen? | Eine KI-Anwendung über MCP mit Tools und Kontextquellen verbunden |
| 105 | 96 | Lokaler Agenten-Harness | B4 | Kann ich die Agentenumgebung lokal betreiben? | Lokalen Agenten-Harness nach Toolrechten und Wartungsaufwand erprobt |
| 106 | 97 | Interne KI-Workflows | B4 | Eignet sich eine interne Plattform für unsere Abläufe? | Interne KI-Plattform mit kontrollierten Abläufen und Datenflüssen erprobt |
| 107 | 82b | Erkennbare KI-Beteiligung | B4 | Wie erkennen Menschen und Systeme den KI-Anteil? | KI-generierte Inhalte maschinenlesbar gekennzeichnet |
| 108 | 98 | Nachvollziehbare Herkunft | B4 | Wie wurde dieser Inhalt verändert? | Herkunft und Bearbeitung KI-generierter Inhalte mit Content Credentials nachvollzogen |
| 109 | 99 | Versioniertes Fachwissen | B1 | Wie gebe ich Fachwissen mit Quellen versioniert weiter? | Dem Agenten versioniertes Fachwissen mit Quellen und Metadaten als OKF-Bundle bereitgestellt |
| 110 | 100 | Beziehungen erschließen | B2 | Die Antwort hängt von mehreren Dokumentbeziehungen ab. | Graphsuche für eine Beziehungsfrage mit einfacherer Suche verglichen |
| 111 | 101 | Weniger Bits | B4 | Das lokale Modell braucht zu viel Speicher. | Quantisierte Ausführung nach Speicherbedarf, Laufzeit und Ergebnisqualität bewertet |
| 112 | 102 | Berechnungen wiederverwenden | B4 | Wiederkehrende Eingaben kosten zu viel Rechenzeit. | KV- und Prefix-Caching beim selben Ablauf nach Laufzeit und Speicher verglichen |
| 113 | 103 | Ein kleineres Modell trainieren | B4 | Lohnt sich das Training eines kleineren Modells? | Distillation für eine Aufgabe gegen ein vorhandenes kleines Modell abgewogen |
| 114 | 104 | Editor und Coding-Agent | B2 | Wie kommuniziert der Editor mit dem Agenten? | Editor und Coding-Agent über ACP verbunden und die Protokollversion abgeglichen |
| 115 | 105 | Agentenzusammenarbeit | B2 | Wie tauschen Agenten Aufgaben und Ergebnisse aus? | Agenten über A2A-Nachrichten, Aufgaben und Ergebnisse verbunden |
| 116 | 106 | Spring-AI-Alibaba-Integration | B2 | Wie setze ich einen Agentenablauf mit Spring AI Alibaba um? | Einen konkreten Agentenablauf mit Spring AI Alibaba integriert |

## Beschlossene Neuzuschnitte

Die Bezüge 25, 33, 36, 44, 74, 78, 82 und 94 werden durch die 18 mit Buchstaben
bezeichneten Ziele ersetzt. Die Wiederverwendung aus 33 ist bereits mit Bezug 16
abgedeckt. Bei 44 gehören Platzhalter zur Darstellung. Die Prüfmethode bleibt frei.
Bei 74 bleibt die Trennung von Bearbeitungszustand und langfristigem Wissen im
erklärenden Thema. Bei 94c steht das Bereitstellen der Dokumentstellen für das
eigene System im Vordergrund, bei 78 die Prüfung der Ergebnisse.

Alle 18 Ziele erhalten neue IDs und starten offen. Frühere manuelle Markierungen
und Projektzuordnungen bleiben lokal an ihren alten IDs erhalten. Sie werden weder
übertragen noch mitgezählt. Beide Abenteuer ordnen den neuen Zielen passende
Entscheidungen zu. Alte Geschichten bleiben spielbar, getroffene Wahlen bestehen.

Bei den übrigen 98 Zielen vor der Übernahme den Bedeutungsumfang mit dem
bisherigen Teilthema abgleichen. Reine Umformulierungen behalten ihre ID.
Ändert sich die Bedingung für das Abhaken fachlich, gilt ebenfalls eine neue ID.
Beispielsweise belegt eine selbst erzeugte API-Dokumentation noch keine Übergabe
an den Agenten. Für betroffene Themen auch Alltagsanker, Kernkonzept, Beispiele,
Quellen, Relevanzbezüge und beide Abenteuer prüfen.
