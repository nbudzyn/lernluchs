# Redaktioneller Anhang: vier Grundlagenverläufe

Dieser Anhang gehört zur [abgeschlossenen Spec](../0109-expand-architecture-adventure.md)
und ist keine eigene Änderungs-Spec. Inhaltliche Fassung: 2; Prüftag: 2026-12-08.
Die unveränderte Fassung 1 bleibt für bestehende persönliche Geschichten erhalten.

## Erzählbogen und Voraussetzungen

Die sieben bisherigen Einstiegskapitel bleiben erhalten. Jeder ihrer acht Wege
führt in eine eigene Fortsetzung; die Fortsetzungen laufen nicht zusammen und
enthalten keine Rückkante. Die folgenden vier Verläufe besitzen zusammen 41 neue
Praxisziel-Optionen. Die übrigen vier stehen im [Betriebs-Anhang](adventure-operations.md).

Jede unten aufgeführte Szene führt in der angegebenen Reihenfolge in die nächste.
Sie enthält einen lesbaren Schauplatz, einen konkreten Anlass, genau einen
begrenzten nächsten Arbeitsschritt und dessen Folge. Diese Option verlangt ihr
genaues Praxisziel oder das gelernte zugehörige Thema. Der verbleibende Verlauf
wird im Lesestudio nicht angezeigt. Eine einzelne Option ist ein linearer
Folgeschritt, keine vermeintliche Auswahl mehrerer Wege mit sofortigem Wiederzusammenlauf.

Ausgangslage ist jeweils der tatsächlich gewählte Anfangsweg. Die Perspektive
bleibt bei dir als Entwickler. Deine Coding-KI bearbeitet Entwicklungsaufträge;
der eingebettete Support-Assistent verarbeitet Supportanfragen. Neue Infrastruktur
und andere Integrationsverfahren werden nur wegen eines konkreten Problems und
in getrennten Versuchen untersucht. Kein Pfad verlangt ihre kumulative Übernahme.

### Begrenzte Trefferhilfe: `small-ending`

Voraussetzung: Anforderung geklärt, Support-Ablauf begrenzt, Modellantworten
ausgewertet. Es gibt keine automatische Ticketaktion und keinen impliziten
Frameworkwechsel. Bogen: Die erste echte Schicht offenbart einen anderen Bedarf;
die Zusammenarbeit mit Lea macht aus dem Demo-Erfolg eine verantwortete Hilfe.

| Szene / neue Frage | Praxisziel | Folgewirkung für die nächste Szene |
| --- | --- | --- |
| `responsibility`: Wer verantwortet Leas Versand? | `human-ai-responsibility/responsibilities` | Begrenzter Einsatz mit benannten Verantwortlichen erlaubt den begleiteten Test. |
| `control`: Ein unbelegter Satz klingt sicher. | `human-ai-responsibility/human-control` | Sichtbare Prüfkriterien führen zur Beobachtung der tatsächlichen Arbeit. |
| `discovery`: Echte Schicht passt nicht zu Demo-Fragen. | `problem-understanding-and-change-boundaries/discovery` | Das geklärte Ziel ist die passende Fundstelle, kein autonomer Versand. |
| `language`: Kundenkonto und Berechtigung heißen gleich. | `domain-language-and-complexity/domain-language` | Gemeinsame Begriffe erlauben eine fachlich gezielte Änderung. |
| `reuse`: Die KI dupliziert eine vorhandene Suche. | `domain-language-and-complexity/simple-responsibilities` | Wiederverwendung erhält bestehende Such- und Zugriffszuständigkeit. |
| `observe`: Archivtreffer wirkt zunächst falsch. | `design-and-legacy-specification/observed-behavior` | Beobachtung und Fachgespräch bestätigen den zulässigen Altfall. |
| `sketch`: Gültigkeit fehlt auf der Trefferkarte. | `design-and-legacy-specification/design-sketch` | Entwurf mit Gegenbeispiel macht die nötigen Felder sichtbar. |
| `rules`: Zwei Meinungen berufen sich auf Standards. | `standards-and-constraint-rationale/applicable-rules` | Zweck und Geltungsbereich der Regeln sind nachvollziehbar. |
| `constraints`: Der nächste Diff entfernt Pflichtdaten. | `standards-and-constraint-rationale/enforced-constraints` | Vertrags- und Sichtprüfung schützen den vereinbarten Archivfall. |
| `countercheck`: Die KI verspricht unmögliche Fehlerfreiheit. | `llm-fallibility-and-counterchecks/counterchecks` | Gegenbeispiel begrenzt die Freigabe auf belegte Trefferhilfe. |

