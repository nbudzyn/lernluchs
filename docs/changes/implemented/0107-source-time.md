# Lesezeit / Laufzeit / ...
Jede Quelle soll eine Zeit anzeigen - analog zu den Podcast-Laufzeiten.

Ziel ist, dass der Lernende bei jeder Quelle den zu erwartenden zeitlichen Aufwand einschätzen kann, um die Quelle zu verstehen.
Dann kann er gut wählen, womit er sich als nächtes beschäftigt.

Bei Texten eine realistische Lesezeit, die auch ein Verstehen miteinschließt.
- Rechne für englische Quellen einen realistischen Aufschlag für Nichtmuttersprachler ein.
- Zur Verständniszeit: Geh von einem Leser aus, der Senior Entwickler ist und die vorangegangenen Themen schon beherrscht.

Bei Medien die Laufzeit.

## Ziel, Umfang und Entscheidungen

- Vertikale: Themen. Keine weiteren Vertikalen, Abhängigkeiten oder persönlichen Daten.
- Jede veröffentlichte Textquelle erhält eine positive, ganzzahlige Minutenschätzung; gleiche URLs erhalten gleiche Werte. Audio und Video behalten ihre belegte Gesamtlaufzeit.
- Anzeige direkt nach dem Quellentitel: bis einschließlich 20 Minuten „ca. N Min.“, darüber unter einer Stunde auf 5 Minuten, ab einer Stunde auf halbe Stunden kaufmännisch runden. Keine doppelte Rundung. Ergibt die Minutenrundung 60 Minuten (58/59), bereits „ca. 1 Std.“ anzeigen. Stunden mit deutschem Dezimalkomma („ca. 1 Std.“, „ca. 1,5 Std.“). Keine Zusätze wie „Lesen & Verstehen“ und kein Erklärungstext im Quellenabschnitt (Nutzerpräzisierungen). Medienlaufzeiten bleiben exakt. Die gespeicherten Schätzwerte bleiben unverändert. Keine externen Abrufe in der App.
- Bezugsumfang ist die verlinkte Seite, ein Repository-README oder das vollständige verlinkte PDF, nicht eine gesamte Website oder eine Implementierung. Umfangreiche Referenzen werden nicht künstlich auf Kurzlesezeiten begrenzt.
- Redaktionelles Schätzmodell: 200 Wörter/Minute als Basis, Faktor 1,5 für Nachdenken/Nachlesen, zusätzlich Faktor 1,3 bei Englisch, mindestens eine Minute, auf ganze Minuten aufrunden. Code und Tabellen zählen zum Textumfang. Diese Faktoren sind Annahmen für Senior-Entwickler mit bekannten Vorgängerthemen, keine gemessenen individuellen Verständniszeiten.
- Fachliche Grundlage geprüft am 07.12.2026: [Brysbaert 2019](https://biblio.ugent.be/publication/8647789) berichtet durchschnittlich 238 Wörter/Minute für englische Sachtexte und geringere Raten für Zweitsprachler. Daraus folgen keine empirisch gesicherten Faktoren für technische Verständniszeit; die konservativeren Faktoren oben sind ausdrücklich redaktionell.
- Quellenumfang vor Übernahme ermitteln; Fehler-/Anmeldeseiten nicht als Quellentext zählen. Nicht zugängliche Quellen brauchen eine nachvollziehbare alternative Ermittlung; keine erfundenen Wortzahlen.
- Nutzerergänzung: bei allen Medien ein belegbares Datum hinter der Zeit anzeigen, kurz deutsch wie „Dez. 26“. Letzte relevante Änderung (`updatedAt`) bevorzugen, sonst Veröffentlichung (`publishedAt`, bei YouTube Upload). Keine Ersetzung durch Quellenprüftag, Copyrightjahr oder ungeprüftes HTTP-Builddatum. Ist auch nach gezielter Recherche kein belastbares Datum ermittelbar, Datum vollständig weglassen. Podcastdaten erhalten.

## Abnahme und Risiken

- Datenprüfung über alle Quellen: vollständige, gültige und konsistente Zeitmetadaten.
- Komponentenprüfung: kompakte Textschätzung einschließlich Rundungsgrenzen, unveränderte Medienlaufzeit und gruppenübergreifende Anzeige; kein Erklärungstext.
- Browserablauf: Thema öffnen, Textschätzung und Podcast-/Videolaufzeit vergleichen; schmale Ansicht auf Lesbarkeit prüfen.
- Webseiten ändern sich; Schätzungen müssen bei relevanten Quellenänderungen redaktionell aktualisiert werden. Verständnis hängt vom Leser ab; „ca.“ kennzeichnet die Schätzung, Annahmen bleiben in der Redaktion dokumentiert.
- Keine Änderung an URLs, Abschlussschlüsseln oder fachlichen Themenaussagen.

## Umsetzung und Nachweise

| Schritt | Ergebnis |
| --- | --- |
| RED Zeitvertrag | Ein gezielter Validierungstest rot: fehlende, nicht positive oder nicht ganzzahlige Textzeiten wurden akzeptiert. Exitcode 1. |
| RED Anzeige | Ein gezielter Komponententest rot: am Textlink fehlte „ca. 43 Min. Lesen & Verstehen“. Exitcode 1. |
| GREEN | 87 Daten-/Validierungs-/Komponententests grün, 10,62 s, Exitcode 0. Vollständigkeit und URL-übergreifende Konsistenz über alle Quellen geprüft. |
| Einmaliges fokussiertes Subagentenreview | Basis `0f5e91e`, sämtliche Änderungen einschließlich dieser neuen Spec, nur lesend im Kontext Themen/app/shared. Ein mittlerer Fund: Validator erlaubte Audio ohne Laufzeit. Übernommen; vorhandenen Audiotest auf Laufzeitpflicht umgestellt und ungültiges Audiofixture aus der Zeitanzeigeprüfung entfernt. Keine weiteren belegten Fowler-Funde. Externe Wortzahlen waren nicht Gegenstand unabhängiger Nachprüfung. |
| RED Reviewkorrektur | Audiotest rot, weil fehlende Laufzeit noch akzeptiert wurde. Exitcode 1. Danach gemeinsame Laufzeitpflicht für Audio und Video implementiert. |
| Pflichtsuite vor Nutzerergänzungen | `npm run --silent check`, Exitcode 0: Format, Type-Aware-Lint, Typen, 12 Runner-Selbsttests, 266 Unit-/Komponententests (73,36 s, einschließlich Reviewkorrektur und Dokumentation), 41 Inhaltsprüfungen (3,30 s), Import-/Modulgrenzen, 4 Vertikalzählungs-Selbsttests, Lizenzen und Produktionsbuild grün. |
| Browser-E2E vor Nutzerergänzungen | `npm run --silent test:e2e:local -- --workers=4`: 96 bestanden, 93,57 s, Exitcode 0; Desktop- und Mobil-Chromium einschließlich KI-Abläufen. Firefox-Nachweis erfolgt nach Projektregel in CI. |
| Abhängigkeitssicherheit | OSV-Scanner 2.7.1, heutige lokale npm-Datenbank, Offline-Scan des unveränderten Lockfiles: 246 Pakete, keine Schwachstellen, 13,00 s, Exitcode 0. Keine neuen Abhängigkeiten. |
| Browserprüfung vor Nutzerergänzungen | Eigene Playwright-CLI-/Chrome-Sitzung, 1440 × 1000 und 390 × 844: erstes Thema geöffnet, Quellenabschnitt geprüft. NIST-Text ca. 43 Minuten, EU-AI-Act-Text ca. 25 Minuten, Podcast 25:00 und Videos 7:27/19:43/6:10/3:44 korrekt am jeweiligen Titel. Erläuterung vorhanden, mobile Umbrüche lesbar ohne horizontales Überlaufen. |
| Arbeitsumfang | Eigener temporärer Worktree auf `codex/source-time`, Basis `0f5e91e`; ausschließlich Themen sowie Doku/Agentenanweisungen geändert. Eine fachliche Vertikale. Keine Änderungen an Entwickler-Checkout oder dessen Branch-Referenz. |
| Node-Hinweis auf Nutzerauftrag | `AGENTS.md` konkretisiert, dass der globale PowerShell-Wrapper durch `PATH` nicht auf Node 24 umgestellt wird. Installation direkt mit Node 24.22.1 und npm-JavaScript-Einstieg erfolgreich; verschachtelte Prüfaufrufe über temporären prozesslokalen Delegator. Keine globale Änderung. |

## Nutzerergänzungen: kompakte Zeiten und Quelldaten

Die vorherigen UI-/Suite-Nachweise gelten für den Stand vor diesen Ergänzungen und werden für den endgültigen Stand erneuert. Der heutige Offline-OSV-Nachweis gilt für das unveränderte Lockfile weiter.

| Schritt | Ergebnis |
| --- | --- |
| RED Kurzformat/Stunden | Gezielter UI-Test mit 75 Minuten rot: bisher „ca. 75 Min. Lesen & Verstehen“, erwartet „ca. 1,5 Std.“. Exitcode 1. |
| GREEN Kurzformat | 53 Komponententests grün, 20,56 s, Exitcode 0; Erklärung und Zusatz entfernt, Stundenformat ergänzt. |
| RED Fünf-Minuten-Rundung | Gezielter UI-Test mit 43 Minuten rot: „ca. 43 Min.“ statt „ca. 45 Min.“. Exitcode 1. |
| GREEN Rundung | 59 Komponententests grün, 54,86 s, Exitcode 0; 20/21/22/23, 57/58/59/60, 74/75 und 104/105 Minuten sowie ganze und halbe Stunden abgedeckt. Medienlaufzeiten unverändert. |
| RED Datumsanzeige/-vertrag | Zwei gezielte Tests rot: Änderungsdatum hatte keinen Vorrang, Punkte fehlten, Datum folgte beim Video erst nach dem Lernabschnitt; ungültige Änderungsdaten wurden akzeptiert. Exitcode 1. |
| GREEN Datumsanzeige | Zwei gezielte Tests grün, 2,92 s, Exitcode 0. Auch ohne Datum bleibt nur die Zeit stehen; `<time>` der Quelle getrennt von Datumsangaben im Relevanzhinweis geprüft. |
| RED Monatspräzision | Gezielter Validierungstest rot: belegtes `YYYY-MM` wurde abgelehnt. Exitcode 1. Danach Monatspräzision ohne erfundenen Tag ergänzt, über Daten- und Komponententests mitgeprüft. |
| RED vollständiger Videobestand | Bestandstest rot: drei Videos mit verschachteltem Lernabschnitt fehlten bei der Datumsübernahme. Exitcode 1. Deren belegte Uploaddaten ergänzt. |
| GREEN endgültige Teilfeatures | 105 Daten-/Validierungs-/Komponententests grün, 9,85 s, Exitcode 0. Zusätzlicher lokaler Übernahmeabgleich über sämtliche 352 recherchierten URLs und 80 bestehende Podcastdaten grün. |
| Einmaliges fokussiertes Review der nachgereichten Ergänzungen | Ausschließlich neue Rundungs-/Datumslogik, Metadaten und zugehörige Tests/Doku. Ein mittlerer Plausibilitätshinweis zu `arxiv.org/abs/2611.18571`: Seite nennt Juli 2026, Kennung/Browsekontext November 2026. Gezielter Rohbelegabgleich: dieselbe verlinkte PDF nennt Juli 2026, die Einreichungsdatierung bleibt zur Kennung widersprüchlich. Unsicheres Datum deshalb ausgelassen; keine Themenaussage/URL geändert. Keine weiteren belegten Fowler-Funde, keine zusätzliche Reviewrunde. |

| Endgültige Pflichtsuite nach Review | `npm run --silent check`, Exitcode 0: Format, Type-Aware-Lint, Typen, 12 Runner-Selbsttests, 284 Unit-/Komponententests (72,27 s), 42 Inhaltsprüfungen (3,22 s), Import-/Modulgrenzen, 4 Vertikalzählungs-Selbsttests, Lizenzen und Produktionsbuild grün. |
| Endgültige Browserprüfung | Eigene Chrome-/Playwright-CLI-Sitzung, 1440 × 1000 und 390 × 844: NIST „ca. 45 Min. · Juni 26“, EU-AI-Act „ca. 25 Min. · Nov. 26“, Podcast exakt „25:00 · Sept. 26“, Videos exakte Laufzeit und Uploadmonat. DDD-Referenz „ca. 2 Std.“ ohne unbelegtes Datum. Kein Zusatz oder Erklärungstext mehr, Umbrüche lesbar ohne horizontales Überlaufen. |

| Endgültige Browser-E2E | Vollständiger Lauf: 94 grün, zwei Podcastfälle rot wegen veraltetem Testliteral „Nov 26“ gegenüber korrekt angezeigtem „Nov. 26“ (87,05 s, Exitcode 1). Ausschließlich dieses E2E-Testliteral angepasst. Betroffene Datei danach gezielt auf Desktop/Mobil geprüft: zwei grün, 4,86 s, Exitcode 0. Die 94 unveränderten Fälle behalten ihren grünen Nachweis; Produktcode, Daten und deren Testeingaben unverändert. Damit alle 96 lokalen E2E abgedeckt. Format/Lint/Typen für den geänderten E2E-Test erneut grün (4,11 s, Exitcode 0); keine Wiederholung unverändert gültiger Unit-/Inhalts-/Build-/Architektur-/OSV-Nachweise. |

Manuelle Nutzerabnahme und Commit-Freigabe erfolgt. Umsetzung abgeschlossen.

## Quellenumfang der Schätzung

Ermittelt am 07.12.2026 für 214 Textverweise auf 188 unterschiedliche URLs. Haupttext ohne Navigation/Skripte, bei Repositorys README beziehungsweise verlinkte Datei; Wortzahlen sind extrahierte Näherungen einschließlich Code/Tabellen. Drei arXiv-Einträge beziehen sich auf das vollständige verknüpfte Paper, drei direkt verlinkte PDFs ebenfalls auf das vollständige Dokument. Spring-Boot-Index: nur die kurze Einstiegsseite (1 Minute), nicht das Handbuch. OpenRewrite: tatsächliches Weiterleitungsziel CodeGenome, Rezeptbeschreibung (2 Minuten), nicht die Durchführung einer Migration. Redaktionelle Themenprüfdaten bleiben unverändert, weil hier nur Zeitmetadaten erhoben wurden.

| Quelle | Wörter ca. | Minuten |
| --- | ---: | ---: |
| https://a2a-protocol.org/latest/topics/a2a-and-mcp/ | 1009 | 10 |
| https://a2a-protocol.org/latest/topics/life-of-a-task/ | 1309 | 13 |
| https://addyosmani.com/blog/agentic-code-review/ | 5028 | 50 |
| https://addyosmani.com/blog/loop-engineering/ | 2568 | 26 |
| https://adk.dev/evaluate/ | 4206 | 42 |
| https://agentclientprotocol.com/protocol/v1/overview | 679 | 7 |
| https://agents.md/ | 778 | 8 |
| https://agentskills.io/home | 367 | 4 |
| https://ai.google.dev/gemini-api/docs/changelog | 9707 | 95 |
| https://ai.google.dev/gemini-api/docs/deprecations | 1987 | 20 |
| https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ | 4326 | 43 |
| https://alistairmavin.com/ears/ | 750 | 8 |
| https://arxiv.org/abs/2310.17623 | 10331 | 101 |
| https://arxiv.org/abs/2406.18665 | 8272 | 81 |
| https://arxiv.org/abs/2611.18571 | 7442 | 73 |
| https://best.openssf.org/Concise-Guide-for-Evaluating-Open-Source-Software.html | 1205 | 12 |
| https://blog.fsck.com/2026/10/09/what-a-year/ | 681 | 7 |
| https://blog.jetbrains.com/junie/2026/06/junie-coding-agent-out-of-beta/ | 1660 | 17 |
| https://blog.modelcontextprotocol.io/posts/2026-07-28/ | 2379 | 24 |
| https://boristane.com/blog/how-i-use-claude-code/ | 2455 | 24 |
| https://c2pa.org/faqs/ | 1602 | 16 |
| https://charity.wtf/p/ai-demands-more-engineering-discipline | 3526 | 35 |
| https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html | 4466 | 44 |
| https://code.claude.com/docs/en/hooks-guide | 7874 | 77 |
| https://code.claude.com/docs/en/overview | 1853 | 19 |
| https://code.visualstudio.com/docs/agent-customization/custom-instructions | 2193 | 22 |
| https://dev.java/learn/organizing/modules/ | 382 | 4 |
| https://dev.java/learn/organizing/modules/intro/ | 3324 | 33 |
| https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides | 677 | 7 |
| https://developers.openai.com/api/docs/guides/agent-builder-safety | 1605 | 16 |
| https://developers.openai.com/api/docs/guides/agent-evals | 156 | 2 |
| https://developers.openai.com/api/docs/guides/agents-api/architecture | 541 | 6 |
| https://developers.openai.com/api/docs/guides/agents-api/environments/security | 390 | 4 |
| https://developers.openai.com/api/docs/guides/agents-api/environments/self-hosted | 991 | 10 |
| https://developers.openai.com/api/docs/guides/agents-api/overview | 1357 | 14 |
| https://developers.openai.com/api/docs/guides/agents-api/sessions | 2455 | 24 |
| https://developers.openai.com/api/docs/guides/agents-api/tools/mcp | 1877 | 19 |
| https://developers.openai.com/api/docs/guides/agents/guardrails-approvals | 1283 | 13 |
| https://developers.openai.com/api/docs/guides/evaluation-best-practices | 2963 | 29 |
| https://developers.openai.com/blog/eval-skills | 4318 | 43 |
| https://developers.openai.com/blog/mastering-codex-remote-for-engineering | 2210 | 22 |
| https://developers.openai.com/blog/production-monitoring-with-codex | 904 | 9 |
| https://developers.openai.com/plugins/build/skills | 758 | 8 |
| https://developers.openai.com/plugins/concepts/skills | 342 | 4 |
| https://developers.openai.com/plugins/guides/security-privacy | 856 | 9 |
| https://diataxis.fr/ | 371 | 4 |
| https://diataxis.fr/explanation/ | 1088 | 11 |
| https://diataxis.fr/how-to-guides/ | 1704 | 17 |
| https://diataxis.fr/map/ | 844 | 9 |
| https://diataxis.fr/reference/ | 832 | 9 |
| https://diataxis.fr/tutorials/ | 2564 | 25 |
| https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act | 2649 | 26 |
| https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai | 2552 | 25 |
| https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-review | 1253 | 13 |
| https://docs.github.com/en/copilot/concepts/agents/code-review | 3891 | 38 |
| https://docs.github.com/en/copilot/concepts/agents/copilot-cli/context-management | 1807 | 18 |
| https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations | 1213 | 12 |
| https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide | 5427 | 53 |
| https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/research-plan-iterate | 488 | 5 |
| https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/custom-agents | 3161 | 31 |
| https://docs.github.com/en/copilot/reference/custom-agents-configuration | 1810 | 18 |
| https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results | 2019 | 20 |
| https://docs.github.com/en/copilot/tutorials/cloud-agent/improve-a-project | 1836 | 18 |
| https://docs.github.com/en/copilot/tutorials/optimize-ai-usage | 2187 | 22 |
| https://docs.github.com/en/copilot/tutorials/review-ai-generated-code | 1058 | 11 |
| https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue | 1831 | 18 |
| https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests | 1910 | 19 |
| https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request | 1834 | 18 |
| https://docs.github.com/en/pull-requests/reference/status-checks | 838 | 9 |
| https://docs.github.com/en/rest/authentication/keeping-your-api-credentials-secure | 781 | 8 |
| https://docs.langchain.com/oss/python/langgraph/overview | 490 | 5 |
| https://docs.langchain.com/oss/python/langgraph/persistence | 494 | 5 |
| https://docs.langchain4j.dev/integrations/frameworks/quarkus/ | 253 | 3 |
| https://docs.langchain4j.dev/intro/ | 1034 | 11 |
| https://docs.openrewrite.org/recipes/java/spring/boot3/upgradespringboot_3_5-community-edition | 166 | 2 |
| https://docs.openrewrite.org/running-recipes/getting-started | 2425 | 24 |
| https://docs.oracle.com/en/java/javase/26/docs/specs/javadoc/doc-comment-spec.html | 10229 | 100 |
| https://docs.oracle.com/en/java/javase/26/docs/specs/man/javadoc.html | 7628 | 75 |
| https://docs.oracle.com/en/java/javase/26/javadoc/javadoc-guide.pdf | 9272 | 91 |
| https://docs.spring.io/spring-ai/reference/api/chat-memory.html | 4006 | 40 |
| https://docs.spring.io/spring-ai/reference/api/chatclient.html | 5624 | 55 |
| https://docs.spring.io/spring-ai/reference/api/mcp/mcp-overview.html | 1336 | 14 |
| https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html | 3532 | 35 |
| https://docs.spring.io/spring-ai/reference/api/structured-output/converters.html | 1564 | 16 |
| https://docs.spring.io/spring-ai/reference/api/tools.html | 5657 | 56 |
| https://docs.spring.io/spring-ai/reference/observability/index.html | 3420 | 34 |
| https://docs.spring.io/spring-ai/reference/upgrade-notes.html | 20875 | 204 |
| https://docs.spring.io/spring-boot/3.5/reference/index.html | 27 | 1 |
| https://genai.owasp.org/llm-top-10/ | 351 | 4 |
| https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | 1586 | 16 |
| https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/ | 1076 | 11 |
| https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ | 1597 | 16 |
| https://ghuntley.com/agency/ | 1093 | 11 |
| https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging | 1793 | 18 |
| https://git-scm.com/docs/git-commit | 4849 | 48 |
| https://git-scm.com/docs/git-worktree | 3879 | 38 |
| https://github.com/DeusData/codebase-memory-mcp | 17282 | 169 |
| https://github.com/DietrichGebert/ponytail | 2351 | 23 |
| https://github.com/Fission-AI/OpenSpec/blob/main/docs/cli.md | 6398 | 63 |
| https://github.com/JuliusBrussee/caveman | 4251 | 42 |
| https://github.com/NousResearch/hermes-agent | 2043 | 20 |
| https://github.com/OWASP/ASVS/blob/master/5.0/en/0x03-What-is-the-ASVS.md | 3190 | 32 |
| https://github.com/OWASP/ASVS/blob/master/5.0/en/0x04-Assessment_and_Certification.md | 796 | 8 |
| https://github.com/OWASP/ASVS/blob/master/5.0/en/0x05-For-Users-Of-4.0.md | 1278 | 13 |
| https://github.com/OWASP/ASVS/blob/master/README.md | 1809 | 18 |
| https://github.com/QwenLM/Qwen3 | 3534 | 35 |
| https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md | 7967 | 78 |
| https://github.com/alibaba/spring-ai-alibaba | 1214 | 12 |
| https://github.com/anthropics/claude-code-playground | 660 | 7 |
| https://github.com/bionic-gpt/bionic-gpt | 783 | 8 |
| https://github.com/github/spec-kit/blob/main/docs/index.md | 1498 | 15 |
| https://github.com/github/spec-kit/blob/main/newsletters/2026-June.md | 3856 | 38 |
| https://github.com/googleapis/java-genai | 4005 | 40 |
| https://github.com/headroomlabs-ai/headroom | 5065 | 50 |
| https://github.com/mattpocock/skills | 2358 | 23 |
| https://github.com/mattpocock/skills/releases/tag/v1.3.1 | 1360 | 14 |
| https://github.com/modelcontextprotocol/java-sdk/releases/tag/v2.2.0 | 1014 | 10 |
| https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md | 8207 | 81 |
| https://github.com/openrewrite/rewrite-spring/blob/main/src/main/resources/META-INF/rewrite/spring-boot-40.yml | 1159 | 12 |
| https://github.com/rtk-ai/rtk | 3411 | 34 |
| https://github.com/upstash/context7 | 1422 | 14 |
| https://github.com/upstash/context7/blob/master/docs/api-guide.mdx | 2094 | 21 |
| https://hamel.dev/blog/posts/evals-faq/index.html | 18180 | 178 |
| https://help.penpot.app/user-guide/design-systems/components/ | 1021 | 10 |
| https://help.penpot.app/user-guide/design-systems/variants/ | 1326 | 13 |
| https://kiro.dev/docs/getting-started/first-project/ | 752 | 8 |
| https://kiro.dev/docs/specs/ | 669 | 7 |
| https://learn.chatgpt.com/docs/dots | 2534 | 25 |
| https://lucumr.pocoo.org/2026/10/6/codemode/ | 2934 | 29 |
| https://mariozechner.at/posts/2026-05-30-shitty-robot/ | 4049 | 40 |
| https://martinfowler.com/articles/black-box-to-blueprint.html | 3274 | 32 |
| https://martinfowler.com/articles/gen-ai-patterns/ | 8049 | 79 |
| https://martinfowler.com/bliki/TestDrivenDevelopment.html | 396 | 4 |
| https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization | 4312 | 43 |
| https://newsletter.kentbeck.com/p/canon-tdd | 1208 | 12 |
| https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy | 2618 | 26 |
| https://ollama.com/library/clef | 3407 | 34 |
| https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ | 3934 | 39 |
| https://openai.com/business/guides-and-resources/how-openai-uses-codex/ | 1547 | 16 |
| https://openai.com/index/harness-engineering/ | 2970 | 29 |
| https://openai.github.io/openai-agents-python/handoffs/ | 1864 | 19 |
| https://openspec.dev/ | 354 | 4 |
| https://openspec.dev/docs/quickstart | 1272 | 13 |
| https://openspec.dev/docs/schemas/spec-driven | 3088 | 31 |
| https://owasp.org/projects/asvs | 221 | 3 |
| https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5 | 2560 | 25 |
| https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 | 1760 | 18 |
| https://playwright.dev/docs/locators | 3270 | 32 |
| https://playwright.dev/docs/test-assertions | 1885 | 19 |
| https://scrumguides.org/scrum-guide.html | 3958 | 39 |
| https://simonwillison.net/2026/Oct/9/built-using-my-voice/ | 1479 | 15 |
| https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/ | 4680 | 46 |
| https://storybook.js.org/docs/writing-docs | 160 | 2 |
| https://storybook.js.org/docs/writing-stories | 1866 | 19 |
| https://storybook.js.org/docs/writing-stories/args | 2210 | 22 |
| https://storybook.js.org/docs/writing-tests/accessibility-testing | 2820 | 28 |
| https://storybook.js.org/docs/writing-tests/interaction-testing | 3020 | 30 |
| https://storybook.js.org/docs/writing-tests/visual-testing | 882 | 9 |
| https://support.google.com/gemini/answer/15236321?hl=en | 192 | 2 |
| https://support.google.com/youtube/answer/15447836?hl=de | 367 | 3 |
| https://top10.owasp.org/2025/ | 176 | 2 |
| https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/ | 1001 | 10 |
| https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/ | 845 | 9 |
| https://top10.owasp.org/2025/A05_2025-Injection/ | 1186 | 12 |
| https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=958388 | 23098 | 226 |
| https://typesafe.ai/blog/introducing-system-one-models-and-jev | 2125 | 21 |
| https://www.anthropic.com/engineering/building-effective-agents | 2688 | 27 |
| https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | 5889 | 58 |
| https://www.anthropic.com/engineering/multi-agent-research-system | 3766 | 37 |
| https://www.anthropic.com/research/agentic-misalignment | 7920 | 78 |
| https://www.anthropic.com/research/building-effective-agents | 2688 | 27 |
| https://www.anthropic.com/research/redesigning-source-control | 3785 | 37 |
| https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models | 161 | 2 |
| https://www.archunit.org/userguide/html/000_Index.html | 11693 | 115 |
| https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf | 11346 | 111 |
| https://www.dsebastien.net/jetbrains-context/ | 594 | 6 |
| https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works | 1640 | 16 |
| https://www.gov.uk/service-manual/agile-delivery/writing-user-stories | 662 | 7 |
| https://www.gov.uk/service-manual/measuring-success/measuring-service-benefits | 1955 | 20 |
| https://www.heise.de/news/Die-Lehren-aus-dem-C2PA-Debakel-Fotonews-der-Woche-39-2025-10672872.html | 1001 | 8 |
| https://www.ibm.com/think/topics/agent-gateway | 1941 | 19 |
| https://www.infoq.com/news/2026/08/mcp-stateless-gateway/ | 1226 | 12 |
| https://www.infoq.com/news/2026/10/ai-spec-driven-delivery/ | 676 | 7 |
| https://www.jetbrains.com/help/air/air-context.html | 645 | 7 |
| https://www.jetbrains.com/help/idea/mcp-server.html | 10371 | 102 |
| https://www.martinfowler.com/articles/archaeologist-copilot.html | 5530 | 54 |
| https://www.testmuai.com/blog/build-trustworthy-ai-agents/ | 3293 | 33 |
| https://www.typescriptlang.org/docs/handbook/2/modules.html | 1669 | 17 |

## Datumsrecherche nach Nutzerergänzung

Bei drei Substack-Artikeln unterscheiden sich JSON-LD-`dateModified` und `article:modified_time`; verwendet wird jeweils die spätere explizite Änderungsangabe. Ob diese Änderung fachlich relevant war, ist nicht bekannt. Die widersprüchliche Einreichungsdatierung von arXiv 2611.18571 wird trotz erneuten Abgleichs nicht als belastbares Datum übernommen. Bei nur bekanntem Monat wird `YYYY-MM` gespeichert (Oracle-PDF), ohne einen Tag zu behaupten.

Geprüft am 07.12.2026: 352 unterschiedliche bisher undatierte Quellen (188 Texte, 164 Videos). Metadaten (JSON-LD/meta), sichtbare Artikelköpfe und Änderungsvermerke sowie bei GitHub beziehungsweise verknüpften Edit-Dateien die öffentliche Dateihistorie geprüft. Alle 164 Videos haben ein belegtes Upload-/Veröffentlichungsdatum. Bei Texten Änderung vor Veröffentlichung bevorzugt. Dateicommit bedeutet letzte bekannte Dateiänderung; deren fachliche Relevanz ist nicht durchgängig bekannt. HTTP-Builddaten, Copyrightjahre, empfohlene andere Artikel und der eigene Prüftag wurden nicht übernommen. DDD-PDF: nur Copyrightjahr und Dateiname erlauben keine belastbare Monatsdatierung; daher ausgelassen. Monatspräzision beim Oracle-PDF bleibt erhalten, ohne einen Tag zu erfinden. Bestehende 80 Podcastdaten bleiben unverändert.

Ergebnis: 273 zusätzliche unterschiedliche Quellen datiert (295 Verweise); 79 ohne belastbares Datum und auf Nutzerwunsch ohne Datumsanzeige. Annahmen zu Verständniszeiten bleiben ausschließlich redaktionell dokumentiert.

| Quelle | Datum | Art / Nachweis |
| --- | --- | --- |
| https://a2a-protocol.org/latest/topics/a2a-and-mcp/ | — | : Keine belastbare Datumsangabe |
| https://a2a-protocol.org/latest/topics/life-of-a-task/ | — | : Keine belastbare Datumsangabe |
| https://addyosmani.com/blog/agentic-code-review/ | 2026-06-15 | updatedAt: JSON-LD BlogPosting dateModified |
| https://addyosmani.com/blog/loop-engineering/ | 2026-06-07 | updatedAt: JSON-LD BlogPosting dateModified |
| https://adk.dev/evaluate/ | — | : Keine belastbare Datumsangabe |
| https://agentclientprotocol.com/protocol/v1/overview | 2026-11-20 | updatedAt: JSON-LD WebPage dateModified |
| https://agents.md/ | — | : Keine belastbare Datumsangabe |
| https://agentskills.io/home | 2026-08-09 | updatedAt: JSON-LD WebPage dateModified |
| https://ai.google.dev/gemini-api/docs/changelog | — | : Keine belastbare Datumsangabe |
| https://ai.google.dev/gemini-api/docs/deprecations | — | : Keine belastbare Datumsangabe |
| https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ | 2026-06-18 | updatedAt: meta og:updated_time |
| https://alistairmavin.com/ears/ | — | : Keine belastbare Datumsangabe |
| https://arxiv.org/abs/2310.17623 | 2023-11-24 | updatedAt: arXiv last revised, Version 2 |
| https://arxiv.org/abs/2406.18665 | 2025-02-23 | updatedAt: arXiv last revised, Version 4 |
| https://arxiv.org/abs/2611.18571 | — | Widersprüchliche Einreichungsdatierung zur arXiv-Kennung; nicht übernommen |
| https://best.openssf.org/Concise-Guide-for-Evaluating-Open-Source-Software.html | 2025-03-28 | publishedAt: Datierte Autorenzeile der Arbeitsgruppe |
| https://blog.fsck.com/2026/10/09/what-a-year/ | 2026-10-09 | publishedAt: Sichtbares Artikeldatum |
| https://blog.jetbrains.com/junie/2026/06/junie-coding-agent-out-of-beta/ | 2026-09-17 | updatedAt: meta og:updated_time |
| https://blog.modelcontextprotocol.io/posts/2026-07-28/ | 2026-07-28 | updatedAt: JSON-LD BlogPosting dateModified |
| https://boristane.com/blog/how-i-use-claude-code/ | 2026-02-11 | publishedAt: JSON-LD Article datePublished |
| https://c2pa.org/faqs/ | 2025-09-02 | updatedAt: JSON-LD WebPage dateModified |
| https://charity.wtf/p/ai-demands-more-engineering-discipline | 2026-06-24 | updatedAt: meta article:modified_time |
| https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html | — | : Keine belastbare Datumsangabe |
| https://code.claude.com/docs/en/hooks-guide | 2026-12-04 | updatedAt: JSON-LD WebPage dateModified |
| https://code.claude.com/docs/en/overview | 2026-12-03 | updatedAt: JSON-LD WebPage dateModified |
| https://code.visualstudio.com/docs/agent-customization/custom-instructions | — | : Keine belastbare Datumsangabe |
| https://dev.java/learn/organizing/modules/ | — | : Keine belastbare Datumsangabe |
| https://dev.java/learn/organizing/modules/intro/ | 2021-09-14 | updatedAt: Sichtbare Angabe Last update |
| https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides | 2026-09-17 | updatedAt: MDN This page was last modified |
| https://developers.openai.com/api/docs/guides/agent-builder-safety | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agent-evals | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agents-api/architecture | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agents-api/environments/security | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agents-api/environments/self-hosted | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agents-api/overview | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agents-api/sessions | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agents-api/tools/mcp | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/agents/guardrails-approvals | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/api/docs/guides/evaluation-best-practices | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/blog/eval-skills | 2026-01-22 | publishedAt: Datum am Artikelkopf |
| https://developers.openai.com/blog/mastering-codex-remote-for-engineering | 2026-06-23 | publishedAt: Datum am Artikelkopf |
| https://developers.openai.com/blog/production-monitoring-with-codex | 2026-11-24 | publishedAt: Datum am Artikelkopf |
| https://developers.openai.com/plugins/build/skills | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/plugins/concepts/skills | — | : Keine belastbare Datumsangabe |
| https://developers.openai.com/plugins/guides/security-privacy | — | : Keine belastbare Datumsangabe |
| https://diataxis.fr/ | — | : Keine belastbare Datumsangabe |
| https://diataxis.fr/explanation/ | — | : Keine belastbare Datumsangabe |
| https://diataxis.fr/how-to-guides/ | — | : Keine belastbare Datumsangabe |
| https://diataxis.fr/map/ | — | : Keine belastbare Datumsangabe |
| https://diataxis.fr/reference/ | — | : Keine belastbare Datumsangabe |
| https://diataxis.fr/tutorials/ | — | : Keine belastbare Datumsangabe |
| https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act | 2026-07-24 | updatedAt: Sichtbare Angabe Last update |
| https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai | 2026-11-27 | updatedAt: Sichtbare Angabe Last update |
| https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-review | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/concepts/agents/code-review | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/concepts/agents/copilot-cli/context-management | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/research-plan-iterate | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/custom-agents | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/reference/custom-agents-configuration | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/tutorials/cloud-agent/improve-a-project | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/tutorials/optimize-ai-usage | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/copilot/tutorials/review-ai-generated-code | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/pull-requests/reference/status-checks | — | : Keine belastbare Datumsangabe |
| https://docs.github.com/en/rest/authentication/keeping-your-api-credentials-secure | — | : Keine belastbare Datumsangabe |
| https://docs.langchain.com/oss/python/langgraph/overview | 2026-12-02 | updatedAt: JSON-LD WebPage dateModified |
| https://docs.langchain.com/oss/python/langgraph/persistence | 2026-11-12 | updatedAt: JSON-LD WebPage dateModified |
| https://docs.langchain4j.dev/integrations/frameworks/quarkus/ | 2024-02-23 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.langchain4j.dev/intro/ | 2026-12-01 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.openrewrite.org/recipes/java/spring/boot3/upgradespringboot_3_5-community-edition | — | : Keine belastbare Datumsangabe |
| https://docs.openrewrite.org/running-recipes/getting-started | 2024-02-13 | publishedAt: JSON-LD VideoObject uploadDate |
| https://docs.oracle.com/en/java/javase/26/docs/specs/javadoc/doc-comment-spec.html | 2026-03-16 | updatedAt: JSON-LD WebPage dateModified |
| https://docs.oracle.com/en/java/javase/26/docs/specs/man/javadoc.html | 2026-03-16 | updatedAt: JSON-LD WebPage dateModified |
| https://docs.oracle.com/en/java/javase/26/javadoc/javadoc-guide.pdf | 2026-03 | publishedAt: PDF-Titelseite: March 2026, kein Tag behauptet |
| https://docs.spring.io/spring-ai/reference/api/chat-memory.html | 2026-11-11 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-ai/reference/api/chatclient.html | 2026-11-12 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-ai/reference/api/mcp/mcp-overview.html | 2026-11-15 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html | 2026-11-02 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-ai/reference/api/structured-output/converters.html | 2026-06-23 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-ai/reference/api/tools.html | 2026-11-11 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-ai/reference/observability/index.html | 2026-11-11 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-ai/reference/upgrade-notes.html | 2026-11-15 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://docs.spring.io/spring-boot/3.5/reference/index.html | 2024-06-06 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://genai.owasp.org/llm-top-10/ | — | : Keine belastbare Datumsangabe |
| https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | 2025-04-17 | updatedAt: JSON-LD WebPage dateModified |
| https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/ | 2025-05-05 | updatedAt: JSON-LD WebPage dateModified |
| https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ | 2025-05-05 | updatedAt: JSON-LD WebPage dateModified |
| https://ghuntley.com/agency/ | 2026-10-22 | updatedAt: JSON-LD Article dateModified |
| https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging | — | : Keine belastbare Datumsangabe |
| https://git-scm.com/docs/git-commit | 2026-06-29 | updatedAt: Handbuchhistorie: letzte Version mit Seitenänderung 2.55.0 |
| https://git-scm.com/docs/git-worktree | 2026-09-28 | updatedAt: Handbuchhistorie: letzte Version mit Seitenänderung 2.56.0 |
| https://github.com/DeusData/codebase-memory-mcp | 2026-12-05 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/DietrichGebert/ponytail | 2026-11-21 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/Fission-AI/OpenSpec/blob/main/docs/cli.md | 2026-10-22 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/JuliusBrussee/caveman | 2026-11-30 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/NousResearch/hermes-agent | 2026-11-06 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/OWASP/ASVS/blob/master/5.0/en/0x03-What-is-the-ASVS.md | 2026-02-11 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/OWASP/ASVS/blob/master/5.0/en/0x04-Assessment_and_Certification.md | 2025-06-03 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/OWASP/ASVS/blob/master/5.0/en/0x05-For-Users-Of-4.0.md | 2026-12-01 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/OWASP/ASVS/blob/master/README.md | 2026-12-02 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/QwenLM/Qwen3 | 2026-01-09 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md | 2026-11-23 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/alibaba/spring-ai-alibaba | 2026-11-29 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/anthropics/claude-code-playground | 2026-10-01 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/bionic-gpt/bionic-gpt | 2026-10-06 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/github/spec-kit/blob/main/docs/index.md | 2026-11-05 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/github/spec-kit/blob/main/newsletters/2026-June.md | 2026-11-03 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/googleapis/java-genai | 2026-12-03 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/headroomlabs-ai/headroom | 2026-12-04 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/mattpocock/skills | 2026-10-08 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/mattpocock/skills/releases/tag/v1.3.1 | 2026-10-04 | publishedAt: GitHub release published_at |
| https://github.com/modelcontextprotocol/java-sdk/releases/tag/v2.2.0 | 2026-11-16 | publishedAt: GitHub release published_at |
| https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md | 2026-11-18 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/openrewrite/rewrite-spring/blob/main/src/main/resources/META-INF/rewrite/spring-boot-40.yml | 2026-10-24 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/rtk-ai/rtk | 2026-11-22 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/upstash/context7 | 2026-11-06 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://github.com/upstash/context7/blob/master/docs/api-guide.mdx | 2026-11-27 | updatedAt: GitHub letzter Commit der verlinkten Datei/README |
| https://hamel.dev/blog/posts/evals-faq/index.html | 2026-09-21 | updatedAt: JSON-LD BlogPosting dateModified |
| https://help.penpot.app/user-guide/design-systems/components/ | 2025-10-28 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://help.penpot.app/user-guide/design-systems/variants/ | 2026-11-12 | updatedAt: Letzter Commit der über Edit-Link verknüpften Quelldatei |
| https://kiro.dev/docs/getting-started/first-project/ | 2026-11-15 | updatedAt: JSON-LD TechArticle dateModified |
| https://kiro.dev/docs/specs/ | 2026-11-15 | updatedAt: JSON-LD TechArticle dateModified |
| https://learn.chatgpt.com/docs/dots | — | : Keine belastbare Datumsangabe |
| https://lucumr.pocoo.org/2026/10/6/codemode/ | 2026-10-06 | publishedAt: JSON-LD BlogPosting datePublished |
| https://mariozechner.at/posts/2026-05-30-shitty-robot/ | 2026-05-30 | publishedAt: Sichtbares Artikeldatum |
| https://martinfowler.com/articles/black-box-to-blueprint.html | 2025-08-28 | publishedAt: Sichtbares Artikeldatum |
| https://martinfowler.com/articles/gen-ai-patterns/ | 2025-02-25 | publishedAt: Sichtbares Artikeldatum |
| https://martinfowler.com/bliki/TestDrivenDevelopment.html | 2023-12-11 | publishedAt: Sichtbares Artikeldatum |
| https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization | 2026-11-09 | updatedAt: JSON-LD WebPage dateModified |
| https://newsletter.kentbeck.com/p/canon-tdd | 2026-06-04 | updatedAt: meta article:modified_time |
| https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy | 2026-07-20 | updatedAt: meta article:modified_time |
| https://ollama.com/library/clef | — | : Keine belastbare Datumsangabe |
| https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ | 2026-01-15 | publishedAt: Datum am Artikelkopf, nicht Empfehlungen |
| https://openai.com/business/guides-and-resources/how-openai-uses-codex/ | 2026-01-14 | publishedAt: Datum am Artikelkopf, nicht Empfehlungen |
| https://openai.com/index/harness-engineering/ | 2026-02-11 | publishedAt: Datum am Artikelkopf, nicht Empfehlungen |
| https://openai.github.io/openai-agents-python/handoffs/ | — | : Keine belastbare Datumsangabe |
| https://openspec.dev/ | — | : Keine belastbare Datumsangabe |
| https://openspec.dev/docs/quickstart | — | : Keine belastbare Datumsangabe |
| https://openspec.dev/docs/schemas/spec-driven | — | : Keine belastbare Datumsangabe |
| https://owasp.org/projects/asvs | — | : Keine belastbare Datumsangabe |
| https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5 | — | : Keine belastbare Datumsangabe |
| https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 | — | : Keine belastbare Datumsangabe |
| https://playwright.dev/docs/locators | — | : Keine belastbare Datumsangabe |
| https://playwright.dev/docs/test-assertions | — | : Keine belastbare Datumsangabe |
| https://scrumguides.org/scrum-guide.html | — | : Keine belastbare Datumsangabe |
| https://simonwillison.net/2026/Oct/9/built-using-my-voice/ | 2026-10-09 | publishedAt: Sichtbares Artikeldatum |
| https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/ | 2026-11-20 | publishedAt: Datum im Artikelkopf und URL |
| https://storybook.js.org/docs/writing-docs | — | : Keine belastbare Datumsangabe |
| https://storybook.js.org/docs/writing-stories | — | : Keine belastbare Datumsangabe |
| https://storybook.js.org/docs/writing-stories/args | — | : Keine belastbare Datumsangabe |
| https://storybook.js.org/docs/writing-tests/accessibility-testing | — | : Keine belastbare Datumsangabe |
| https://storybook.js.org/docs/writing-tests/interaction-testing | — | : Keine belastbare Datumsangabe |
| https://storybook.js.org/docs/writing-tests/visual-testing | — | : Keine belastbare Datumsangabe |
| https://support.google.com/gemini/answer/15236321?hl=en | — | : Keine belastbare Datumsangabe |
| https://support.google.com/youtube/answer/15447836?hl=de | — | : Keine belastbare Datumsangabe |
| https://top10.owasp.org/2025/ | — | : Keine belastbare Datumsangabe |
| https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/ | — | : Keine belastbare Datumsangabe |
| https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/ | — | : Keine belastbare Datumsangabe |
| https://top10.owasp.org/2025/A05_2025-Injection/ | — | : Keine belastbare Datumsangabe |
| https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=958388 | 2024-07-26 | publishedAt: NIST-Publikationsdatensatz: Published July 26 2024 |
| https://typesafe.ai/blog/introducing-system-one-models-and-jev | — | : Keine belastbare Datumsangabe |
| https://www.anthropic.com/engineering/building-effective-agents | 2026-10-09 | updatedAt: JSON-LD Article dateModified |
| https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | 2026-10-18 | updatedAt: JSON-LD Article dateModified |
| https://www.anthropic.com/engineering/multi-agent-research-system | 2026-10-09 | updatedAt: JSON-LD Article dateModified |
| https://www.anthropic.com/research/agentic-misalignment | 2026-10-08 | updatedAt: JSON-LD Article dateModified |
| https://www.anthropic.com/research/building-effective-agents | 2026-10-09 | updatedAt: JSON-LD Article dateModified |
| https://www.anthropic.com/research/redesigning-source-control | 2026-10-20 | updatedAt: JSON-LD Article dateModified |
| https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models | 2026-09-28 | updatedAt: JSON-LD Article dateModified |
| https://www.archunit.org/userguide/html/000_Index.html | — | : Keine belastbare Datumsangabe |
| https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf | — | : Keine belastbare Datumsangabe |
| https://www.dsebastien.net/jetbrains-context/ | 2026-11-27 | updatedAt: JSON-LD Article dateModified |
| https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works | 2021-06-21 | updatedAt: JSON-LD Article dateModified |
| https://www.gov.uk/service-manual/agile-delivery/writing-user-stories | 2016-05-23 | updatedAt: JSON-LD Article dateModified |
| https://www.gov.uk/service-manual/measuring-success/measuring-service-benefits | 2018-06-20 | updatedAt: JSON-LD Article dateModified |
| https://www.heise.de/news/Die-Lehren-aus-dem-C2PA-Debakel-Fotonews-der-Woche-39-2025-10672872.html | 2025-09-27 | updatedAt: JSON-LD NewsArticle dateModified |
| https://www.ibm.com/think/topics/agent-gateway | 2026-07-29 | updatedAt: JSON-LD WebPage dateModified |
| https://www.infoq.com/news/2026/08/mcp-stateless-gateway/ | 2026-08-12 | updatedAt: JSON-LD NewsArticle dateModified |
| https://www.infoq.com/news/2026/10/ai-spec-driven-delivery/ | 2026-10-05 | updatedAt: JSON-LD NewsArticle dateModified |
| https://www.jetbrains.com/help/air/air-context.html | — | : Keine belastbare Datumsangabe |
| https://www.jetbrains.com/help/idea/mcp-server.html | — | : Keine belastbare Datumsangabe |
| https://www.martinfowler.com/articles/archaeologist-copilot.html | 2026-07-16 | publishedAt: Sichtbares Artikeldatum |
| https://www.testmuai.com/blog/build-trustworthy-ai-agents/ | 2026-10-29 | updatedAt: JSON-LD Article dateModified |
| https://www.typescriptlang.org/docs/handbook/2/modules.html | 2026-12-04 | updatedAt: Sichtbare Angabe Last updated |
| https://www.youtube.com/watch?v=-4FpUpePvFM | 2023-10-20 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=-ls0D-rtET4 | 2025-04-21 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=-qwEBmCo2f8 | 2026-05-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=-ttJuqi8Rho | 2025-04-07 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=005JLRt3gXI | 2026-04-15 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=0g_ApRmfOjs | 2026-08-23 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=14C0E6pwBIQ | 2026-06-14 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=16xT6BYoVr4 | 2022-04-13 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=1GVBRhDI5No | 2025-05-30 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=1QNrxuUu5CU | 2026-03-13 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=1VxkHP8vfGg | 2025-02-13 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=2cEKEEJraDk | 2022-03-21 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=2lTFI6FAqhk | 2025-11-05 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=2q5PdGdlL8Y | 2022-06-13 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=3BHcuLZhZgM | 2026-08-22 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=3GuP8gdE2Fk | 2026-08-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=3KP5YiKLkeo | 2022-08-31 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=3puIavsZfAk | 2021-07-17 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=3wPZGfSiWYw | 2022-09-14 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=4Vg2aVtrX8k | 2026-06-18 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=4u64WEuQHYE | 2025-04-30 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=50mhP1SBTis | 2024-03-22 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=5RB7RJ-d7Zk | 2026-03-06 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=5ZA1lTxTH3c | 2026-01-10 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=5kAJ7CA7ZB4 | 2026-07-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=5zUK_UB5HtY | 2026-07-03 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=63nQ9qC3Tck | 2023-04-11 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=6LGL64AwEEY | 2025-10-20 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=6PuLzd5rvAc | 2020-02-05 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=6w88NVf2_lY | 2026-01-19 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=71nLhdZuMk0 | 2021-03-10 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=7IoXciSucw4 | 2023-10-14 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=7_F2rGhK0iE | 2025-12-12 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=89tplxrXJTU | 2022-01-16 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=8SPVfacnFvM | 2025-04-20 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=8ex-HOTYOmM | 2025-10-23 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=9RiTjWRT8kA | 2025-07-25 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=9iS-YYLIXiw | 2026-03-17 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=ALXRvWs4wTg | 2026-03-24 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Ag6Ly61Mc3E | 2026-02-07 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=As2xy_cSx00 | 2026-03-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=AvAIFq4fLPw | 2024-05-01 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=BNBDkIJxDm0 | 2021-05-19 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=BQrohJ3PT7I | 2026-03-16 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=BnP2vls88fw | 2025-03-21 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=BqekRTA6VCs | 2025-04-15 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=CT1FkZyceQY | 2021-07-26 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=DAVJ1OGNi4o | 2021-03-01 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=FAykZTP4Aa4 | 2020-12-24 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=FDVdLrloFOw | 2026-02-17 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=Fey75aFEm7w | 2022-11-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=IJipWGrElhE | 2025-04-21 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=J5KTpq7hVn4 | 2026-03-18 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=JDX-ljnaW2A | 2025-10-04 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=KEK_WcSTiuE | 2025-09-09 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=KP0U3I-f9-Y | 2022-08-10 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=LGY1jPUso5I | 2021-07-19 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Lg-meK5IU8Q | 2026-04-20 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=Lgi2d2ft7ok | 2020-11-10 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=LyfG7SGRiZA | 2025-07-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=M1j_uRqKMKI | 2026-08-28 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=MAZUI4jGlU8 | 2026-04-09 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=MGX-JfMl9-Y | 2017-10-03 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=MvRbBamMZm0 | 2021-06-20 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=N3Yo43uZotE | 2026-03-24 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=NH0plIdqDMk | 2026-03-22 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=NlNuoH5PPl4 | 2025-10-04 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=ORggQtJBw8w | 2025-01-29 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=P4EwAIflyq8 | 2026-08-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=P_6eDL1aqtA&t=411s | 2023-04-13 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Po3oo1foAVQ | 2026-03-11 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Pve8B9RDa1o | 2024-05-06 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Qx0fCqpkBus | 2026-08-11 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=R1KSXSd_lmk | 2026-01-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=SHSpUsVmDLA | 2026-03-20 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=SxQZb51WJY0 | 2026-01-11 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=TaMLUf3gISo | 2022-04-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Tk4y63IsA4s | 2026-01-20 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Tl9PV3Kso_k | 2020-05-01 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Tud9HLTk8hg | 2025-10-06 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=U7gu7vT0ib0 | 2026-07-24 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=UFCKZ6RjUv4 | 2025-08-17 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=UPrnl4gBmhc | 2020-11-28 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=UiU6khrBuV8 | 2024-01-03 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=UmZytjgs2eo | 2026-07-19 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=UtSSMs6ObqY | 2025-01-13 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=VNCwMVAo2tg | 2026-09-09 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=Vf_0QpLsFRs | 2026-03-03 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=WNx-s-RxVxk | 2026-01-15 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=WTr6mHTw5cM | 2025-04-03 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=WqvCJLpwExY | 2023-11-17 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=X0UI0O8YzJM | 2026-09-14 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=Xr2MjfirjqA | 2026-09-15 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=YHPMs252Opc | 2026-07-18 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=Z0FWfVsRheE | 2021-06-02 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=ZEpIYARW6Us | 2025-10-07 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=_3Wgx1FabIo | 2021-08-18 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=_Fo9hfgTlMw | 2026-03-15 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=_LZJ-OiPzV0 | 2026-07-04 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=aGwYtUzMQUk | 2021-09-30 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=b35FvjoUqUs | 2021-01-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=bNRhppHct54 | 2026-08-02 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=buEKMi4tAew | 2025-11-23 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=c57vAe-mMLo | 2026-08-31 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=cdvNTmDIvec | 2024-07-04 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=cfqtFvWOfg0 | 2023-04-20 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=cmEJ-5zYKHA | 2026-03-10 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=dMSZ0WcK1oI | 2026-01-29 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=dPhyDkU-0zA | 2025-09-13 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=dcuzwCHI940 | 2022-09-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=dtAJ2dOd3ko | 2026-05-21 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=e11z1kyLzDM | 2025-05-01 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=e4R6AZHpAD8 | 2024-03-15 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=eMU_hninZAs | 2020-03-18 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=ee-jtLAmGnI | 2022-01-18 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=ef0lUToWxI8 | 2023-03-21 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=fOxC44g8vig | 2025-11-26 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=fgIbgHMwtWg | 2026-09-22 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=fsVX9OfkFi0 | 2025-09-23 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=gxVZ_1tuuq4 | 2026-09-14 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=hEWU2OMtNnw | 2024-10-16 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=hYNOFle3zic | 2022-09-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=hcT2yZRxRvg | 2022-12-20 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=heIVLnVXfmk | 2020-03-14 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=i96JY0zzEZg | 2026-09-13 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=jrHRe9lSqqA | 2024-05-30 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=kLLsVT_53bw | 2022-12-12 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=kZ-zzHVUrO4 | 2025-10-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=kaIz0X_YByE | 2026-03-04 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=kyJ1vd7yEPc | 2026-09-27 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=kyu2L-4zeWg&t=152s | 2024-11-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=muLPOvIEtaw | 2024-02-05 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=n9OiWOeyU-E&t=600s | 2025-12-22 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=ncNG21JfYws | 2026-08-23 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=oQgAytGUXLc | 2026-02-15 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=pGce9T4E5Yw | 2025-06-19 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=pWfffdV0VUY | 2014-06-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=pa8C449yhCg | 2022-09-26 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=q26147zlcMU | 2022-04-15 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=qQZENQkraT4 | 2026-07-10 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=qYNs80FKIVc | 2026-08-10 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=qzvfKXynk-I | 2026-02-19 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=raPTOBUpc3M | 2026-02-20 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=rssg--FP1AE | 2017-11-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=sGmhaizFcEA | 2024-07-16 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=sMVESy4jHLg | 2025-09-04 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=sNHZjpXlZl8 | 2024-07-02 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=sPQfn_nGr30 | 2026-02-06 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=sWH0T4Zez6I | 2025-12-15 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=soFWS8NBcSU | 2026-03-23 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=t4vKPhjcMZg | 2017-08-05 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=uFcXrWT4f80 | 2023-08-27 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=uj3PlPDAlHU | 2024-07-09 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=vD0E3EUb8-8 | 2025-08-18 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=vq70qWphRfk | 2026-09-08 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=wczuwg9EZdg | 2026-06-17 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=xHJ0_Vm7lK8 | 2026-02-14 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=xJQuF02NAK8 | 2026-05-17 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=yQgCmMBNle4 | 2024-02-04 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=yS0rEzcXfm4 | 2026-05-26 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=z6MWGIa-bos | 2026-09-03 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=zFJdQYn9u_8 | 2019-02-17 | publishedAt: JSON-LD VideoObject uploadDate |
| https://www.youtube.com/watch?v=zH0mn7gktsQ | 2025-06-17 | publishedAt: meta datepublished |
| https://www.youtube.com/watch?v=zzh7cRpTNS4 | 2020-05-17 | publishedAt: meta datepublished |
