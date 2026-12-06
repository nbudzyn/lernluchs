# Relevanz einer Technik

## Relevanz einer Technik durch ein Symbol darstellen

Vor jeder Primär- und Sekundärquelle erscheint in der späteren Umsetzung
ein Relevanzsymbol, gegebenenfalls hinter dem Mediensymbol. Es zeigt, wie die
beschriebene Technik, Technologie oder das Werkzeug aktuell für die
KI-unterstützte Java- oder Webentwicklung einzuordnen ist. Die Bewertung gilt
zentral pro Technik und Einsatzkontext für alle Lernenden. Quellen zur selben
Technik im selben Einsatzkontext zeigen das gleiche Symbol. Das Alter und der
Primär-/Sekundärstatus einer Quelle verändern die Anzeige nicht.

| Kategorie | Wann sie gilt | Symbolentwurf |
| --- | --- | --- |
| Grundlagenwissen | Die Methode bleibt über Werkzeuge und Modellgenerationen hinweg nützlich. | Offenes Buch |
| Bewährt | Mehrere unabhängige Praxiseinsätze belegen den Nutzen für die konkrete Aufgabe. „De-facto-Branchenstandard“ erfordert zusätzlich belegte breite Nutzung im betreffenden Ökosystem. | Schild mit Haken |
| Im Aufwind | Praxiseinsatz und Verbreitung nehmen erkennbar zu. Erste belastbare Belege zeigen Nutzen. | Steigender Trendpfeil mit Knick |
| Experimentell | Prototypen oder Pilotversuche zeigen Potenzial. Für den verlässlichen Alltagseinsatz fehlt noch Erfahrung. | Laborkolben |
| Verliert an Bedeutung | Eine Ablösung, Abkündigung oder anhaltend rückläufige Nutzung ist belegt. | Drei absteigende Balken auf einer Grundlinie |
| Noch offen | Die Belege fehlen, widersprechen sich oder betreffen eine andere Version oder Aufgabe. | Fragezeichen im Kreis |

### Bewertungsregel

1. Technik und Einsatzkontext benennen, einschließlich Aufgabe und
   relevanter Umgebung. Eine Version gesondert bewerten, wenn sich ihre
   Einsatzmöglichkeiten wesentlich unterscheiden.
2. Belege passend zur Aussage auswählen. Vergleichsversuche und unabhängige
   Praxisberichte stützen den Nutzen. Reale Integrationen und ihre Entwicklung
   stützen Verbreitung und Trend. Release Notes und Wartungszusagen stützen
   Reife und Support. Suchinteresse allein reicht für „Im Aufwind“ nicht aus.
   [Zehn Ermittlungswege nach Aussagekraft](../../product/ai-technology-relevance.md)
3. Redaktionell eine Kategorie auswählen und zentral mit Kurzbegründung,
   Belegen und Prüftag festhalten. Treffen mehrere Kategorien zu, entscheidet
   die für die Lernpriorisierung wichtigste Information. Eine Abkündigung kann
   beispielsweise trotz breiter Nutzung für „Verliert an Bedeutung“ sprechen.
   Bei deutlich widersprüchlichen Befunden den Entwickler informieren und
   „Noch offen“ wählen, solange der Widerspruch ungeklärt bleibt. Neue
   belastbare Befunde lösen eine erneute Prüfung aus.

### Anforderungen an die spätere Anzeige

Die [abgenommenen Symbolentwürfe](../../product/assets/relevance-symbols.svg) liegen als
SVG-Vorlage mit Ansichten in 48 und 16 Pixeln vor. Die Anzeige wird in einer
separaten Sitzung umgesetzt.

Die Symbole verwenden eine einheitliche Strichstärke und unterscheiden sich
in ihrer Form auch bei kleiner Darstellung und ohne Farbe. Die Kategorie ist
als zugänglicher Text verfügbar, auch für Tastatur- und Touch-Nutzung.

Notiere an zentraler Stelle, dass alle Vertikalen deep modules sein sollen - passe ggf. dazu Code an oder lege wenige Stories dazu an.

## Aktivierung und Entscheidungen

Der Umsetzungsauftrag vom 06.12.2026 aktiviert ausdrücklich auch die oben noch
als spätere Sitzung bezeichnete Anzeige. Arbeitsort: temporärer Codex-Worktree
`7921/lernluchs`, Branch `codex/technique-relevance`, Basis `95538b0`.
Remote und lokales main stimmen beim Start überein; sauberer Arbeitsbaum,
keine vorherige aktive Spec oder fremde Schreibsperre.

Betroffene Vertikale: Themen. Keine neue Abhängigkeit und keine Änderung
persönlicher Daten. Quellen erhalten eine explizite Referenz auf eine zentrale
Bewertung für Technik und Aufgabe. Alter, Medium und Herkunft sind keine
Bewertungsfaktoren. Bei fehlender belastbarer Evidenz bleibt die Bewertung
„Noch offen“; dies behauptet weder mangelnde Qualität noch geringe Relevanz.
Quellen, die konkrete Werkzeuge statt der übergeordneten Methode beschreiben,
bekommen eigene Bewertungen. Zusammenfassungen mehrerer Werkzeuge bleiben
als solche erkennbar. Keine automatische Trendermittlung.

Die sechs abgenommenen SVG-Geometrien werden direkt als lokale React-SVGs
übernommen. Native aufklappbare Details liefern Kategorie, Technik, Kontext,
Kurzbegründung, Prüftag und Belege ohne Hover-Abhängigkeit. Eine Legende
erklärt die sechs Kategorien bei den Quellen.

Ziel: jede Quelle zeigt eine redaktionelle Einordnung, dieselbe Referenz
liefert überall dieselbe Bewertung. Nicht-Ziele: neue Lerninhalte, neue
Fragenpools, persönliche Bewertungen oder umfassender Architekturumbau.
Die Deep-Module-Regel wird zentral präzisiert; die neue Anzeige kapselt ihre
Darstellung intern hinter einer kleinen Schnittstelle.

## Abnahme und Nachweise

Automatisch: vollständige Quellenzuordnung und Bewertungsmetadaten,
gleiche Bewertung unabhängig von Medium/Herkunft/Alter, sechs zugängliche
Symbole, Integration in die Quellenliste, bestehende Pflichtsuite.
Manuell: Desktop und Mobil ein Thema öffnen, Symbol per Tastatur bzw.
Touch öffnen, Begründung und Legende lesen, Quellenlink und Podcast prüfen.
Nutzerabnahme und Commit-/Pushfreigabe sind beim Abschluss erfolgt.

Fachliche Prüfung am 06.12.2026: Fowlers TDD- und Bounded-Context-Erklärungen
stützen die werkzeugunabhängigen Grundlagen; Ousterhouts Buchseite stützt
Deep Modules als Prinzip zur Kapselung von Komplexität. Keine dieser Quellen
belegt eine pauschale Produktivitätssteigerung durch KI. Konkrete
Werkzeugverbreitung wird daraus nicht abgeleitet.