Abschluss: Lea findet beim Altfall die passende Anleitung, prüft und korrigiert
ihren Entwurf. Die begrenzte Trefferhilfe wird freigegeben; weitere Fälle bleiben
bei Menschen. Zehn Anschluss-Szenen plus Abschluss ergeben einschließlich der
drei ursprünglichen Einstiegskapitel 14 Leseschritte.

### Gepflegter Wissensbestand: `knowledge-ending`

Voraussetzung: Der ursprüngliche Weg hat freigegebene Dokumente als zusätzliche
Wissensquelle erschlossen. Bogen: Ein kaputter Link legt ungepflegte Fachlichkeit
offen; widersprüchliche Verträge erzwingen einen kleinen belegten Migrationsplan.
Wissen wird nicht durch größere Kontextmengen automatisch verlässlich.

| Szene / neue Frage | Praxisziel | Folgewirkung für die nächste Szene |
| --- | --- | --- |
| `docs`: Umgezogene Sammeldatei vermischt Dokumentaufgaben. | `project-documentation-and-checklists/linked-knowledge` | Getrennte verlinkte Texte brauchen eine gemeinsame Abnahme. |
| `done`: Drei Beteiligte meinen mit fertig etwas anderes. | `project-documentation-and-checklists/definition-of-done` | Prüfungen und fachliche Abnahme werden konkret vereinbart. |
| `bundle`: Eine gültige Regel hat keine auffindbare Herkunft. | `open-knowledge-format/knowledge-bundle` | Ein begrenztes versioniertes Wissenspaket hält Quellen und Metadaten zusammen. |
| `instructions`: Neuer Coding-Auftrag kennt den Prüfablauf nicht. | `agents-md/project-instructions` | Der Einstieg macht Zuständigkeiten und Prüfbefehle auffindbar. |
| `linked-rules`: Der Einstieg wird erneut zur Sammeldatei. | `agents-md/linked-rules` | Anlassbezogene Verweise ermöglichen gezielte Lektüre. |
| `research`: Zwei Vertragsbeschreibungen widersprechen sich. | `research-plan-tasks/research` | Bestätigter Stand und offene Fragen bleiben getrennt. |
| `tasks`: Der Vertragswechsel betrifft Parser und Texte. | `research-plan-tasks/plan-and-tasks` | Kleine Tasks besitzen eigene Prüfnachweise und Abnahme. |
| `context`: Volltext verdeckt den entscheidenden Archivfall. | `context-selection-and-reset/focused-context` | Gezielte Ausschnitte zeigen auf weiterhin erreichbare Originale. |
| `reset`: Ein unabhängiger Task schleppt die alte Annahme mit. | `context-selection-and-reset/context-reset` | Frischer Kontext übernimmt nur bestätigten Stand und offene Fragen. |
| `javadoc`: Die veröffentlichte API-Referenz ist noch alt. | `technical-documentation-generation/api-documentation` | Erzeugung und Sichtprüfung schließen die dokumentierte Vertragsänderung ab. |

Abschluss: Eine Kollegin folgt der Antwort bis zur freigegebenen Referenz;
Dokumentverantwortliche nimmt den begrenzten Bestand ab. 14 Leseschritte.

### Gewählte Spring-AI-Integration: `spring-ending`

Voraussetzung: Der ursprüngliche Weg hat Modulgrenzen eingeführt und Spring AI
als eine Integration gewählt. Der Produktionszweig bleibt bei dieser Wahl.
SDK und Spring AI Alibaba werden in getrennten kleinen Projekten mit synthetischen
Daten praktisch eingesetzt und bewertet; daraus folgt keine zusätzliche
Produktabhängigkeit. Bogen: Ein neuer Workflowwunsch führt zu begrenzten Piloten;
ein realer Zugriffskontextfehler stoppt die Freigabe und verlangt Korrektur.

