# Content aktualisieren nach forContentUpdates.md

## Übernommene Backlog-Story

Ich möchte, dass Inhalte der Anwendung (Themen, Themenberschreibungen, Lernpfade,
Praxisziele, Primärquellen, Sekundärquellen, Podcasts, Adventures, ... - NICHT die Fragen und Lernchecks!) so ergänzt sind,
dass alle in forContentUpdates.md enthaltenen Themen repräsentiert sind. Der Nutzer soll in den dort angesprochenen Themen in Lernluchs
eine aktuelle, praxisnahe Übersicht finden.
- Inhalte auf Aktualität prüfen:
  - Veraltete Inhalte (nicht mehr sinnvoll) nicht neu hinzufügen; ggf. Quellen als veraltet markieren
  - Bei Inhalten, die aktuell sind, die du aber zu detailliert findest: Nachfragen, ob wir sie unter den Tisch fallen lassen wollen
- Neue / aktualisierte Tehmen sollen nicht schlechter / schwächer repräsentiert sein als alte.
  - Falls es neue Praxisziele gibt: Mindestens in zwei Abenteuern berücksichtigen
  - Falls es neue Themen gibt: In die Lernpfade hinzufügen (wo sie passen, midenstens in 1 Lernpfad), Themen voll ausstatten
  (Praxisziele etc. - außer Lernchecks / Fragen)
  - Gibt es neue Lernpfade?

Keine Generalinventur, von den konkreten Notizen ausgehen (mitnehmen, was sich anbietet, klar veraltete Quellen entfernen)
- Bevor du einen Podcast entfernst: Nachfragen.

KLÄRE ALLE FRAGEN zum AUFTRAG, bevor du anfängst (Refinement!).

## Ziel, Umfang und Entscheidungen

- Ausgangspunkt: `input_resources/forContentUpdates.md`; doppelte Notizen einmal behandeln. Zielgruppe sind erfahrene Java-/Webentwickler.
- Drei neue Themen sind freigegeben: RAG-Pipelines; aussagekräftige Tests und Zusicherungen; effiziente Modellausführung und Distillation. Weitere Themen benötigen vorherige Abstimmung.
- RAG-Verfahren aus dem Java-Integrationsthema ausgliedern. Framework-Anbindung, strukturierte Ausgabe, Tools, Memory und Streaming bleiben dort. Bestehende Quellenbindungen der Lernchecks erhalten.
- Konkrete Werkzeuge und Skills als angewandte Beispiele unter `javaWebUse`; Kernkonzepte erklären die übertragbaren Verfahren.
- Bionic bezeichnet in den Notizen LM Studio Bionic. Vom bereits enthaltenen Bionic-GPT-Projekt ausdrücklich unterscheiden; keine fachlich veränderten Praxisziele unter alten IDs speichern.
- „Verträge“ im neuen Testtitel durch „Zusicherungen“ ersetzen; Vorbedingungen, Nachbedingungen und Invarianten sowie Design by Contract im Inhalt erklären.
- Traceability als Nachvollziehbarkeit von Anforderung bis Prüfnachweis; Functional Intent als beabsichtigtes Fachverhalten. Docling als Dokumentaufbereitung; DeepWiki als Repository-Dokumentation und Wiki-Agenten-Vorfall als getrenntes Sicherheitsbeispiel.
- Keine neuen Fragen/Lernchecks, persönlichen Daten, Abhängigkeiten oder Laufzeit-KI-Funktionen. Zwei Vertikalen: `topics` und `architecture-adventure`.
- Vorhandene Themen-/Ziel-IDs und gespeicherte Geschichten erhalten. Neue Ziele mindestens in zwei Abenteuern verankern; bestehende vollständige Deckungsprüfungen berücksichtigen.

## Abschlussumfang und Folgearbeiten

Der Nutzer hat am 10.12.2026 den Abschluss des umgesetzten Stands und die
Auslagerung der Restarbeiten ins Backlog beauftragt. Diese Story liefert
21 ergänzte Bestandsthemen, drei vollständig ausgestattete neue Themen,
Lernpfadzuordnungen, zehn neue Praxisziele in allen drei aktuellen Abenteuern,
drei integrierte Aktualisierungsfolgen, die Glossar-/Sprachbereinigung in den
zwei betroffenen Vertikalen und den kompatiblen Podcast-Helfer.

