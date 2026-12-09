# Redaktioneller Anhang: vier Betriebswege

Dieser Anhang gehört ausschließlich zur [abgeschlossenen Änderungs-Spec](../0109-expand-architecture-adventure.md). Er ist keine weitere aktive Story. Die Szenen liegen in `src/verticals/architecture-adventure/supportOperations.ts`. Prüftag: 2026-12-08.

## Erzählerischer Entwurf

Alle vier Wege setzen den bisherigen One-Shot-Einstieg und genau die drei bereits gewählten Entscheidungen voraus. Der alte Abschluss wird bei neuen Geschichten zu einer Anschlusszene. Danach laufen die Wege getrennt und zyklenfrei weiter; kein Kapitel wird zwischen ihnen zusammengeführt. Version 1 bleibt unverändert.

Jede Folgeszene setzt ausschließlich die tatsächlich vorangegangenen Szenen ihres Weges voraus. Es gibt je Szene genau einen begründeten nächsten Arbeitsschritt, der über das zugehörige Praxisziel oder das gelernte Thema freigegeben wird. Die Wahl des fachlichen Weges erfolgt zuvor im bestehenden Entscheidungsbaum. Keine künstlichen Alternativen münden unmittelbar wieder in dieselbe Fortsetzung. Ein Folgeschritt bedeutet eine konkrete Anwendung mit szenisch beschriebenem Anlass und überprüfbarer Konsequenz, kein bloßes Vorlesen eines Praxisziels.

Zielgruppe sind Entwickler beim Aufbau eines begrenzten Support-Assistenten. Die Du-Perspektive bleibt durchgehend erhalten. Die Coding-KI ändert und prüft das Projekt; der Produkt-Agent recherchiert, entwirft Antworten und bereitet Ticketaktionen vor. Beide Rollen werden besonders im Skill-, ACP- und Abschlusskapitel ausdrücklich auseinandergehalten.

| Einstieg und Bogen | Neue Entscheidungsszenen | Gesamte Leseschritte einschließlich Einstieg und Ende | Abschlusskriterium |
| --- | ---: | ---: | --- |
| `evaluated-ending`: guter Durchschnitt → verdeckter Mandantenfehler → Ursache und Regression → angekündigter Modellwechsel → geprüfte Freigabe | 11 | 15 | Der schwierige Fall ist nachvollziehbar eingegrenzt; Migration und fachliche Übernahme sind geprüft. |
| `approval-ending`: vorhandene Freigabe → veralteter Entwurf → zugängliche Vorschau → begrenzte Protokollanbindungen → technisch wirksamer Übergang | 10 | 14 | Das Ja gilt einer konkreten aktuellen Ticketfassung; Umgehungswege sind geprüft und gesperrt. |
| `bounded-ending`: kurzer Produktablauf → wiederholte Entwicklungsarbeit → fehlerhafte Verdichtungen → begrenztes Verfahren → wirksame Gates und Auftragsbewertung | 10 | 14 | Wiederkehrende Arbeit hat ein geprüftes Verfahren; technisches Grün und Auftragserfüllung werden getrennt bewertet. |
| `durable-ending`: belastbare Wiederaufnahme → unabhängige Entwicklungsaufträge → Konflikt und Übergabe → Vergleich → zweiter Abbruch → begrenzter geprüfter Fix | 11 | 15 | Wiederaufnahme hinterlässt genau eine bestätigte Aktion; Entwicklungsergebnisse lassen sich bewusst übernehmen. |

Die Wendepunkte ergänzen bekannte Informationen: Ein guter Eval-Durchschnitt verbarg einen Einzelfall; eine sichtbare Freigabe band noch nicht jede Entwurfsfassung; Verdichtung verlor eine wichtige Grenze; der bisher geprüfte einzelne Abbruch deckte nicht zwei aufeinanderfolgende Abbrüche ab. Keine Szene löscht Lernmarkierungen oder deutet eine alte Entscheidung um.

Angestrebt sind ungefähr 60–90 Wörter Szene, dazu etwa 25–45 Wörter für Handlung und Konsequenz; Abschlüsse sind etwas ruhiger und länger. Bei etwa 200 Wörtern pro Minute ergibt dies für die vollständigen Wege grob sieben bis zehn Minuten einschließlich Wahltexten, ohne Themenlernen. Die endgültige datenbasierte Wortzählung und Lesezeitschätzung gehört in den gemeinsamen Entwurfsnachweis. Die vier Wege haben keine zusätzlichen frühen Enden: Ihr anfänglich begrenzter Bedarf ist bereits im alten Version-1-Weg abschließbar; neue Geschichten führen den jeweiligen vorbereiteten Konflikt zu Ende.

## Szenen und Praxisziele