| Schritt | Ergebnis |
| --- | --- |
| RED: zentrale Bewertung und Symbol | Drei Tests schlagen bei leerem Register und fehlender Anzeige fehl (Exitcode 1). |
| GREEN: zentrale Bewertung und Symbol | Drei Tests bestanden, Exitcode 0. Explizite Referenzen für alle 463 Quellen. |
| RED: Quellenintegration | Fehlende Relevanzanzeige für Text/Audio/Video beider Herkunftsgruppen mit unterschiedlichen Prüftagen nachgewiesen (Exitcode 1). |
| GREEN: Quellenintegration | 47 betroffene Tests bestanden, Exitcode 0; Typprüfung erfolgreich. |
| RED: ungültige Zuordnungen | Fehlende, leere und unbekannte Bewertungsreferenzen wurden fälschlich akzeptiert (Exitcode 1). |
| GREEN: Validierung und gezielte Suite | 59 Tests bestanden, 10,77 s, Exitcode 0. |
| Browser-E2E | Tastatur am Desktop und Touch am Smartphone: 2 bestanden, 3,42 s, Exitcode 0. Eine falsche Quellenanzahl im neuen Test wurde zuvor auf die vorhandenen sieben TDD-Quellen korrigiert. |

Vor der anschließenden Erhebung gab es 66 zentrale Technik-/Kontextbewertungen:
drei Grundlagenbewertungen und 63 noch nicht untersuchte offene Bewertungen
ohne behaupteten Praxis- oder Trendnachweis.
Das ist eine sichtbare redaktionelle Unsicherheit, keine abgeleitete
Abwertung. Werkzeugbezogene Quellen etwa zu Spec Kit, Kiro oder Spring AI
sind getrennt vom allgemeinen Thema zugeordnet. Gleichartige Einträge im
gleichen Kontext wurden zusammengeführt. Keine Bestandsrefactorings anderer
Vertikalen sind für diese Story erforderlich; die öffentlichen bestehenden
Verträge bleiben klein.

## Einmaliges Subagentenreview

Review gegen Basis `95538b0`, einschließlich aller unversionierten neuen
Quelldateien, Tests, CSS und Spec, gemäß Reviewvertrag nach dem gezielten GREEN.
Zwei belegte Befunde vollständig übernommen: falsche Zuordnungen von Ponytail
und dem Spring-AI-/LangChain4j-Podcast korrigiert; zwei relative Spec-Links
berichtigt. Zusätzlich den konkreten Prüfkandidaten Modulsysteme aufgegriffen:
Java-, TypeScript- und vergleichende Modulsystemquellen erhalten eigene
offene Bewertungen statt einer ungeprüften Übertragung des Deep-Module-Prinzips.
Die Quelle zum Information Hiding behält die Grundlagenbewertung.
Eine Datenregression zeigte vor Korrektur die fünf betroffenen Fehlzuordnungen
(Exitcode 1); GREEN durch die abschließende Suite nachgewiesen.
Keine weiteren belegten strukturellen Refactorings vorgeschlagen.

## Prüfung der ursprünglichen Umsetzung vor der Erhebung

Diese Nachweise gelten für den damaligen Produkt- und Teststand nach den
Reviewkorrekturen, vor Legendenkorrektur und Erhebung. Ausführung mit der vorhandenen Node-24-Laufzeit und
prozessbezogenem SWC-Cache, ohne globale Laufzeitänderung. Keine neue Abhängigkeit.

| Prüfung | Ergebnis |
| --- | --- |
| Vollständiges `check` | Grün, Exitcode 0, 88,85 s: Formatierung, Lint, Typen, Runner-Selbsttests, 262 Unit-/Komponententests (64,93 s), Inhaltsvalidierung mit 39 Tests (2,27 s), Importgrenzen/statische Modulverbindungen, Lizenzprüfung und Produktionsbuild. Enthält die neue Zuordnungsregression und Dokumentationstests. |
| Lokale Browserpflichtsuite | Alle 96 Desktop-/Mobil-Chromium-Fälle bestanden, Exitcode 0, 80,03 s. Einschließlich Quellen, Podcast, Markierungen, Tastatur/Touch und lokaler KI-Suche. Firefox bleibt dem CI-Lauf des späteren Commits vorbehalten. |
| Echte Modellprüfungen | `semanticModel.ai.test.ts` und `independentSemanticQuality.ai.test.ts`: 42 bestanden, Exitcode 0, 17,36 s. |
| npm-Lockfile-Sicherheitsprüfung | OSV-Scanner 2.7.1 mit lokaler npm-Datenbank vom Prüftag 06.12.2026 und `--offline`: bestanden, Exitcode 0. |
| Whitespace und Umfang | `git diff --check` grün; eine fachliche Vertikale (`topics`), App-E2E prüfen die bestehende Komposition. |
| Sichtprüfung | Im Browser erzeugte Desktop-/Mobilbilder der aufgeklappten TDD-Relevanzerklärung geprüft: Symbol, Kategorie, Technik, Kontext, Kurzbegründung, Datum und Beleg sind lesbar; die mobilen Browserprüfungen bestätigen auch fehlenden horizontalen Überlauf. |

Der erste vollständige Browserlauf deckte zu breite Datumsselektoren und einen
mobilen Zeilenumbruch der Podcastaktion auf. Datumsprüfungen grenzen jetzt das
Quellenveröffentlichungsdatum vom Bewertungsdatum ab; die Podcastaktion reserviert
Platz für das zusätzliche Symbol. Acht betroffene Browserfälle wurden gezielt
grün geprüft; danach die vollständige Pflichtsuite für den finalen Stand wie oben.

Zur manuellen Nutzerabnahme läuft die App unter `http://127.0.0.1:57921/`.
Beispiel: „Fachverhalten mit TDD absichern“ öffnen, das Buchsymbol per Tastatur
oder Touch auf-/zuklappen, Begründung und Legende lesen und eine Quelle bzw.
den Podcast verwenden. Danach ein Werkzeugthema mit „Noch offen“ vergleichen.
Zu diesem damaligen Prüfstand standen Nutzerabnahme und Commit-Freigabe noch aus.
Die anschließenden Korrekturen und der Abschluss sind unten dokumentiert.

## Abnahmekorrektur: Legendentext

Auf Nutzerwunsch gekürzt zu: „Die Einordnung gilt für die Technologie, nicht
für die Quelle. Öffne ein Symbol für die Begründung.“ Bewertungsregeln bleiben
unverändert. Für diese Textkorrektur werden die betroffenen Komponenten und
Desktop-/Mobil-Browserfälle gezielt geprüft: vier Unit-/Komponententests grün
(1,80 s), zwei Browserfälle grün (3,21 s), jeweils Exitcode 0; Formatprüfung grün.
Die vollständige Pflichtsuite oben
bezieht sich auf den Stand vor dieser Laufzeittextänderung und ist vor einem
Commit entsprechend den Projektregeln erneut auszuführen.

## Erhebung der 63 offenen Bewertungen