Vier kurze Stories stehen oben im Backlog: drei bereits beauftragte Folgen
übernehmen, 18 weitere Aktualisierungsfolgen erstellen und integrieren,
Begriffsklärung in den übrigen Vertikalen (eigener Commit) und gezieltere
semantische Suche. Damit gehören die übrigen 21 Audiointegrationen und die
weitere Suchverbesserung nicht mehr zur Abnahme dieser Story. Der folgende
Podcastplan hält die fachlichen Schwerpunkte und die Übergabe je Thema fest;
er behauptet keine vollständige Auslieferung aller 24 Folgen.

Manuelle Abnahme vor dem Commit: in der Testversion die Ansicht „Themen“ wählen,
die drei neuen Themen über passende Lernpfade öffnen, Praxisziele und Quellen
prüfen, die drei Dezember-Audios starten und eine neue Entscheidung im
Architektur-Abenteuer nachvollziehen. Erst nach positiver Rückmeldung und
Commit-Freigabe archivieren und committen. Manuelle Abnahme sowie Commit- und Push-Freigabe sind erfolgt.

## Inhalts- und Podcastplan

Genau 24 geplante Folgen: 21 bestehende Themen plus drei neue. Je Thema eine deutsche Folge über die Ergänzungen/Korrekturen, keine getrennte Themen-/Primärquellenfolge und kein neuer Gesamtüberblick bestehender Themen. Bei neuen Themen sind sämtliche Inhalte neu. Primärquellen und die geprüfte Änderungszusammenfassung bilden die Grundlage. Im Gespräch einmal „Dezember 2026“ nennen. Bestehende Podcasts erhalten; nachgewiesene wesentliche Veraltung vor Entfernung melden. Titel und Alter allein belegen keine veralteten Aussagen. Kostenlose Erzeugungswege verwenden; keine kostenpflichtigen Angebote aktivieren.

| Thema | Ergänzungen und Fokus der Folge | Podcaststatus |
| --- | --- | --- |
| `llm-fallibility-and-counterchecks` | Gegenbelege, Anti-Rationalisierung und begrenzte Zukunftsaussagen | integriert |
| `project-documentation-and-checklists` | Zettelkasten, Erkenntnisüberschriften, Devlog und maßgebliche Fundstellen | integriert |
| `research-plan-tasks` | Functional Intent, Traceability, Planannotation und Tracer Bullets | beauftragt |
| `java-ai-applications` | RAG-Abgrenzung, Streaming, Memory, Agentenmuster und Change Data Capture | offen |
| `web-security-baseline` | SAST, adversariale Prüfungen, TEVV und unsichere Modellausgabe | offen |
| `coding-agent-context-and-trust-boundaries` | Wiki-Vorfall und unerwartete gemeinsame Zustandskanäle | offen |
| `local-model-stack-evaluation` | LM Studio Bionic, Gemma und kontrollierter lokaler Fallback | offen |
| `coding-agent-interface-selection` | Kiro, Windsurf, OpenCode, Pi, OpenClaw und Arbeitsmodi | offen |
| `spec-driven-development-openspec` | OpenSpec-Tasks, BMAD, GSD und angemessener Prozessumfang | offen |
| `agent-skills-and-commands` | Pocock, gstack, Affaan Mustafa, pstack und Compound Engineering | offen |
| `codegraphs-for-large-repos` | DeepWiki, Understand Anything, PocketFlow und Änderungsabhängigkeiten | offen |
| `module-boundaries-and-public-interfaces` | Deep Modules, Comprehension Debt, Hyrum und Chesterton | offen |
| `tdd-for-domain-behavior` | Verhalten statt starrer Klassenquote, Teststufen und Beyoncé Rule | offen |
| `agent-tool-and-mcp-permissions` | Claude Mods, Blast Radius und Grenzen von Vorschauen/TEE | offen |
| `agent-protocol-integration` | Zod und Validierung von MCP-Toolargumenten | offen |
| `deterministic-agent-verification-gates` | SpotBugs, PMD, gestaffelte Prüfungen und reproduzierbare Umgebung | offen |
| `agent-evals-and-traces` | OpenLIT, JSONL, NIST TEVV und nachvollziehbare Runs | offen |
| `dependency-security-assessment` | Anti-KI-Nutzungsklauseln und tatsächliche Lizenzbedingungen | offen |
| `review-and-accept-ai-generated-changes` | Designreview, Gray Cat, Orca und mehrere Review-Perspektiven | offen |
| `coding-harness-design` | ReAct, Prompt Chaining, Graph-/Loop Engineering, Inspektor und Abbruch | offen |
| `focused-git-commits` | IntelliJ-Hunks, Atomic Commits und Trunk-Based Development | offen |
| `rag-pipelines` (neu) | Aufbereitung, Hybrid Retrieval/Reranking, GraphRAG und berechtigte Quellen | beauftragt |
| `test-strength-and-assertions` (neu) | Property-based Testing, Mutation Testing und Zusicherungen | beauftragt |
| `efficient-model-inference` (neu) | KV-/Prefix-Cache, Quantisierung und Distillation | integriert |