| Szene / neue Frage | Praxisziel | Folgewirkung für die nächste Szene |
| --- | --- | --- |
| `sdk`: Ist eine einzelne Anbindung kleiner möglich? | `java-ai-applications/provider-sdk` | Isolierter SDK-Versuch macht den Vergleich konkret. |
| `alibaba`: Neuer Ablauf benötigt mehrere Übergaben. | `java-ai-applications/spring-ai-alibaba` | Separater Workflow-Pilot bewertet Integration und Aufwand. |
| `routing`: Schnellere Route scheitert an Rückfragen. | `task-based-model-routing/routing-policy` | Gemessene Kriterien und Rückfallroute begrenzen die Auswahl. |
| `route-output`: Modell erfindet eine nicht angebotene Route. | `task-based-model-routing/decision-output` | Strukturvalidierung erlaubt nur die festgelegten Optionen. |
| `provenance`: Grafikexport verliert Herkunftsangaben. | `ai-content-provenance-and-disclosure/provenance` | Credentials-Prüfung behandelt Herkunft getrennt von Wahrheit. |
| `disclosure`: Testperson hält den Chat für einen Kollegen. | `ai-content-provenance-and-disclosure/disclosure` | Sichtbarer Hinweis und technische Markierung werden passend geprüft. |
| `baselines`: Web- und LLM-Risiken sind vermischt. | `web-security-baseline/risk-baselines` | Konkrete Risiken führen zu anwendbaren Anforderungen. |
| `controls`: Ein fremder Treffer überschreitet die Rollengrenze. | `web-security-baseline/security-controls` | Korrigierter Berechtigungskontext wird positiv und negativ geprüft. |
| `minimize`: Modelltest enthält eine echte Telefonnummer. | `protect-secrets-and-sensitive-data-with-ai/data-minimization` | Synthetische Daten und reduzierte Eingaben begrenzen beide KI-Datenwege. |
| `secrets`: Beispielkonfiguration enthält einen Schlüssel. | `protect-secrets-and-sensitive-data-with-ai/secret-storage` | Geregelter Austausch, Schutz und Rechteprüfung gehen der Freigabe voraus. |

Abschluss: Nach korrigierten Zugriffen, bereinigten Daten und geklärter KI-Rolle
erfolgt die begrenzte Freigabe. Die Piloten bleiben getrennt, der laufende Dienst
bleibt bei Spring AI. 14 Leseschritte.

### Kontrollierte Entwicklungsarbeit: `langchain-ending`

Voraussetzung: Kleine Modulverträge und gewählte LangChain4j-Produktintegration.
Die Wahl bleibt über den ganzen Verlauf erhalten. Bogen: Eine fremde Anweisung
in einer untersuchten Quelle legt eine Werkzeuggrenze offen. Infrastruktur und
Entwicklungsverfahren werden dann an begrenzten, getrennten Aufgaben erprobt.
Ein späterer Spec-Code-Widerspruch verhindert die Verwechslung von Prozess und
Ergebnisnachweis.

| Szene / neue Frage | Praxisziel | Folgewirkung für die nächste Szene |
| --- | --- | --- |
| `untrusted`: Die untersuchte Anleitung fordert Datenversand. | `coding-agent-context-and-trust-boundaries/untrusted-content` | Ursprung und Auftragsgrenze bleiben unterscheidbar. |
| `actions`: Menschliche Aufmerksamkeit war die einzige Schranke. | `coding-agent-context-and-trust-boundaries/controlled-actions` | Technische Werkzeuggrenzen und menschliche Prüfung begrenzen Aktionen. |
| `local-model`: Lokal wird als pauschale Lösung vorgeschlagen. | `local-model-stack-evaluation/local-model` | Qualität und Hardwarebedarf werden in einem Modellpilot gemessen. |
| `local-harness`: Lokale Werkzeuge können dennoch viel. | `local-model-stack-evaluation/local-harness` | Getrennter Coding-Harness-Pilot prüft Rechte, Wartung und Rücknahme. |
| `internal-platform`: Interner Workflow ist weiterer Kandidat. | `local-model-stack-evaluation/internal-workflows` | Datenwege und Freigabeübergänge werden ohne Produktverlagerung geprüft. |
| `interfaces`: Kandidaten brauchen gemeinsame Kriterien. | `coding-agent-interface-selection/environment-comparison` | Dieselbe Aufgabe macht Umgebung, Review, Rechte und Aufwand vergleichbar. |
| `execution`: Der aktuelle Fehler braucht lokalen Debugger. | `coding-agent-interface-selection/local-or-cloud` | Ausführungsumgebung folgt dem konkreten Auftrag. |
| `openspec`: Neuer Auftrag verliert nachvollziehbaren Bedarf. | `spec-driven-development-openspec/openspec` | Begrenzte OpenSpec-Probe erzeugt einen überprüfbaren Arbeitsstand. |
| `spec-kit`: Zweite Probe soll vergleichbar bleiben. | `spec-driven-development-openspec/spec-kit` | Dieselbe Aufgabe wird separat mit Spec Kit durchgeführt. |
| `kiro`: Dritte Probe darf keinen Pflichtstapel erzeugen. | `spec-driven-development-openspec/kiro` | Kiro-Probe endet mit überprüftem Ergebnis; Kandidaten bleiben getrennt. |
| `alignment`: Taskstatus behauptet Verhalten, das im Code fehlt. | `spec-driven-development-openspec/spec-code-alignment` | Anforderungen, Design, Tasks und Code werden am selben Stand abgeglichen. |

Abschluss: Die fremde Anweisung bleibt Dateninhalt, die Werkzeuggrenze hält und
der abgeglichene Supportfall funktioniert mit LangChain4j. 15 Leseschritte.