Auftrag: Für die KI-gestützte Java-/Webentwicklung ermitteln, welche Techniken
und damit welche zugeordneten Lernquellen aktuell das Studium lohnen.
Stichtag der Prüfung: 06.12.2026. Kategorie und Kurzbegründung nennen den
konkreten Lernnutzen und die Einsatzgrenze. Grundlagen benötigen keinen
Verbreitungstrend; bei Werkzeugen werden Reife, unabhängige Praxis und reale
Integrationen getrennt betrachtet. Herstellerwerbung und Aufmerksamkeit
ersetzen keine Nutzenbelege. Keine Rangfolge allein nach Neuheit.

Abbruchregel des Nutzers: Sobald 15 tatsächlich untersuchte Bewertungen
ohne belastbare Einordnung bleiben, Erhebung stoppen und weitere
Ermittlungswege oder alternative Ansätze vorschlagen. Noch nicht untersuchte
Fälle zählen nicht als erfolglose Ermittlung. Bereits belegte Ergebnisse
bleiben erhalten; keine unbegründete Kategorie zum Umgehen der Abbruchregel.
Die Untersuchung wird je zentraler Technik-/Kontext-ID nachgewiesen;
mehrere Kontexte desselben Werkzeugs zählen getrennt.

### Ergebnisse und Quellenprüfung

Alle 63 ursprünglich offenen IDs wurden geprüft. Ergebnis der Erhebung:
24 Grundlagenwissen, 15 Bewährt, 7 Im Aufwind, 10 Experimentell,
7 ohne belastbare abschließende Einordnung. Die nutzerseitige Stoppschwelle
von 15 wurde zu keinem Zeitpunkt erreicht. Die drei vorher belegten
Grundlagenbewertungen bleiben unverändert; insgesamt sind es 66 Bewertungen.

Die Kategorien sind redaktionelle Lernorientierung, keine aus einem einzelnen
Radar-Ring abgeleiteten Produktfreigaben. Grundlagen sind nicht an einen
Verbreitungsanstieg gebunden. Bewährt verlangt konkrete unabhängige Praxis;
Im Aufwind nennt eine nachvollziehbare Entwicklung. Experimentell benennt
belegte Versuche und deren Grenzen. Fehlende Evidenz allein rechtfertigt
keine Einstufung als experimentell oder abnehmend. Die sieben offenen Fälle
sind jetzt recherchiert; ihr konkretes Erkenntnisdefizit ersetzt den alten
Platzhalter. Nutzenaussagen betreffen den angegebenen Einsatz, keine allgemeine
Produktivitätsquote. Suchtreffer zu BeeAI Agent Communication Protocol wurden
für das hier gemeinte Agent Client Protocol ausdrücklich verworfen.

Prüftag für alle folgenden Zeilen: 06.12.2026. Zeitraum/Version und Grenze
stehen je ID dabei. Belege wurden auf Originalseiten oder deren indexierten
Primärtexten geprüft. Einzelne PDFs (IET/BBC, EBU) waren im direkten Webabruf
nicht auslesbar; beim Herkunftsnachweis stützt sich der BBC-Befund auf den
indexierten IET-Originaltext, die aktuelle Produkteinführung auf Sony selbst.
Die EBU-Datei wurde nicht als zusätzlicher unabhängiger Nachweis gezählt.
Beim JavaOne-Vortrag ist die Originalbeschreibung verfügbar, keine hier
verifizierte vollständige Vortragsaufzeichnung; Leistungszahlen wurden verworfen.