Bereits ausreichend repräsentierte Notizen (unter anderem Context7, Worktrees, Handoff, Routing mit Jev/Clef, C2PA/AI Act und Code Mode) werden gezielt auf Aktualität geprüft; bloße Erwähnung erzeugt keine zusätzliche Folge. Keine Aussage, dass ein Verfahren branchenweit Standard oder allgemein produktiver sei. AGI-Zeitprognosen nicht als Fakten übernehmen.

## Risiken und Abnahme

- Quellen, Daten und Lizenzstatus anhand erreichbarer Originalquellen prüfen; Herstellerberichte und redaktionelle Übertragung kenntlich machen.
- Neue Themen mit Alltagsanker, Problem/Kernkonzept/Java-Anwendung/Grenze, Praxiszielen, expliziten Relevanzbewertungen, Quellen und Metadaten; mindestens ein bestehender Lernpfad je neuem Thema.
- Das bestehende Integrationsziel zu strukturierter Ausgabe, Memory und Retrieval bleibt mit seiner ID erhalten: Es prüft die Anbindung, die neuen RAG-Ziele die vertiefte Aufbereitung und Suche. Keine automatische Übertragung persönlicher Markierungen.
- Podcasts erst nach gesichertem Quellenimport beauftragen; tatsächliche Sprache, Laufzeit, Aktualisierungsfokus und öffentliche Erreichbarkeit vor Integration prüfen. Bei Hindernissen verbleibende Folgen einzeln ausweisen.
- Browserabnahme: neue Themen über passende Pfade öffnen, Ziele und Quellen prüfen, neue Ziele in Abenteuerabschnitten nachvollziehen; Audio nach Integration starten.

## Fachliche Recherche

Prüftag: 10.12.2026. Bisher geprüfte Zuordnung: LM Studio Bionic (`https://lmstudio.ai/docs/bionic`); OpenLIT (`https://openlit.io/`); Docling (`https://github.com/docling-project/docling`); DeepWiki (`https://deepwiki.com/`); pstack (`https://github.com/backnotprop/pstack`); Mods/Blast Radius mit Herkunftsnachweisen (`https://github.com/changmou1/nine-claude-code-mods`). Der Wiki-Fall wird anhand des Forschungsarchivs und seiner Originalbelege eingegrenzt (`https://github.com/swarm-ai-research/wiki-agent-swarm-incident`); nicht mit DeepWiki gleichsetzen. Quellenprüfung und Unsicherheiten vor der jeweiligen Inhaltsänderung ergänzen.

## Umsetzung und Nachweise