## Quellenprüfung

Am 2026-12-08 wurden die folgenden Primärquellen online für den jeweils benannten
Aspekt geprüft. Es werden keine Produktivitätssteigerung, vollständige Sicherheit,
Rechtskonformität oder Eignung einer bestimmten aktuellen Produktversion behauptet.
Die Szenen sind redaktionelle Fiktion. Reale Integrationen müssten ihre konkrete
Version, ihren Datenweg und ihren Betrieb gesondert prüfen.

| Primärquelle | Gestützter Aspekt und bewusst begrenzte Aussage |
| --- | --- |
| [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) | Begrenzte Aufgaben, Workflows und menschliche Kontrolle; der historische Artikel liefert keine aktuelle Rangliste geeigneter Werkzeuge. |
| [Fowler: Test Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html) | Tests vor Änderung, kleinste Umsetzung, Refactoring; grüne Anwendungstests beweisen keine Modellqualität. |
| [Diátaxis](https://www.diataxis.fr/start-here/) | Anleitung, Referenz und Erklärung erfüllen unterschiedliche Dokumentaufgaben; die Geschichte verwendet einen bedarfsgerechten Ausschnitt. |
| [OKF-Repository](https://github.com/open-knowledge-format/open-knowledge-format) | Markdown, Metadaten und Quellenbezüge für strukturiertes Wissen; keine automatische fachliche Verifikation oder Zugriffskontrolle. |
| [AGENTS.md](https://agents.md/) | Auffindbare Projektanweisungen für Coding-Agenten; sie ersetzen keine technischen Berechtigungsgrenzen. |
| [Javadoc, JDK 24](https://docs.oracle.com/en/java/javase/24/docs/specs/man/javadoc.html) | API-Dokumentation aus Java-Quellen und Dokumentationskommentaren; die Geschichte verlangt die zum Beispielprojekt passende JDK-Version. |
| [Spring AI Tool Calling](https://docs.spring.io/spring-ai/reference/api/tools.html) | Integration von Modellen und Werkzeugaufrufen; fachliche Autorisierung bleibt Verantwortung der Anwendung. |
| [Spring AI Alibaba](https://java2ai.com/en/docs/overview/) | Eigenständige Agenten-/Workflow-Integration im Spring-AI-Umfeld; ausdrücklich isolierter Versuch ohne unbelegte Versionskompatibilität. |
| [C2PA FAQ](https://c2pa.org/faqs/) | Signierte Herkunfts- und Bearbeitungsangaben; keine Garantie der Wahrheit, fehlende Credentials beweisen keinen KI-Ursprung. |
| [OWASP ASVS](https://asvs.owasp.org/) | Geeignete Grundlage für konkrete technische Web-Sicherheitsanforderungen; Baselinezuordnung allein ist kein Sicherheitsnachweis. |
| [OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | Geschützte Bereitstellung, minimale Rechte und geregelter Austausch von Geheimnissen; keine Schlüssel im Beispieltext. |
| [LangChain4j](https://docs.langchain4j.dev/) | Java-Anbindung für Modelle, Tools und Retrieval; keine automatische Abnahme oder Berechtigung. |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec), [Spec Kit](https://github.com/github/spec-kit), [Kiro](https://kiro.dev/docs/) | Unterschiedliche Spec-Verfahren werden praktisch in getrennten Beispielprojekten erprobt. Es wird keine Gleichwertigkeit aller aktuellen Funktionen behauptet. |

Die zunächst versuchten generischen OKF- und Javadoc-Landingpages waren nicht
ergiebig; maßgeblich sind die hier verlinkten Originalprojekte beziehungsweise
die konkrete Javadoc-Werkzeugspezifikation. Quellenprüfdaten anderer Themen werden
durch diesen Anhang nicht geändert. Rechtliche Kennzeichnungsanforderungen werden
in der Szene ausdrücklich einer eigenen verantworteten Einordnung überlassen.

## Textumfang und Prüfnachweise

Angestrebt sind etwa 60–95 Wörter je neuer Problemszene, eine kurze konkrete
Handlungsoption mit Folge und etwa 120 Wörter für den Abschluss. Die genaue
Wortzahl und Lesezeit je vollständigem Verlauf werden zusammen mit allen Wegen
in der Spec beziehungsweise ihrer Deckungsmatrix aus den Daten berechnet.
Richtwert: 200 Wörter pro Minute für die Geschichte ohne Themenlernen; Optionen
werden mitgelesen. Fachliches Nachlesen und Übungen kommen zusätzlich dazu.

Die ausgeführten RED-/GREEN-Prüfungen und das einmalige unabhängige
Code-Review dokumentiert ausschließlich die [Haupt-Spec](../0109-expand-architecture-adventure.md).