| Nr. | Zentrale ID | Einordnung | Geprüfter Befund und verbleibende Grenze | Zeitraum / Version | Belege |
| ---: | --- | --- | --- | --- | --- |
| 1 | `human-ai-responsibility` | Grundlagenwissen | NIST AI RMF, Govern 3.2 und 4: menschliche Zuständigkeiten und fortlaufende Kontrolle; werkzeugunabhängige Grundlage. | AI RMF 1.0; am Stichtag abrufbar | [1](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) |
| 2 | `problem-understanding-and-change-boundaries` | Grundlagenwissen | Discovery-Leitfaden fordert Problemklärung, Grenzen und Ziel vor Umsetzung; keine Übertragung seiner typischen Projektdauer auf kleine Fixes. | laufender GOV.UK Service Manual | [1](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) |
| 3 | `design-and-legacy-specification` | Grundlagenwissen | Feathers erklärt Charakterisierungstests als Verständnis und Absicherung tatsächlichen Verhaltens, nicht als Richtigkeitsbeweis. | Interview 2021; werkzeugunabhängiges Verfahren | [1](https://www.infoq.com/podcasts/working-effectively-legacy-code/) |
| 4 | `standards-and-constraint-rationale` | Grundlagenwissen | ADRs erfassen bedeutsame Struktur-, Qualitäts-, Abhängigkeits- und Schnittstellenentscheidungen; kein Verbreitungsclaim. | aktueller AWS-Leitfaden | [1](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html) |
| 5 | `llm-fallibility-and-counterchecks` | Grundlagenwissen | GAI Profile: confabulation und Human-AI Configuration; Grundlagenentscheidung ohne versionsübergreifende Fehlerraten zu behaupten. | NIST AI 600-1, 2024 | [1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) |
| 6 | `project-documentation-and-checklists` | Grundlagenwissen | Scrum Guide 2020 definiert DoD als geteilte Qualitätsbeschreibung. Redaktionelle Übertragung: knappe prüfbare Kriterien im Java/Web-Projekt; kein Nachweis für mehr Dokumentmenge. | Scrum Guide November 2020 | [1](https://scrumguides.org/scrum-guide.html) |
| 7 | `ears-requirements` | Grundlagenwissen | Urheber erläutert feste Klauselreihenfolge und Ursprung in der Anforderungsanalyse. Kein pauschaler KI-Produktivitätsclaim. | 2009 bis heute; Methode, keine Toolversion | [1](https://alistairmavin.com/ears/) |
| 8 | `research-plan-tasks` | Grundlagenwissen | Werkzeugunabhängige Übertragung von Problemklärung und kleinteiliger Qualitätsplanung; kein Nachweis für starre Agentenphasen als universelles Optimum. | laufende Leitfäden; Scrum Guide 2020 | [1](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works), [2](https://scrumguides.org/scrum-guide.html) |
| 9 | `agents-md` | Im Aufwind | Formatseite zeigt mehrere unterstützende Agenten; unabhängige Radar-Praxis für kuratierte Regeln, Gegenbefund Instruction Bloat. Trend qualitativ, keine Nutzerzählung aus Repositoryzahlen. | Radar November 2025/April und November 2026 | [1](https://agents.md/), [2](https://www.thoughtworks.com/radar/techniques/curated-shared-instructions-for-software-teams), [3](https://www.thoughtworks.com/radar/techniques/agent-instruction-bloat) |
| 10 | `context-selection-and-reset` | Bewährt | Unabhängige Praxis bei Agentenhersteller und Beratungsprojekten. Compaction/Notizen konkret implementiert; kein Beleg für identische Schwellen bei allen Modellen. | Anthropic September 2025; Radar April 2026 | [1](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), [2](https://www.thoughtworks.com/radar/techniques/context-engineering) |
| 11 | `agent-skills-and-commands` | Im Aufwind | Standard und reale plattformübergreifende Unterstützung; Radar berichtet schnelles Aufgreifen und neue Evaluationen. Kein Qualitätsurteil für einzelne Skillbibliotheken. | Radar April 2026, Gegenprüfung November 2026 | [1](https://agentskills.io/home), [2](https://www.thoughtworks.com/radar/techniques/agent-skills), [3](https://www.thoughtworks.com/radar/techniques/agent-instruction-bloat) |
| 12 | `open-knowledge-format` | Experimentell | Version 0.3 und implementierter Compiler, beide Google-nah, daher keine zwei unabhängigen Praxisbelege. Als junger konkreter Ansatz experimentell. | v0.3 veröffentlicht 18.11.2026 | [1](https://cloud.google.com/blog/products/data-analytics/introducing-okf-v0-3), [2](https://github.com/GoogleCloudPlatform/knowledge-compiler) |
| 13 | `spec-driven-development-openspec` | Experimentell | Gemischtes Werkzeugthema erhält keine pauschale Reifebewertung des stärksten Produkts. Konkrete Erprobung belegt; Unterschied OpenSpec/SpecKit ausdrücklich erhalten. | April bis November 2026 | [1](https://www.thoughtworks.com/radar/tools/openspec), [2](https://www.thoughtworks.com/radar/languages-and-frameworks/github-spec-kit) |
| 14 | `openspec:spec-driven-development-openspec` | Im Aufwind | Nachvollziehbarer Vorher/Nachher-Befund April Assess→November Trial, mehrere Teams und zusätzlicher unabhängiger Erfahrungsbericht. Keine quantifizierte breite Marktnutzung behauptet. | April–November 2026 | [1](https://www.thoughtworks.com/radar/tools/openspec), [2](https://www.qualitylogic.com/knowledge-center/opengsd-openspec-workflow/) |
| 15 | `spec-kit:spec-driven-development-openspec` | Experimentell | Radar dokumentiert reale Experimente, keine belastbare Alltagsempfehlung. Experimentell trotz Aufmerksamkeit und Stars; keine Rückgangsbehauptung aus Radar-Auslassung. | Radar April 2026; Prüfung Dezember 2026 | [1](https://www.thoughtworks.com/radar/languages-and-frameworks/github-spec-kit) |
| 16 | `archunit:standards-and-constraint-rationale` | Bewährt | Langjährige praktische Integration, Modulith 2.2/jMolecules und Radar-Trial 2018, laufende ArchUnit 1.5.0, Pflege 2026; kein Branchenstandard behauptet. Zwei unabhängige Projektkreise, keine repräsentative Marktstatistik. | Radar 2018, Integration/Pflege 2026 | [1](https://docs.spring.io/spring-modulith/reference/verification.html), [2](https://www.thoughtworks.com/radar/tools/archunit), [3](https://www.archunit.org/news) |
| 17 | `archunit-for-java-architecture` | Bewährt | Langjährige praktische Integration, Modulith 2.2/jMolecules und Radar-Trial 2018, laufende ArchUnit 1.5.0, Pflege 2026; kein Branchenstandard behauptet. Zwei unabhängige Projektkreise, keine repräsentative Marktstatistik. | Radar 2018, Integration/Pflege 2026 | [1](https://docs.spring.io/spring-modulith/reference/verification.html), [2](https://www.thoughtworks.com/radar/tools/archunit), [3](https://www.archunit.org/news) |
| 18 | `playwright-for-web-flows` | Bewährt | Zwei unabhängige Beratungsradare mit konkreten Browser-Praxiserfahrungen; aktuelle Dokumentation beschreibt Screenshotgrenzen. Keine Ableitung, dass experimentelle Komponententest-APIs genauso reif sind. | Radar 2023/AOE 2025; aktuelle API-Prüfung 2026 | [1](https://www.thoughtworks.com/radar/languages-and-frameworks/playwright), [2](https://techradar.aoe.com/tools/playwright/), [3](https://playwright.dev/docs/test-snapshots) |
| 19 | `playwright:ui-design-system-workflow` | Bewährt | Zwei unabhängige Beratungsradare mit konkreten Browser-Praxiserfahrungen; aktuelle Dokumentation beschreibt Screenshotgrenzen. Keine Ableitung, dass experimentelle Komponententest-APIs genauso reif sind. | Radar 2023/AOE 2025; aktuelle API-Prüfung 2026 | [1](https://www.thoughtworks.com/radar/languages-and-frameworks/playwright), [2](https://techradar.aoe.com/tools/playwright/), [3](https://playwright.dev/docs/test-snapshots) |
| 20 | `refactorings-and-migrations-with-openrewrite` | Bewährt | Nachvollziehbare Picnic/Moderne-Zusammenarbeit samt angewandten Änderungen und eigenständig gepflegte Apache-Camel-Migrationsrezepte. Kein Versprechen vollständiger Migration oder unveränderter Lizenz für alle Rezepte. | Picnic vom 20.03.2025; gepflegte Rezepte am Stichtag | [1](https://jobs.picnic.app/en/blogs/refaster-openrewrite-better-together), [2](https://github.com/apache/camel-upgrade-recipes), [3](https://docs.openrewrite.org/reference/community-recipes) |
| 21 | `web-security-baseline` | Grundlagenwissen | ASVS 5.0.0 als Kontrollkatalog und LLM01:2025 als Ergänzung; dauerhafte Risikoprüfung statt Popularitätswertung. | ASVS 5.0.0; OWASP LLM 2025 | [1](https://asvs.owasp.org/), [2](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) |
| 22 | `coding-agent-context-and-trust-boundaries` | Grundlagenwissen | OWASP indirekte Prompt-Injection und Grenzen von RAG/Fine-Tuning; keine vollständige Präventionszusage. | OWASP LLM01:2025 | [1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) |
| 23 | `protect-secrets-and-sensitive-data-with-ai` | Grundlagenwissen | Secrets-Lebenszyklus, Least Privilege, Rotation und Vermeiden offener Logs. Übertragung auf Agentenkanäle ist explizite redaktionelle Anwendung. | laufendes OWASP Cheat Sheet | [1](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) |
| 24 | `agent-tool-and-mcp-permissions` | Grundlagenwissen | Dauerhaftes Least-Privilege-Prinzip; konkrete MCP-Sicherheitshinweise gegen bloßes Verbinden von Tools. Nicht auf eine bestimmte API-Berechtigungsform reduziert. | OWASP 2025; MCP-Dokumentation vom 28.07.2026 | [1](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), [2](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) |
| 25 | `web-xss-and-safe-dom` | Grundlagenwissen | Kontextabhängiges Encoding und sichere Sinks textContent/value. Kein Sicherheitsversprechen allein durch Frameworks oder CSP. | laufendes OWASP Cheat Sheet | [1](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) |
| 26 | `dependency-security-assessment` | Grundlagenwissen | Werkzeugunabhängiger Umgang mit verwundbaren Abhängigkeiten und ausdrücklich kontextabhängige Maßnahmen statt Silberkugel. | laufendes OWASP Cheat Sheet | [1](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html) |
| 27 | `focused-git-commits` | Grundlagenwissen | Git-Handbuch begründet fokussierte Changesets durch Reviewbarkeit. Keine empirische Zeitersparnis oder bestimmte maximale Dateizahl behauptet. | Pro Git 2; dauerhafte Versionskontrollpraxis | [1](https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging) |
| 28 | `automation-value-and-gates` | Grundlagenwissen | Risikogerechte Steuerung und Autonomiegrenzen aus unabhängigen Rahmenwerken; keine ungemessene ROI-Behauptung. | NIST AI RMF 1.0; OWASP 2025 | [1](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/), [2](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) |
| 29 | `deterministic-agent-verification-gates` | Grundlagenwissen | Werkzeugunabhängiges Prinzip deterministischer Qualitätsnachweise; neuer Harness-Eval-Ansatz ist nicht insgesamt als reif behauptet. Schutztests selbst testen. | OpenAI vom 11.02.2026; Radar November 2026 | [1](https://openai.com/index/harness-engineering/), [2](https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf) |
| 30 | `technical-documentation-generation` | Bewährt | JDK 25-Werkzeugbeschreibung und tatsächliche Spring 7.1-API-Referenz; zwei gepflegte Ökosystem-Verwendungen, kein Nachweis automatisch richtiger KI-Dokumentation. | JDK 25; Spring Framework 7.1.0 am Stichtag | [1](https://docs.oracle.com/en/java/javase/25/docs/specs/man/javadoc.html), [2](https://docs.spring.io/spring-framework/docs/current/javadoc-api/) |
| 31 | `git-worktrees-for-isolated-changes` | Bewährt | Git-Semantik plus implementierte Agentenintegration und unabhängiges Betriebshandbuch; getrennte Checkouts sind keine umfassende Sandbox. | aktuelle Git-/Claude-Dokumentation und Kempner-Handbuch | [1](https://git-scm.com/docs/git-worktree), [2](https://code.claude.com/docs/en/worktrees), [3](https://handbook.eng.kempnerinstitute.harvard.edu/s5b_agentic_ai_workflows/multi_agent_orchestration.html) |
| 32 | `review-and-accept-ai-generated-changes` | Grundlagenwissen | GitHub konkrete Reviewprüfungen, NIST Aufsicht. Nachhaltige Qualitätskompetenz unabhängig vom Erzeuger des Codes. | laufender GitHub-Leitfaden; NIST AI RMF 1.0 | [1](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code), [2](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) |
| 33 | `agent-evals-and-traces` | Grundlagenwissen | NIST MEASURE/TEVV und Anthropic konkrete Evalstrukturen aus interner/Kundenpraxis; Grundlagenbewertung gilt Messkompetenz, nicht jedem aktuellen Evalprodukt. | NIST AI RMF 1.0; Anthropic vom 09.01.2026 | [1](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/), [2](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) |
| 34 | `coding-harness-design` | Im Aufwind | Dokumentierte Entwicklung von Herstellerimplementierungen 2025/Anfang 2026 zu unabhängiger Trial-Praxis November 2026; kein bestimmter Harness als universell bewährt bewertet. | November 2025–November 2026 | [1](https://openai.com/index/harness-engineering/), [2](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents), [3](https://www.thoughtworks.com/radar/techniques/coding-harness-for-general-purpose-agents) |
| 35 | `parallel-agent-task-boundaries` | Experimentell | Trial mit ausdrücklich ungemessenem Nutzen und konkreten Grenzen; nicht aus Research-Benchmarks auf Java-Coding-Zeitgewinn schließen. | Radar November 2026; aktuelles Kempner-Handbuch | [1](https://www.thoughtworks.com/radar/techniques/subagents-for-better-context-management), [2](https://handbook.eng.kempnerinstitute.harvard.edu/s5b_agentic_ai_workflows/multi_agent_orchestration.html) |
| 36 | `agent-context-handoffs` | Grundlagenwissen | Notizen/Commit-Historie als konkrete Übergabemechanismen; Grundlagenkompetenz belastbarer Zustandsübergabe. Keine Zusage verlustfreier Modellzusammenfassungen. | Anthropic September/November 2025 | [1](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), [2](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) |
| 37 | `compare-parallel-and-serial-agent-work` | Grundlagenwissen | Grundlagenentscheidung über Arbeitsteilung, keine Behauptung experimenteller Produktivitätsgewinne. Vergleich statt pauschaler Serial-/Parallelpräferenz. | aktuelle Praxisleitfäden, Radar November 2026 | [1](https://handbook.eng.kempnerinstitute.harvard.edu/s5b_agentic_ai_workflows/multi_agent_orchestration.html), [2](https://www.thoughtworks.com/radar/techniques/subagents-for-better-context-management) |
| 38 | `local-model-stack-evaluation` | Noch offen | Originalprojekte plus unabhängige Radar-Gegenprüfung lokaler Codingmodelle. Kein gemeinsamer Stacknachweis; Modell, Agent und Plattform sind verschiedene Schichten. Offen statt Reifeübertragung. | am 06.12.2026 verfügbare Projektstände; Radar November 2026 | [1](https://github.com/QwenLM/Qwen3), [2](https://github.com/NousResearch/hermes-agent), [3](https://github.com/bionic-gpt/bionic-gpt), [4](https://www.thoughtworks.com/radar/techniques/local-coding-models) |
| 39 | `qwen:local-model-stack-evaluation` | Noch offen | Qwen3/Ollama tatsächlich dokumentiert; Qwen3-Coder/Next-, neuere Qwen-Generationen und Rechenzentrumsbenchmarks nicht auf Qwen3 lokal übertragen. Versions-/Aufgabenlücke bleibt. | Qwen3-2504/2507 laut Repository; Radar November 2026 | [1](https://github.com/QwenLM/Qwen3), [2](https://www.thoughtworks.com/radar/techniques/local-coding-models) |
| 40 | `hermes:local-model-stack-evaluation` | Experimentell | Öffentliches Agentenprojekt plus Primärerfahrungsbericht eines Entwicklers im Testkontext. Pseudonym kein Ausschluss, aber fehlendes kontrolliertes Design und Produktionsnachweis ausdrücklich begrenzen; kein lokales Modell allein. | Repository und Erfahrungsbericht November 2026 | [1](https://github.com/NousResearch/hermes-agent), [2](https://www.reddit.com/r/hermesagent/comments/1xuvfgl/absolutely_wild/) |
| 41 | `bionic:local-model-stack-evaluation` | Noch offen | Compose-Piloten/Kubernetes und kommerzieller Support vorhanden. Weiteres Hostingangebot ist ein Angebot, keine unabhängige Nutzerstudie. Keine automatische Einstufung als experimentell oder bewährt allein aus fehlenden Belegen. | aktuelle Projektdokumentation/Hostingangebot am Stichtag | [1](https://github.com/bionic-gpt/bionic-gpt), [2](https://dinao.com/conteneur/bionic-gpt) |
| 42 | `task-based-model-routing` | Im Aufwind | RouteLLM 2024/25: Benchmark → praktische Routingmuster 2026 und konkrete Framework 2.1-Integration. Qualitativer Entwicklungsbefund, keine Marktanteils- oder allgemeine Einsparquote. | Juni 2024–Dezember 2026 | [1](https://arxiv.org/abs/2406.18665), [2](https://www.thoughtworks.com/en-gb/insights/blog/generative-ai/when-will-the-best-model-stop-being-the-best-), [3](https://docs.spring.io/spring-ai/reference/upgrade-notes.html) |
| 43 | `spring-ai:task-based-model-routing` | Noch offen | API-Existenz in 2.1 belegt, RouteLLM nicht gleiche Implementierung/Version. Reife und Vorteil dieser spezifischen API nicht aus allgemeinen Routingbelegen ableiten. | Spring AI 2.1.0; RouteLLM v4, Februar 2025 | [1](https://docs.spring.io/spring-ai/reference/upgrade-notes.html), [2](https://arxiv.org/abs/2406.18665) |
| 44 | `java-ai-applications` | Bewährt | Zwei unabhängige Spring-Praxisautoren und implementierte Apache-Camel/LangChain4j-Anwendung; Nutzenaussage auf Java-Integration begrenzt, nicht allgemeine Antwortzuverlässigkeit. | Mai–Oktober 2026; grundlegende RAG/Tool-Integration | [1](https://futurion.blog/llms-in-real-spring-projects-what-spring-ai-actually-buys-you-and-what-it-doesnt/), [2](https://www.devglan.com/spring-ai/spring-ai-rag-pipeline), [3](https://camel.apache.org/blog/2026/10/agentic-rag-apache-camel/) |
| 45 | `spring-ai:java-ai-applications` | Bewährt | Casey Holt: zwei Produktionsservices, einer wieder entfernt; Dhiraj Ray: umgesetzt und umgebauter RAG-Ansatz. Subjektive Berichte begrenzt; keine Zeitquote übernommen. Bewertung nur etablierte Grundintegration, neue 2.1-Routing-API separat offen. | Spring-AI-Grundintegration 2026; Version 2.1-Upgrade separat gelesen | [1](https://futurion.blog/llms-in-real-spring-projects-what-spring-ai-actually-buys-you-and-what-it-doesnt/), [2](https://www.devglan.com/spring-ai/spring-ai-rag-pipeline), [3](https://docs.spring.io/spring-ai/reference/upgrade-notes.html) |
| 46 | `langchain4j:java-ai-applications` | Bewährt | Apache-Beispiel und separater BASIS/SkillsPilot-Produktionsbericht bei JavaOne. Leistungszahlen aus Vortragsbeschreibung nicht übernommen. Unabhängiger Preprint beschreibt Zuverlässigkeitslücken für 1.21; keine Behauptung, alle aktuell behoben. | JavaOne 2026; Apache vom 23.10.2026; Preprint vom 18.10.2026 | [1](https://camel.apache.org/blog/2026/10/agentic-rag-apache-camel/), [2](https://www.youtube.com/watch?v=BeWOPypQ2CY), [3](https://arxiv.org/abs/2610.25480) |
| 47 | `spring-ai-langchain4j:java-ai-applications` | Bewährt | Gemeinsame Vergleichsbewertung für Podcast, keine Empfehlung zwei Frameworks zu kombinieren. Testet gleichen Assistant und konkrete Bean-/Transport-Unterschiede; betriebliche Belege aus separaten Frameworkanwendungen. | Vergleich Spring AI 2.0.1/LangChain4j 1.22.0; Praxis 2026 | [1](https://ankurm.com/spring-ai-langchain4j-production-ai-microservices-java/), [2](https://futurion.blog/llms-in-real-spring-projects-what-spring-ai-actually-buys-you-and-what-it-doesnt/), [3](https://camel.apache.org/blog/2026/10/agentic-rag-apache-camel/) |
| 48 | `ui-design-system-workflow` | Grundlagenwissen | GOV.UK-Kriterien für getestete, konsistente, vielseitige Komponenten plus konkrete Bildvergleichsmethode. Dauerhafte UI-Qualität statt Reifeübertragung auf jedes genannte Designprodukt. | laufende Kriterien/Dokumentation | [1](https://design-system.service.gov.uk/community/contribution-criteria/), [2](https://playwright.dev/docs/test-snapshots) |
| 49 | `java-modules:encapsulation` | Bewährt | Tatsächliche JDK 25-Modul-API und JavaFX-Entwicklung mit Modulen; Nutzen auf technische Kapselung begrenzt, kein genereller Architekturgewinn behauptet. | JPMS seit Java 9; JDK 25/aktuelle JavaFX-Dokumentation | [1](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/module-summary.html), [2](https://openjfx.io/openjfx-docs/) |
| 50 | `typescript-modules:encapsulation` | Bewährt | TS-Handbuch beschreibt ES-Module und Scope; Angular setzt die Importmechanik praktisch ein. Nur Grundmechanik, keine ungeprüften aktuellen moduleResolution-Defaults aus älterem Handbookabschnitt. | ES-Module seit 2015; aktuelle TS-/Angular-Dokumentation | [1](https://www.typescriptlang.org/docs/handbook/2/modules.html), [2](https://angular.dev/guide/components) |
| 51 | `java-typescript-modules:encapsulation` | Bewährt | Vergleich nach separater Prüfung der beiden Sprachmechanismen; keine technische Gleichsetzung von JPMS und TS-Dateimodulen. | JDK 25; aktuelle TS-/Angular-Dokumentation | [1](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/module-summary.html), [2](https://openjfx.io/openjfx-docs/), [3](https://www.typescriptlang.org/docs/handbook/2/modules.html), [4](https://angular.dev/guide/components) |
| 52 | `codegraphs-for-large-repos` | Experimentell | Konkrete statische/semantische Indexierung; Radar Trial mit Gegenbeispielen. Keine pauschale Beschleunigung oder Vollständigkeit des Graphen behauptet. Nicht alle Tools desselben Themenbündels gleichgesetzt. | CBM-Java-Unterstützung ab 0.8 laut Repository; Radar November 2026 | [1](https://github.com/DeusData/codebase-memory-mcp), [2](https://www.thoughtworks.com/radar/techniques/graph-grounded-codebase-reasoning) |
| 53 | `ai-content-provenance-and-disclosure` | Im Aufwind | IET/BBC: 2024 signiertes UGC-Publishing, Sony: 2026 Ausweitung auf Einzelfotografen, CAI erklärt Validierungsgrenzen. Nur nachvollziehbare Integrationsentwicklung, keine Rechtsberatung, Nutzungsquote oder Echtheitsgarantie; Bilder/Video-Verfügbarkeit nicht verwechselt. | BBC-Pilot 2024 → Sony-Fotografenausweitung vom 02.12.2026 | [1](https://opensource.contentauthenticity.org/docs/getting-started/), [2](https://www.theiet.org/media/13ffysxm/the-best-of-iet-and-ibc-2024.pdf), [3](https://authenticity.sony.net/camera/i/en-us/index.html) |
| 54 | `versioned-library-docs-with-context7` | Noch offen | Positiver unabhängiger Trial 2025 und aktuelle Herstellerschnittstelle; keine zweite unabhängige aktuelle Versionsabdeckungsprüfung. Ein Trial allein belegt weder Trend noch Bewährt für konkrete Versionen. | Radar November 2025; aktuelle Context7-Dokumentation | [1](https://www.thoughtworks.com/radar/tools/context7), [2](https://github.com/upstash/context7) |
| 55 | `token-efficiency-tools` | Noch offen | Heterogenes Bündel RTK/Headroom/Caveman/Ponytail: Ausgabekompression, Proxycache und Codevermeidung nicht dieselbe Messgröße. Gegenbelege verhindern pauschales Sparversprechen. Entwickler in Fortschrittsmeldung informiert. | unabhängige Versuche Juli–November 2026; aktuelle Radarwarnung | [1](https://quesma.com/blog/does-rtk-make-ai-coding-cheaper/), [2](https://github.com/arsyadal/tokentruth), [3](https://www.thoughtworks.com/radar/techniques/naive-context-compression) |
| 56 | `rtk:token-efficiency-tools` | Noch offen | Hersteller schränkt Ausgabesparen selbst ein; Quesma/TokenTrial und ESL haben unterschiedliche Agenten/Versionen/Aufgaben und gemischte Kostenergebnisse. Kein unmittelbarer Widerspruch bei identischen Versuchsbedingungen behauptet; allgemeine Sparempfehlung ungesichert. | RTK v1.0.1/v1.1.0; Studien September–November 2026 | [1](https://github.com/rtk-ai/rtk), [2](https://quesma.com/blog/does-rtk-make-ai-coding-cheaper/), [3](https://github.com/bishtashish708/tokentrial/blob/main/results/v0.2/FINDINGS.md), [4](https://github.com/zuwasi/rtk-token-benchmark) |
| 57 | `ponytail:avoid-unnecessary-code` | Experimentell | Autor v5: 39 Aufgaben/5 Wiederholungen, unabhängige Nachprüfung älterer Version mit kleiner Stichprobe; keine Übernahme von Prozenten oder allgemeiner Produktivität. Konkrete Versuche stützen experimentelles Potenzial, nicht Alltagsreife. | unabhängige Nachprüfung Juli 2026; aktueller Autorstand v5 | [1](https://github.com/DietrichGebert/ponytail), [2](https://github.com/arsyadal/tokentruth) |
| 58 | `coding-agent-interface-selection` | Grundlagenwissen | Primärdokumentation bestätigt verschiedene Zugriffsumgebungen und Grenzen. Werkzeugunabhängige Auswahlkompetenz; Produktfunktionen und deren Leistungsreife getrennt. | aktuelle Claude-/Copilot-Dokumentation; Kiro CLI 3, November 2026 | [1](https://code.claude.com/docs/en/overview), [2](https://docs.github.com/en/copilot/responsible-use/agents), [3](https://kiro.dev/blog/cli-3/) |
| 59 | `kiro:coding-agent-interface-selection` | Experimentell | Aktuell implementierte Oberflächen in CLI 3, konkreter älterer Versuch vom September 2025. Keine Übertragung seiner Fehler auf die aktuelle Version, keine aktuelle Geschwindigkeits-/Qualitätsrangliste. Experimentell als Lern-/Pilotempfehlung, keine Aussage zum Hersteller-Releasekanal. | Praxistest September 2025; CLI-3-Freigabe vom 03.11.2026 | [1](https://kiro.dev/blog/cli-3/), [2](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) |
| 60 | `kiro:spec-driven-development-openspec` | Experimentell | Realer Kiro-SDD-Versuch, kein allgemeiner Durchsatznachweis; aktuelle Dokumentation bestätigt den Workflow. Alte Messung ausdrücklich auf die damalige Version begrenzt; für die neue CLI 3 keine Messergebnisse behauptet. | Kiro-IDE-Versuch September 2025; aktueller Spezifikationsmodus 2026 | [1](https://kiro.dev/docs/getting-started/first-project/), [2](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html), [3](https://kiro.dev/blog/cli-3/) |
| 61 | `agent-protocol-integration` | Im Aufwind | MCPJavaSDK2.2undClient-/AgentProtokollrollen; aktuelleJetBrainsACP-Integration alsunabhängigeEinsatzspur. QualitativeVerbreiterung, keinallgemeiner Produktivitätsclaim. BeeAI AgentCommunicationProtocol ist Namensgleichheit und wurde nicht alsAbkündigung von AgentClientProtocol gewertet. | MCP 2026-07-28/Java-SDK 2.2; ACP v1/JetBrains 2026.3 | [1](https://github.com/modelcontextprotocol/java-sdk), [2](https://a2a-protocol.org/latest/topics/a2a-and-mcp/), [3](https://agentclientprotocol.com/protocol/v1/overview), [4](https://www.jetbrains.com/help/ai-assistant/acp.html) |
| 62 | `bug-triage-and-pr-automation` | Experimentell | Tatsächliche Issue→Branch→PR-Fähigkeit und interne Triagepraxis, keine unabhängige End-to-End-Produktivitätsmessung. Experimentell gilt für durchgehende Automatisierung; es behauptet keinen Preview-Status der Cloudprodukte. | aktuelle GitHub Application Card; OpenAI-App Februar 2026 | [1](https://docs.github.com/en/copilot/responsible-use/agents), [2](https://openai.com/index/introducing-the-codex-app/) |
| 63 | `model-and-api-lifecycle` | Grundlagenwissen | Zwei Anbieter dokumentieren den Lebenszyklus und konkrete Stilllegungen; dauerhafte Migrationskompetenz. Keine konkreten Fristen als allgemeine Garantie übernommen; Plattformtermine können abweichen. | aktuelle Anbieterlisten am 06.12.2026 | [1](https://developers.openai.com/api/docs/deprecations), [2](https://platform.claude.com/docs/en/about-claude/model-deprecations) |

### Lernpriorisierung aus der Erhebung

1. Zuerst: Problemklärung, Verantwortung, Gegenprüfung, klare Abnahme,
   Sicherheitsgrenzen und menschliches Review; zusammen mit den bereits
   bewerteten TDD-/Modulgrundlagen sind sie werkzeugübergreifend nützlich.
2. Anschließend aufgabenbezogen: Playwright/TypeScript für Webarbeit;
   ArchUnit/Java-Module für passende Java-Architekturaufgaben; Spring AI
   oder LangChain4j nur wenn die Anwendung selbst KI-Funktionen benötigt.
3. Aktuell gezielt vertiefen: knappe Agentenanweisungen, Skills,
   Kontextmanagement und Harness-Kontrollen; bei OpenSpec ist die Entwicklung
   vom Assess- zum Trial-Einsatz mit mehreren Teams nachvollziehbar.
4. Begrenzte Versuche: Kiro/Spec Kit, Codegraphen, Hermes, Ponytail und
   durchgehende Issue-Automatisierung. Vorab festlegen, welchen Vorteil der
   konkrete Versuch zeigen muss. Neue Werkzeuge nicht vor den Grundlagen lernen.

Für die offenen Fälle sind bessere Aufgabenvergleiche wichtiger als zusätzliche
Popularitätslisten: feste Modell-/Toolversion, Java-/TypeScript-Aufgaben,
korrekt gelöste Fälle, Nacharbeit, Hardware und vollständige Kosten einschließlich
Cache und Wiederholungen. Bei Context7 gezielt Versionsabdeckung und API-Richtigkeit
prüfen; beim lokalen Stack Komponenten getrennt statt als ungetestete Kombination.

### Umsetzung und Prüfung des Forschungsnachtrags

Die 63 Platzhalter wurden durch explizite Kategorien, aufgabenbezogene
Lernempfehlungen, Belege und den tatsächlichen Recherchetag 06.12.2026 ersetzt.
Der bisherige Platzhalterhelfer entfällt. Quellenauswahl und Zuordnungen bleiben
erhalten. Die Fortsetzung am 07.12.2026 ändert den fachlichen Prüftag nicht.

| Schritt | Ergebnis |
| --- | --- |
| RED: recherchierte Bewertungen | Zwei Tests scheitern an den 63 unbelegten Platzhaltern und den erwarteten exemplarischen Einordnungen; zwei bestehen, 2,03 s, Exitcode 1. |
| GREEN: Forschungsdaten | Alle 33 gezielten Register-, Quellen- und Komponententests bestanden, 2,23 s, Exitcode 0. Auch offene Schlussfolgerungen benötigen jetzt recherchierte Belege. |
| Einmaliges fokussiertes Subagentenreview | Neuer Reviewer mit eigenem Kontext; nur lesend Registeränderung gegen den gesicherten Stand vor der Erhebung, Registertests und Forschungsnachtrag geprüft. Keine belegten Befunde. Keine eigenständige Online-Verifikation der Quellen durch den Reviewer; diese erfolgte durch den Hauptagenten wie oben dokumentiert. |
| RED: Paketgrößenprüfung | Die erste vollständige Prüfung zeigt 529.445 Byte im Einstiegspaket statt weniger als 500.000; 262 Unit-/Komponententests bestanden, ein Build-Test scheiterte, Exitcode 1. |
| GREEN: Datenauslieferung | Die bestehende explizite Build-Aufteilung erhält ein eigenes Paket für das Relevanzregister. Keine Datenkürzung, keine neue Abhängigkeit und keine höhere Warngrenze. Der vorhandene Größen-/Trennungstest besteht, 4,28 s, Exitcode 0. |
| Browser-Sichtabläufe | Sechs Abläufe mit Playwright/Chromium: AGENTS.md, Playwright und RTK jeweils Desktop und Pixel 7. Tastatur/Touch, sichtbare Begründung und Belege sowie fehlender horizontaler Überlauf geprüft; 2,94 s, Exitcode 0. Erzeugte Bilder der drei Kategorien visuell auf Lesbarkeit geprüft. |

Ein Browserpflichtlauf wurde durch den Konfigurationsneustart während der
Paketkorrektur unterbrochen. Ergebnisse dieses unterbrochenen Laufs sind kein
grüner Nachweis.

Der nächste vollständige Browserlauf bestand 94 von 96 Fällen (91,83 s,
Exitcode 1): Zwei bestehende Quellenmarkierungsfälle selektierten zusätzlich
die neuen Beleglinks. Ihr Geometrieselektor begrenzt sich nun auf direkte
Quellenlinks bzw. Abspielaktionen im Quellencontainer. Die fachliche
Markierungsprüfung bleibt unverändert. Anschließend wurde die gesamte lokale
Pflichtsuite für den endgültigen Produkt- und Teststand ausgeführt.

### Abschließender Nachweis der Erhebung

Alle folgenden Ergebnisse gelten für den finalen Produkt- und Teststand nach
Paketaufteilung und Selektorkorrektur. Vorhandene Node-24-Laufzeit v24.22.1,
prozessbezogener SWC-Cache; keine neue Abhängigkeit oder globale Änderung.

| Prüfung | Ergebnis |
| --- | --- |
| Vollständiges `check` | Grün, 94,64 s, Exitcode 0. Formatierung, Lint, Typen, Runner-Selbsttests, 263 Unit-/Komponententests (70,93 s), Inhaltsvalidierung mit 39 Tests (2,52 s), Dokumentationstests, Architekturgrenzen, statische Modulverbindungen, Lizenzen und Produktionsbuild. |
| Lokale Browserpflichtsuite | Alle 96 Desktop-/Mobil-Chromium-Fälle bestanden, 89,07 s, Exitcode 0. Einschließlich der beiden zuvor fehlerhaften Markierungsfälle und der lokalen KI-Suche. Firefox-Nachweis bleibt dem CI-Lauf eines später freigegebenen Commits vorbehalten. |
| Echte Modellprüfungen | Beide vorgeschriebenen Modelltestdateien: 42 bestanden, 18,04 s, Exitcode 0. |
| Sicherheit | Der grüne lokale OSV-Nachweis vom 06.12.2026 bleibt für das unveränderte Lockfile gültig. Keine Abhängigkeitsänderung in der Erhebung. |
| Datenprüfung und Umfang | 66 zentrale Bewertungen: 27 Grundlagenwissen, 15 Bewährt, 7 Im Aufwind, 10 Experimentell, 7 Noch offen. Davon 63 neu untersucht; drei frühere Grundlagenbewertungen unverändert. Keine unbelegten Platzhalter. Eine fachliche Vertikale; zusätzliche Build-Konfiguration und App-E2E. `git diff --check` grün. |

Die sieben offenen Schlussfolgerungen bleiben sichtbar und enthalten jetzt
konkrete Belege und Erkenntnisgrenzen. Die Stoppschwelle von 15 wurde nicht
erreicht. Quellen und individuelle Lernmarkierungen bleiben erhalten.

Der Abnahmeablauf vergleicht in der lokalen App insbesondere AGENTS.md,
Playwright und RTK. Nutzerabnahme und Commit-/Pushfreigabe sind erfolgt.

## Glossar und Abschluss

Das Glossar erläutert die acht neu eingeführten Produktbegriffe Technik,
Einsatzkontext, Relevanzbewertung, Relevanzkategorie, Relevanzsymbol,
Lernempfehlung, Beleg und Prüftag. Die sechs Kategorien stehen dort mit ihren
verbindlichen Anzeigenamen und Codes. Lernempfehlung bezeichnet die
redaktionelle Orientierung in der Kurzbegründung, etwa „zuerst lernen“ oder
„begrenzt erproben“; kein zusätzlicher persönlicher Zustand oder Algorithmus.

Die Ergänzung ist rein dokumentarisch. Den betroffenen Glossartest über den
Silent-Runner erneut ausgeführt: ein Test bestanden, 28,48 s, Exitcode 0.
Die Definitionen inhaltlich mit Register, Anzeige und Bewertungsregeln
abgeglichen. Produkt-, Browser-, Modell- und Sicherheitsnachweise oben bleiben
für ihren unveränderten Prüfgegenstand gültig. Keine zusätzliche Reviewrunde
für diese Dokumentationsergänzung.

Die abgeschlossene Spec wird als `0104-technique-relevance.md` archiviert.
Die Integrationsfreigabe gilt für `origin/main`; der Entwickler-Checkout und
seine Branch-Referenz bleiben unverändert. Kein Force-Push.