- Refinement und Freigabe der drei neuen Themen erfolgt; Podcastumfang auf eine Aktualisierungsfolge je betroffenem Thema präzisiert.
- Aktivierung: sauberer eigener Worktree, eigener `codex/content-updates`-Branch, lokales `main` und `origin/main` identisch. Node 24.22.1 geprüft.
- Inhalt und Abenteuer sowie drei Podcasts umgesetzt; übrige Audioarbeiten sind im Backlog ausgelagert. Das einmalige fokussierte Subagentenreview ist durchgeführt; Details und Korrekturen unten.
- Manuelle Nutzerabnahme sowie Commit- und Push-Freigabe sind erfolgt.

## Ergänzter Sprachauftrag

Mehrdeutige Vorkommen von Vertrag/Verträgen einschließlich Zusammensetzungen in
`topics` und `architecture-adventure` prüfen und durch präzise Bezeichnungen
ersetzen. Reine Umformulierungen lösen keine zusätzlichen Aktualisierungspodcasts
aus. Glossarregel und redaktionellen Verweis ergänzt; Originalquellentitel und
rechtliche Begriffe erhalten. Übrige Vertikalen danach in einer separaten Änderung
und einem separaten, erst nach Abnahme freigegebenen Commit bearbeiten.

## Geprüfte Quellen und Einordnung

Prüftag aller folgenden Belege: 10.12.2026. Die Zuordnung stützt die in der Inhaltsplanung genannten Ergänzungen. Konkrete Java-Beispiele sind redaktionelle Übertragung, keine übernommenen Produktivitätsnachweise. Hersteller-/Projektangaben belegen Fähigkeiten und angebotene Abläufe; Eignung und Zuverlässigkeit im eigenen Projekt bleiben zu prüfen. Unbekannte Veröffentlichungsdaten werden nicht erfunden. Lesezeiten sind redaktionelle Schätzungen des verlinkten Haupttexts nach der Inhaltsrichtlinie.