Die Tabellen sind redaktionelle Nachweise und erscheinen nicht als Graph oder Zukunftsvorschau in der Lernendenoberfläche. Konkrete Szenentexte, einzige Wahl und Konsequenz stehen unmittelbar am genannten Datensatz. Bei jeder Zeile gilt als zusätzliche Voraussetzung die vorangegangene Zeile des eigenen Weges. Die erste Zeile verwendet als Kapitel-ID die bisherige End-ID; der Tabellenbezeichner bleibt Bestandteil der dauerhaften Entscheidungs-ID mit Suffix `-action`.

| Szenenbezeichner | Neues Problem / Lerngegenstand | Praxisziel (`Thema/Teilthema`) | Konsequenz der Handlung |
| --- | --- | --- | --- |
| `eval-repository-map` | Kundenverwechslung, unklarer Reparaturort | `codegraphs-for-large-repos/codegraph` | Tatsächlicher Aufrufpfad grenzt Module ein. |
| `eval-find-contract` | Ähnliche Namen ersetzen keine fachliche Bedeutung | `codegraphs-for-large-repos/complementary-access` | Textfundstelle und tatsächliche IDE-Verwendungen werden verbunden. |
| `eval-trace-cause` | Falscher Kontext vor dem Modellaufruf | `agent-evals-and-traces/trace-analysis` | Werkzeugparameter und Zuständigkeit als Ursache belegt. |
| `eval-regression-set` | Einzelfix deckt Varianten noch nicht ab | `agent-evals-and-traces/regression-feedback` | Fehlerfamilie wird bei Änderungen erneut bewertet. |
| `eval-lifecycle-notice` | Angekündigte Ablösung, unklarer Versionsstand | `model-and-api-lifecycle/lifecycle-inventory` | Wartungsstand mit IDs, Formaten, Fundstellen und Zuständigkeit. |
| `eval-dependency-choice` | Hilfspaket führt unbegründeten Zusatzumfang ein | `dependency-security-assessment/dependency-selection` | Auswahl anhand konkreten Nutzens, Lizenz und Wartung. |
| `eval-advisory` | Scanmeldung ohne Einordnung des Einsatzes | `dependency-security-assessment/vulnerability-triage` | Auswirkung, Erreichbarkeit, Unsicherheit und Behebung priorisiert. |
| `eval-recipe` | Wiederholte mechanische Anpassungen driften auseinander | `refactorings-and-migrations-with-openrewrite/recipe-migration` | Passendes Rezept, vollständiger Diff und Verhalten geprüft. |
| `eval-model-switch` | Neue Anbindung antwortet ohne nötige Rückfrage | `model-and-api-lifecycle/evaluated-migration` | Kandidat an repräsentativen Aufgaben, Kriterien und Rückfall geprüft. |
| `eval-review` | Unbeauftragte Verhaltensänderung trotz grüner Tests | `review-and-accept-ai-generated-changes/review-perspectives` | Umfang anhand Auftrag, Spec, Diff und Konventionen korrigiert. |
| `eval-acceptance` | Review fragt nach unbelegtem Fehlerfall | `review-and-accept-ai-generated-changes/verified-acceptance` | Hinweis selbst nachgeprüft, Nachweise ausgeführt, Übernahme entschieden. |
| `approval-preview-design` | Ja bezieht sich auf veralteten Entwurf | `ui-design-system-workflow/design-components` | Vorschau und Bestätigung im Komponentenentwurf verbunden. |
| `approval-preview-states` | Wartender und langer Entwurf im Schönwetterentwurf übersehen | `ui-design-system-workflow/component-states` | Implementierte Fehler-, Warte- und Änderungszustände sichtbar geprüft. |
| `approval-hostile-title` | Kundenbetreff wird als HTML interpretiert | `web-xss-and-safe-dom/safe-output` | Text- und Linkausgabe kontextgerecht abgesichert. |
| `approval-accessible-review` | Fokus und Empfänger bei Tastatur/Vergrößerung unklar | `ui-design-system-workflow/visual-review` | Lesbarkeit und Interaktion mit echten Zuständen geprüft. |
| `approval-tool-connection` | Neue MCP-Verbindung darf Freigabe nicht umgehen | `agent-protocol-integration/tool-protocol` | Produkt-Assistent verbindet Werkzeuge unter bestehenden Rechten. |
| `approval-specialist-task` | Diagnose ist zeitversetzter Auftrag, kein Suchtreffer | `agent-protocol-integration/agent-protocol` | A2A-Auftrag, Rückfrage, Ergebnis und Abbruch ausdrücklich verarbeitet. |
| `approval-transition-map` | Spätes Ergebnis gehört zu alter Fassung | `coding-harness-design/explicit-transitions` | Ergebnisse und erlaubte Übergänge binden sich an konkrete Fassungen. |
| `approval-harness-wall` | Produkt-Agent verlangt unvereinbarten Netzwerkzugriff | `coding-harness-design/harness-boundaries` | Sandbox, Netzwerk und Anwendungscode begrenzen Zugriff technisch. |
| `approval-editor-agent` | Entwicklungsumgebung braucht anderen Coding-Agenten | `agent-protocol-integration/client-protocol` | ACP-Revision und Entwicklungsrechte getrennt von Produktprotokollen geprüft. |
| `approval-enforced-workflow` | Direkter Aufruf überspringt sichtbare Freigabe | `automation-value-and-gates/controlled-workflow` | Serverübergang erzwingt Rechte, Prüfungen und konkrete Freigabe. |
| `bounded-repeatable-skill` | Wiederkehrende Entwicklungsprozedur wird erneut unvollständig erklärt | `agent-skills-and-commands/skill-procedure` | Geprüftes Skill-Verfahren lädt passende Ressourcen gezielt. |
| `bounded-skill-rights` | Anleitung wird mit Werkzeugrecht verwechselt | `agent-skills-and-commands/rules-and-permissions` | Projektregeln, Verfahren und technische Rechte getrennt festgelegt. |
| `bounded-output` | Roter Exitcode verschwindet in langen Ausgaben | `token-efficiency-tools/output-compression` | Verdichtung gegen vollständiges Original geprüft. |
| `bounded-context` | Zusammenfassung kehrt eine Verbotsentscheidung um | `token-efficiency-tools/context-compression` | Wichtige Entscheidungen mit erreichbaren Originalen verdichtet. |
| `bounded-answer` | Lange Antwort verdeckt Ergebnis und offenen Schritt | `token-efficiency-tools/concise-responses` | Benötigte Übergabe bleibt knapp und überprüfbar vollständig. |
| `bounded-reuse` | Coding-KI baut vorhandene Funktion erneut | `token-efficiency-tools/code-reuse` | Passende vorhandene Lösung geprüft wiederverwendet. |
| `bounded-automation-pilot` | Vorteil einer Automation noch unbelegt | `automation-value-and-gates/automation-pilot` | Gesamtaufwand einschließlich Kontrolle an vergleichbaren Fällen gemessen. |
| `bounded-blocking-gates` | Agent führt trotz gemeldetem Fehler weiter aus | `deterministic-agent-verification-gates/blocking-gates` | Fehlgeschlagene Pflichtprüfung blockiert technisch. |
| `bounded-event-hooks` | Änderung nach letztem grünen Test | `deterministic-agent-verification-gates/event-hooks` | Festgelegter Auslöser prüft den aktuellen Stand. |
| `bounded-task-evaluation` | Technisches Grün am Auftrag vorbei | `deterministic-agent-verification-gates/eval-complement` | Repräsentativer Auftrag ergänzt feste technische Gates. |
| `durable-delegation` | Zwei unabhängige Ergebnisse benötigen klare Aufträge | `parallel-agent-task-boundaries/delegation-contract` | Kontext, Werkzeuge, Ergebnis und Abnahme ausdrücklich vergeben. |
| `durable-ownership` | Teilaufträge berühren dieselbe Datei | `parallel-agent-task-boundaries/ownership-and-stop` | Zuständigkeiten und Konfliktstopps vor Arbeit festgelegt. |
| `durable-worktrees` | Gemeinsamer Ordner gefährdet getrennte Änderungen | `git-worktrees-for-isolated-changes/isolated-checkouts` | Eigene Checkouts und Branches mit gemeinsamer Historie verwendet. |
| `durable-versioned-docs` | API-Beispiel gehört zur falschen Bibliotheksversion | `versioned-library-docs-with-context7/versioned-docs` | Context7-Fundstelle am Original und tatsächlichen Stand geprüft. |
| `durable-handoff` | Übergabe ‚fast fertig‘ verliert Nachweise | `agent-context-handoffs/handoff` | Auftrag, Fakten, Entscheidungen, Prüfstand und offene Punkte bestätigt übernommen. |
| `durable-comparison` | Allgemeine Parallelitätsbehauptung aus Einzelfall | `compare-parallel-and-serial-agent-work/controlled-comparison` | Gleiche Anforderungen, Qualität, Zeit, Kosten und Reviewaufwand verglichen. |
| `durable-returning-bug` | Zwei Abbrüche erzeugen doppelten Eintrag | `bug-triage-and-pr-automation/triage-and-regression` | Fehler eingeordnet, reproduziert und mit Regression abgesichert. |
| `durable-pr-route` | Dringlicher Fix soll ungeprüft übernommen werden | `bug-triage-and-pr-automation/branch-review-pr` | Begrenzter Branch-/Review-/PR-Weg mit nachweisbaren Übergängen. |
| `durable-staging` | Unfertiges Experiment liegt neben dem Fix | `focused-git-commits/selective-staging` | Nur zusammengehöriger Diff ausgewählt und geprüft. |
| `durable-coherent-change` | Unklare Nachricht verdeckt fachlichen Anlass | `focused-git-commits/coherent-commit` | Logisch zusammengehörige Änderung verständlich beschrieben. |
| `durable-architecture-check` | Oberfläche hängt an internem Speicher | `archunit-for-java-architecture/architecture-tests` | Abhängigkeiten, öffentliche Schnittstellen und Zyklenfreiheit technisch geprüft. |