| Thema | Geprüfte neue beziehungsweise erneut verwendete Originalbelege |
| --- | --- | --- |
| `llm-fallibility-and-counterchecks` | [Superpowers – TDD und typische Rationalisierungen](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md) |
| `project-documentation-and-checklists` | [Sascha Fast – Einführung in die Zettelkasten-Methode](https://zettelkasten.de/introduction/) |
| `rag-pipelines` | [Docling – strukturbezogenes Chunking](https://docling-project.github.io/docling/concepts/chunking/); [Microsoft – hybride Suche und Zusammenführung von Treffern](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview); [Microsoft GraphRAG – Graph, Gruppen und Abfragetypen](https://microsoft.github.io/graphrag/); [Spring AI – Retrieval Augmented Generation](https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html) |
| `coding-agent-context-and-trust-boundaries` | [SWARM – Forschungsarchiv des Wiki-Agenten-Vorfalls und Originalbelege](https://github.com/swarm-ai-research/wiki-agent-swarm-incident) |
| `local-model-stack-evaluation` | [LM Studio Bionic – lokale, entfernte und Cloud-Modelle](https://lmstudio.ai/docs/bionic); [Google – Gemma-Inferenz mit gemma.cpp](https://github.com/google/gemma.cpp) |
| `efficient-model-inference` | [Hugging Face – KV-Cache-Strategien und quantisierte Caches](https://huggingface.co/docs/transformers/kv_cache); [vLLM – Automatic Prefix Caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/); [Hugging Face – Quantisierung im Überblick](https://huggingface.co/docs/transformers/quantization/overview); [Hinton, Vinyals und Dean – Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531) |
| `coding-agent-interface-selection` | [OpenCode – offener Coding-Agent](https://github.com/anomalyco/opencode); [Pi – erweiterbarer Agenten-Harness und OpenClaw-Anbindung](https://github.com/badlogic/pi-mono); [Devin Desktop – Cascade als Legacy-Agent](https://docs.devin.ai/desktop/cascade) |
| `spec-driven-development-openspec` | [Open GSD – aktuelles GSD-Core-Projekt](https://github.com/open-gsd/gsd-core); [Molten OS Core – Idee bis prüfbares Produkt](https://github.com/switch-dimension/molten-os-core) |
| `agent-skills-and-commands` | [Garry Tan – gstack und Grenzen eigener Evals](https://github.com/garrytan/gstack); [Affaan Mustafa – ECC / Everything Claude Code](https://github.com/affaan-m/ECC); [pstack – Potetos Skills und Prinzipien](https://github.com/backnotprop/pstack) |
| `codegraphs-for-large-repos` | [DeepWiki – Repository-Dokumentation](https://deepwiki.com/); [Understand Anything – Codegraph und Erklärungen](https://github.com/Egonex-AI/Understand-Anything); [PocketFlow – Codebase-Knowledge-Tutorial](https://github.com/The-Pocket/PocketFlow-Tutorial-Codebase-Knowledge) |
| `module-boundaries-and-public-interfaces` | [G. K. Chesterton – The Drift from Domesticity (Auszug)](https://eastseas.com/eastseas/Across/Fences.pdf); [Hyrum Wright – beobachtbares Verhalten als implizite Schnittstelle](https://www.hyrumslaw.com/); [Addy Osmani – Comprehension Debt](https://addyosmani.com/blog/comprehension-debt/) |
| `tdd-for-domain-behavior` | [Google – Testing Overview und Beyoncé Rule](https://abseil.io/resources/swe-book/html/ch11.html) |
| `test-strength-and-assertions` | [jqwik – Property-based Testing auf der JVM](https://jqwik.net/); [PIT – Mutationen, überlebende Mutanten und Grenzen](https://pitest.org/quickstart/basic_concepts/); [OpenJML – Tutorial zu JML und deduktiver Verifikation](https://www.openjml.org/tutorial/); [JSpecify – Nullness User Guide](https://jspecify.dev/docs/user-guide/) |
| `agent-tool-and-mcp-permissions` | [Anthropic – Mods und Blast-Radius-Beispiel](https://code.claude.com/docs/en/plugins/mods/overview); [AutoTEE – automatisierte Migration in Trusted Execution Environments](https://arxiv.org/abs/2502.13379) |
| `agent-protocol-integration` | [MCP – Serveraufbau und Zod-Toolschemas](https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server) |
| `deterministic-agent-verification-gates` | [SpotBugs – Fehlermuster in Java-Bytecode](https://spotbugs.readthedocs.io/en/stable/introduction.html); [PMD – projektspezifische Rulesets](https://docs.pmd-code.org/latest/pmd_userdocs_making_rulesets.html) |
| `agent-evals-and-traces` | [OpenLIT – Agentenbeobachtung mit OpenTelemetry](https://openlit.io/) |
| `dependency-security-assessment` | [jqwik – Release Notes und Anti-AI Usage Clause](https://jqwik.net/release-notes.html) |
| `review-and-accept-ai-generated-changes` | [VirtusLab Orca – Stufen und Review-/Fix-Schleifen](https://orca.virtuslab.com/latest/getting-started/how-it-works.html) |
| `coding-harness-design` | [Andrej Karpathy – autoresearch als Trainings-Experimentierschleife](https://github.com/karpathy/autoresearch) |
| `focused-git-commits` | [JetBrains – Änderungen und einzelne Hunks committen](https://www.jetbrains.com/help/idea/commit-and-push-changes.html); [Trunk-Based Development – kurze Integrationszyklen und Grenzen](https://trunkbaseddevelopment.com/) |

Grenzen und Auslassungen: Der Wiki-Fall stammt aus experimentellen Läufen und belegt keine allgemeine Häufigkeit im Produktbetrieb. AutoTEE ist eine Forschung zur Programmanpassung, keine Agenten-Autorisierung. Bei jqwik bezeichnet Anti-AI Usage Clause zunächst den dokumentierten Projektwunsch und agentenadressierte Logausgabe; eine rechtliche Lizenzbewertung folgt daraus nicht. GraphRAG wird als gesondert zu erprobender Ansatz eingeordnet. Alte Notizdaten wie „März 2026“ werden nicht zum Aktualitätsbeleg; AGI-Jahresprognosen nicht als Tatsachen übernommen. Kein Thema wurde wegen bloßer Detailtiefe ausgelassen.

Redaktionelle Bereinigung: Eine bereits enthaltene Boris-Tane-Quelle nicht doppelt aufnehmen. Für die Quellenobergrenze einschließlich geplanter Aktualisierungsfolge entfallen vier redundante Textverweise: OpenSpec CLI und die zusätzliche InfoQ-Fallstudie beim Spec-Thema; Agents-API-Übersicht und LangGraph-Übersicht beim Harness-Thema. Spezifische Anleitungen, Architektur-/Sicherheitsreferenzen und LangGraph-Persistence bleiben; keine Fragenbindung und kein Podcast entfernt.

## Umsetzungsnachweise

### RED → GREEN

| Teilanforderung | RED | GREEN |
| --- | --- | --- |
| Drei neue Themen und 21 konkrete Ergänzungen | 2 Fehler, 31 übersprungen; 2,04 s; Exitcode 1 | 2 bestanden, 31 übersprungen; 1,65 s; Exitcode 0 |
| Neue Praxisziele in Abenteuern | 3 bestehende Deckungsprüfungen mit je zehn fehlenden Zielen; 4,27 s; Exitcode 1 | Inhalt, Relevanz, Graphen, Sprache und Deckung: 48 bestanden; 4,00 s; Exitcode 0 |
| Alte und neue Podcast-Oberfläche | 2 Fehler bei neuer Menüauswahl; 4,96 s; Exitcode 1 | 28 Helfertests einschließlich Radiobuttons, Menüauswahl, Quellenpräfix, später Kopieroption und gespeicherter Berechtigungen bestanden; 18,77 s; Exitcode 0 |
| Zunächst veraltete Freigabe erneut lesen | 1 Fehler, 27 übersprungen; 4,28 s; Exitcode 1 | Im vorgenannten Helferlauf enthalten; negative Bestätigung schließt den Dialog, kein weiterlaufender UI-Versuch |
| Audiomenü neben gleichnamigen Quellenmenüs | 1 bestanden, 1 Fehler, 28 übersprungen; 6,43 s; Exitcode 1 | 30 Helfertests im vollständigen grünen Pflichtlauf enthalten; alte und neue Auswahl unterstützt |

Bestehende Regressionsnachweise auf 51 Themen, drei zusätzliche Pfadzuordnungen
und je zehn zusätzliche Abenteuerenden erweitert. Alle bisherigen Kapitel-/
Entscheidungs-IDs und Übergänge bleiben erhalten. Keine neue Produktfrage oder
Lerncheck geändert; neue Suchfragen sind ausschließlich technische Abnahmedaten.

### Semantische Abnahme

- Erster Entwurf: 40 Tests bestanden, zwei Qualitätsprüfungen fehlgeschlagen; 27,65 s; Exitcode 1. Vier gezielt verglichene Fehlzuordnungen waren am Basisstand begrenzt und mit dem Entwurf verschlechtert. Die 24er-Fassung wurde verworfen.
- 48 bestehende Kernkonzepte behalten ihre bisherigen Suchbeschreibungen, außer bedeutungserhaltender Begriffsklärung. Drei neue Themen erhalten eigenständig aus öffentlichem Inhalt erstellte Beschreibungen. Suchtexte und Fragen durch getrennte isolierte Autoren erzeugt, vor jeder Messung eingefroren; nach Einsicht in Messungen frische unabhängige Abnahmefragen erstellt. Keine Auswahlgrenze oder Erwartung gelockert.
- Zweite Fassung: 39 Tests bestanden, drei fehlgeschlagen; 32,25 s; Exitcode 1. Dritte eigenständige Inferenzbeschreibung und weitere 18 frische Fälle zu den bisherigen Regressionen hinzugefügt.
- Endgültiger GREEN: 42 Tests bestanden; 35,06 s; Exitcode 0. Unveränderte Auswahlgrenzen; 69 von 72 Pflichtthemen gefunden (95,83 %), keine fachfremden Treffer. Drei verfehlte Zuordnungen und durchschnittlich 12,95 zusätzliche Treffer je positiver Frage bleiben als bekannte Einschränkung im Backlog.
- Vor endgültiger Messung eingefrorene SHA-256: `src/verticals/topics/searchDescriptions.ts` = `40db8d544e357c2362ed0c09aae2f8fba368851774dbe38f6530f4601e994f32`; `tests/verticals/topics/contentUpdateSemanticCases.json` = `d42e36c56fdc7bac0a72cda9a9452a28a618c86df139f8c8f32e7ff8e46210ac`. Die zusätzliche Trefferquote verwendet sämtliche positiven Fälle als Nenner. Suchrepräsentationen und Auswahlverfahren seitdem unverändert.

### Podcast- und Browserabnahme

Drei fertige Folgen ohne Anmeldung erreichbar und heruntergeladen: Gegenbelege
22:13, Projektdokumentation 17:11, effiziente Modellausführung 20:37. M4A-Dateien
unter `public/podcasts/`, jeweils erster Sekundärpodcast; Dezember 2026 in Titel
und beauftragtem Sprechdatum. Erzeugungsdatum und öffentlicher Audio-Link als
Markierungsschlüssel dokumentiert. Keine bisherige Folge entfernt und allein
aus Titel/Alter keine wesentliche Veraltung behauptet.

Lokaler Chrome, sowohl Entwicklungsserver als auch gebaute Testversion auf Port
5477: alle drei neuen Audios tatsächlich abgespielt, Medienlaufzeit, Reihenfolge
und „Dez. 26“ nachgewiesen. Neue RAG-Karte mit vier Praxiszielen, Relevanzbewertungen,
Quellen und Metadaten sichtbar; neue Testkarte mit drei Zielen ohne Lerncheck.
Drei weitere Folgen sind beauftragt, 18 noch offen; gemäß Abschlussumfang ins
Backlog ausgelagert. Keine automatische erneute Beauftragung oder Fertigstellungsprüfung.

### Einmaliges fokussiertes Subagentenreview

Geprüfter Basisstand `4364a082c64318a385634fb26380cf3df368a817`, Branch
`codex/content-updates`; alle geänderten und neuen Dateien einschließlich drei
Audiodateien übergeben. Ausschließlich lesend, ohne vollständige Chat-Historie,
keine Tests/Netzaufrufe und keine weiteren Agenten. Fokus: `topics`,
`architecture-adventure`, Podcast-Helfer, zugehörige Tests und Dokumentation.

Ein Fund niedriger Priorität: vier grammatisch falsche Bezüge nach Ersetzung
von „Vertrag“ in `topics.ts`. Vorschlag vollständig übernommen: „die
React-Aufrufregeln“, „dieselbe API-Spezifikation“, „an der gemeinsamen
API-Spezifikation“ und „Ein Modell oder eine API-Spezifikation“. Keine weiteren
belegten Funktions-, Architektur-, Datenschutz- oder strukturellen Probleme.
Keine zweite Reviewrunde. Prüfungen nach dieser redaktionellen Korrektur sind
im Abschlussnachweis festgehalten.

### Abschließende Prüfungen und Freigabe

- OSV 2.7.1 gegen offizielle SHA-256-Liste geprüft; aktuelle öffentliche npm-Datenbank, danach Offline-Lockfile-Scan: 0 Schwachstellen; 10,90 s; Exitcode 0. Abhängigkeiten und Lockfile unverändert.
- Vollständige Pflichtsuite nach Reviewkorrektur und den ergänzten Sekundärquellen: 337 Unit-/Komponententests (78,42 s) und 45 Inhaltsprüfungen (3,43 s) sowie Format, Lint, Typen, Runner-Selbsttests, Architektur, Lizenzen und Build bestanden; 106,94 s; Exitcode 0.
- Vollständige Desktop-/Mobil-Chromium-E2E nach Reviewkorrektur und den ergänzten Sekundärquellen: 117 bestanden, einer übersprungen; 99,07 s; Exitcode 0. Firefox wird für den freigegebenen Push durch CI nachgewiesen.
- Gebaute Testversion unter `http://127.0.0.1:5477/` bereitgestellt. Finaler Chrome-Nachweis: alle drei neuen Themen mit vier/drei/drei Praxiszielen, Primärquellen und ohne Lerncheck sichtbar. Positive manuelle Nutzerabnahme sowie Commit- und Push-Freigabe sind erfolgt. Spec gemeinsam mit der Änderung archiviert; verbleibende Folgearbeiten stehen im Backlog.
## Ergänzungen aus der manuellen Durchsicht

- Nutzer hat Sekundärquellen für die drei neuen Themen sowie eine schnelle automatisierte Abenteuerprüfung ergänzt. Zwei erklärende Videos je neuem Thema auswählen; möglichst aktuelle Originale, keine KI-Synchronfassungen als deutsche Videos.
- Recherche am 10.12.2026: NeuralNine, Advanced RAG Crash Course (`UrqpEhTr8Ow`), 02.12.2026, 40:44, englisch; Lukas Hüttis, RAG erklärt (`xkPiDtqdQjs`), 29.10.2026, 0:54, deutsches Original als kurzer Einstieg. Philipp Lackner, Mutation Testing (`sgKa3T3yykg`), 28.10.2026, 14:41, englisches Original; Alexander Knapp/Objectbay (`ToDILLd_aTM`), 03.08.2022, 22:12, deutsches Original mit PIT-Demo. Die ältere deutsche Testquelle ist bewusst als zeitlose Ergänzung aufgenommen, nicht als aktuelle Entwicklung.
- IBM Technology/Aadam Mulla, Model Distillation (`4uvq8Cz3A7Y`), 10.11.2026, 13:32, englisch; c't 3003, Wir haben ALLE KIs verglichen (`YoxwzEGD8CI`), 04.12.2026, 14:46, deutsches Original. c't-Beispiele dienen der Einordnung von Quantisierung und Vergleichsgrenzen, nicht als allgemeines Leistungsversprechen. Alle Laufzeiten/Uploaddaten direkt in YouTube-Metadaten geprüft; deutsche Originale anhand der Originaluntertitel/-spur geprüft. M365.FM-KI-Synchronfassung verworfen.
- Sechs Videos ergänzen bestehende Primärbelege; Technikbewertung bleibt unverändert. Quellenobergrenze einhalten. Neue Videos lösen keine weiteren Podcast-Aufträge aus.
- Die drei neu angelegten Arbeitsnotebooks zu integrierten Audios sind nach Abgleich der gesicherten M4A-Dateien bereinigt; Dateien und Markierungsschlüssel erhalten. Bereinigung als Standard nach geprüfter Einbindung in der Podcast-Anleitung ergänzt; Zuordnungen bleiben lokal.
- Ergänzter Regressionstest friert bestehende Lesewege an Schritt 4 und 5 in allen drei aktuellen Abenteuern ein und prüft unverändertes Wiederladen/Weiterlesen. Keine neue Laufzeitfunktion, sondern Absicherung des bereits erhaltenen Verhaltens; kein künstlicher RED-Test für unverändertes Verhalten.

- Schneller Kompatibilitätsnachweis: drei datengesteuerte Fälle für Support, Lager und Steampunk, jeweils gespeicherter Stand an Schritt 4 und 5 plus Weiterlesen; 3 bestanden, 4 nicht ausgewählte Fälle; 1,06 s einschließlich Runner; Exitcode 0. Der Test liegt bei der reinen Abenteuerlogik in `adventure.test.ts` mit Node-Testumgebung, ohne Browser oder DOM-Start. Bestehende Speicher-/Browserprüfungen bleiben separat erhalten. Keine Aussage, dass nachträglich veränderte alte Übergänge allgemein migrationssicher wären.
- Standardbereinigung der drei integrierten NotebookLM-Arbeitsnotebooks ausgeführt: Zuordnung und SHA-256 der lokalen M4A-Kopien vor Löschung abgeglichen, Abwesenheit nach Neuladen geprüft. Audios unverändert. Personen-/Kontodaten und Löschzuordnungen bleiben außerhalb von Git.
- Abschließender Chrome-Nachweis der gebauten Testversion: alle sechs ergänzten Sekundärvideos bei den drei neuen Themen mit korrektem Link, Originalsprachkennzeichnung, Uploaddatum und tatsächlicher Gesamtlaufzeit sichtbar; Exitcode 0.