## Quellenprüfung und Grenzen

Alle folgenden Quellen wurden am 2026-12-08 als Primärquellen geöffnet und auf den genannten begrenzten Aussagebereich geprüft. Die konkreten Support-Vorfälle, Dialoge und Ergebnisse sind fiktive didaktische Übertragungen. Sie belegen weder Produktivität noch allgemeine technische Eignung eines Werkzeugs. Es werden keine Versionsnummern als zeitlos gültige Implementierungsvorgabe erzählt.

| Primärquelle | Gestützte Aussage | Grenze / Unsicherheit |
| --- | --- | --- |
| [MCP-Spezifikation](https://modelcontextprotocol.io/specification/2026-07-28) | Verbindung von KI-Anwendungen mit Kontextquellen und Werkzeugen; Rollen von Host, Client und Server. | Die Freigabe der fiktiven Ticketaktion ist Anwendungsdesign; Protokollanbindung ist keine eigenständige Berechtigung. |
| [A2A-Spezifikation](https://a2a-protocol.org/latest/specification/) | Agentenkommunikation mit Nachrichten, Tasks, Ergebnissen und Lebenszyklusoperationen. | Die eingesetzte Revision und konkrete Implementierung sind vor einer realen Integration erneut abzugleichen. Keine Aussage über beliebige Interoperabilität. |
| [ACP-v1-Übersicht](https://agentclientprotocol.com/protocol/v1/overview) | Kommunikation von Coding-Agent und Client/Editor, Sitzungs- und Werkzeugabläufe. | Zum Prüftag wird außerdem v2 Preview geführt. Die Szene verlangt deshalb ausdrücklich einen Abgleich der tatsächlich unterstützten Revision. |
| [ArchUnit User Guide](https://www.archunit.org/userguide/html/000_Index.html) | Automatisierte Java-Architekturprüfungen zu Paket-/Klassenabhängigkeiten und Zyklen. | Passende konkrete Regeln und importierter Klassenumfang bestimmen die Schutzwirkung; kein Sicherheits-Sandbox-Ersatz. |
| [OpenRewrite-Dokumentation](https://docs.openrewrite.org/) | Rezeptbasierte Quellcodetransformation und anschließende Prüfung des Diffs. | Das fiktive konkrete SDK-Rezept ist kein behauptetes verfügbares Produktrezept; die Szene verlangt, Eignung und Voraussetzungen am tatsächlichen Kandidaten zu prüfen. |
| [Git-worktree-Dokumentation](https://git-scm.com/docs/git-worktree) | Mehrere Arbeitsverzeichnisse desselben Repositorys und getrennte Branch-Arbeit. | Worktrees isolieren keine Prozesse oder persönlichen Zustände; Server und lokale Dateien bleiben bewusst zuzuordnen. |
| [Context7-Dokumentation](https://context7.com/docs/overview) | Suche nach versionsbezogener Bibliotheksdokumentation für Coding-Agenten. | Herstellerbehauptungen einer allgemeinen Halluzinationsfreiheit werden nicht übernommen. Die Szene fordert den Abgleich am Original. |
| [OWASP DOM based XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html) | Kontextgerechte Ausgabe und sichere DOM-Schnittstellen für nicht vertrauenswürdige Daten. | Textausgabe, URLs und andere Kontexte benötigen jeweils passende Behandlung; kein pauschales Escape-Verfahren. |
| [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) | Wiederverwendbare Anweisungen mit optionalen Ressourcen, die bedarfsgerecht geladen werden. | Konkrete Rechte hängen von der jeweiligen Umgebung ab; die Szene erhebt keinen Skill zum technischen Autorisierungsmechanismus. |
| [Building effective agents](https://www.anthropic.com/research/building-effective-agents) | Einfach beginnen, Workflows und Agenten unterscheiden, zusätzliche Komplexität am Bedarf ausrichten. | Veröffentlichung von 2024 mit Aktualitätshinweis des Herstellers. Nur die begrenzten Entwurfsgedanken werden übernommen, keine Werkzeugliste und keine allgemeine Erfolgsquote. |

## Nachweisstatus dieses Teilauftrags

Ausgeführte RED-/GREEN-, Deckungs-, Graph- und Browsernachweise stehen ausschließlich in der [Haupt-Spec](../0109-expand-architecture-adventure.md).
