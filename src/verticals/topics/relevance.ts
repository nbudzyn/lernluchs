export const relevanceCategories = {
  foundation: "Grundlagenwissen",
  established: "Bewährt",
  rising: "Im Aufwind",
  experimental: "Experimentell",
  declining: "Verliert an Bedeutung",
  open: "Noch offen",
} as const;

export type RelevanceCategory = keyof typeof relevanceCategories;
export type RelevanceAssessment = {
  technique: string;
  context: string;
  category: RelevanceCategory;
  reason: string;
  evidence: readonly string[];
  checkedAt: string;
};

// Eine ID bezeichnet genau eine Technik in einem Einsatzkontext.
// Quellen verweisen explizit darauf; Medium, Herkunft und Alter gehen nicht ein.
export const relevanceAssessments: Readonly<
  Record<string, RelevanceAssessment>
> = {
  "human-ai-responsibility": {
    technique: "Mensch und KI: Verantwortung bleibt menschlich",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Mensch und KI: Verantwortung bleibt menschlich.",
    category: "foundation",
    reason:
      "Zuerst lernen: Verantwortung, Zuständigkeiten und menschliche Kontrolle gelten auch mit leistungsfähigeren Agenten. NIST verankert diese Aufgaben im gesamten KI-Lebenszyklus. Das ist Risikomanagement, keine Zusage über Produktivitätsgewinne.",
    evidence: ["https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"],
    checkedAt: "2026-12-06",
  },
  "problem-understanding-and-change-boundaries": {
    technique: "Problem, Ziel und Änderungsumfang klären",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Problem, Ziel und Änderungsumfang klären.",
    category: "foundation",
    reason:
      "Zuerst lernen: Problem, Nutzerbedarf, Grenzen und Erfolg vor dem Coding klären. Der GOV.UK-Leitfaden beschreibt dieses Vorgehen unabhängig vom Werkzeug. Bei kleinen Änderungen genügt eine entsprechend kurze Klärung.",
    evidence: [
      "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works",
    ],
    checkedAt: "2026-12-06",
  },
  "domain-language-and-complexity": {
    technique: "Fachsprache und Bounded Contexts",
    context:
      "Fachmodelle in Java-/Webprojekten gemeinsam verstehen und voneinander abgrenzen.",
    category: "foundation",
    reason:
      "Eine gemeinsame Fachsprache und explizite Modellgrenzen bleiben unabhängig vom Coding-Werkzeug nützlich.",
    evidence: ["https://www.martinfowler.com/bliki/BoundedContext.html"],
    checkedAt: "2026-12-06",
  },
  "design-and-legacy-specification": {
    technique:
      "Verhalten von Legacy-Code ermitteln und die Neuentwicklung verlässlich testen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Verhalten von Legacy-Code ermitteln und die Neuentwicklung verlässlich testen.",
    category: "foundation",
    reason:
      "Bei Bestandssoftware früh lernen: Charakterisierungstests halten beobachtetes Verhalten vor Änderungen fest. Feathers erläutert die Methode aus seiner Legacy-Praxis. Bestehendes Verhalten ist dabei nicht automatisch fachlich richtig; neue Anforderungen brauchen eigene Abnahmekriterien.",
    evidence: [
      "https://www.infoq.com/podcasts/working-effectively-legacy-code/",
    ],
    checkedAt: "2026-12-06",
  },
  "standards-and-constraint-rationale": {
    technique: "Relevante Standards und Einschränkungen begründen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Relevante Standards und Einschränkungen begründen.",
    category: "foundation",
    reason:
      "Früh lernen: Wichtige Architekturentscheidungen mit Kontext, Alternativen und Folgen begründen. ADRs bewahren dieses Wissen auch bei Agentenwechseln. AWS beschreibt den Prozess; dokumentiert werden bedeutsame Entscheidungen, nicht jeder Implementierungsschritt.",
    evidence: [
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html",
    ],
    checkedAt: "2026-12-06",
  },
  "archunit:standards-and-constraint-rationale": {
    technique: "ArchUnit",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Relevante Standards und Einschränkungen begründen.",
    category: "established",
    reason:
      "Bei Java-Projekten mit Architekturregeln lernen: ArchUnit macht Abhängigkeits- und Paketregeln ausführbar. Spring Modulith integriert solche Prüfungen; Thoughtworks dokumentiert praktische Erprobung. Das Werkzeug prüft formulierte Regeln, nicht die fachliche Güte jeder Architekturentscheidung.",
    evidence: [
      "https://docs.spring.io/spring-modulith/reference/verification.html",
      "https://www.thoughtworks.com/radar/tools/archunit",
      "https://www.archunit.org/news",
    ],
    checkedAt: "2026-12-06",
  },
  "llm-fallibility-and-counterchecks": {
    technique: "Plausible KI-Antworten mit Gegenbelegen prüfen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Plausible KI-Antworten mit Gegenbelegen prüfen.",
    category: "foundation",
    reason:
      "Zuerst lernen: Plausible Antworten durch Tests und unabhängige Belege prüfen. NIST beschreibt Konfabulation und Automatisierungsbias als Risiken generativer KI. Ein zweiter Agent allein ersetzt keine unabhängige Prüfung.",
    evidence: ["https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"],
    checkedAt: "2026-12-06",
  },
  "project-documentation-and-checklists": {
    technique:
      "Projektwissen und Definition of Done zielgerichtet dokumentieren",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Projektwissen und Definition of Done zielgerichtet dokumentieren.",
    category: "foundation",
    reason:
      "Früh lernen: Relevantes Projektwissen und überprüfbare Fertigkriterien knapp festhalten. Die Definition of Done macht Qualitätsanforderungen gemeinsam prüfbar. Umfangreiche automatisch erzeugte Dokumentation ist dagegen kein Selbstzweck.",
    evidence: ["https://scrumguides.org/scrum-guide.html"],
    checkedAt: "2026-12-06",
  },
  "open-knowledge-format": {
    technique: "Open Knowledge Format",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Langlebiges Wissen über die Fachlichkeit mit OKF strukturieren.",
    category: "experimental",
    reason:
      "Bei dauerhaftem Agentenwissen gezielt erproben: OKF 0.3 bietet Regeln für Herkunft, Aktualität und Austausch; eine konkrete Compilerintegration ist vorhanden. Die Spezifikation ist jung. Belastbare unabhängige Langzeiterfahrung für Java-/Webteams ist damit noch nicht gezeigt.",
    evidence: [
      "https://cloud.google.com/blog/products/data-analytics/introducing-okf-v0-3",
      "https://github.com/GoogleCloudPlatform/knowledge-compiler",
    ],
    checkedAt: "2026-12-06",
  },
  "agents-md": {
    technique: "AGENTS.md: dauerhafter Kontext für Coding-Agenten",
    context:
      "KI-unterstützte Java- oder Webentwicklung: AGENTS.md: dauerhafter Kontext für Coding-Agenten.",
    category: "rising",
    reason:
      "Jetzt lernen: Gemeinsame, versionierte Agentenanweisungen werden werkzeugübergreifend unterstützt und praktisch eingesetzt. Thoughtworks führt kuratierte Teamregeln als Adopt. Halte Regeln knapp und prüfe sie regelmäßig; wachsende Anweisungsdateien können Agenten behindern.",
    evidence: [
      "https://agents.md/",
      "https://www.thoughtworks.com/radar/techniques/curated-shared-instructions-for-software-teams",
      "https://www.thoughtworks.com/radar/techniques/agent-instruction-bloat",
    ],
    checkedAt: "2026-12-06",
  },
  "ears-requirements": {
    technique: "EARS: Anforderungen präzise formulieren",
    context:
      "KI-unterstützte Java- oder Webentwicklung: EARS: Anforderungen präzise formulieren.",
    category: "foundation",
    reason:
      "Früh lernen: EARS macht Auslöser, Bedingungen und erwartetes Verhalten sprachlich explizit. Die seit 2009 dokumentierte Methode ist werkzeugunabhängig. Sie erleichtert prüfbare Anforderungen, ersetzt aber weder fachliche Klärung noch vollständige Tests.",
    evidence: ["https://alistairmavin.com/ears/"],
    checkedAt: "2026-12-06",
  },
  "research-plan-tasks": {
    technique: "Recherche, Planung und Umsetzung trennen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Recherche, Planung und Umsetzung trennen.",
    category: "foundation",
    reason:
      "Früh lernen: Erst Problem und Bestand verstehen, dann die Änderung planen und in prüfbare Schritte zerlegen. Discovery und überprüfbare Fertigkriterien stützen diese Trennung. Bei eindeutigen Kleinständerungen darf die Planung kurz bleiben.",
    evidence: [
      "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works",
      "https://scrumguides.org/scrum-guide.html",
    ],
    checkedAt: "2026-12-06",
  },
  "context-selection-and-reset": {
    technique: "Agentenkontext gezielt auswählen und neu ordnen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Agentenkontext gezielt auswählen und neu ordnen.",
    category: "established",
    reason:
      "Jetzt lernen: Relevanten Kontext gezielt laden und lange Verläufe kontrolliert verdichten. Anthropic beschreibt implementierte Verfahren, Thoughtworks deren Projekteinsatz. Verdichtung kann wichtige Details verlieren; Ergebnisse und Übergaben deshalb gezielt prüfen.",
    evidence: [
      "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
      "https://www.thoughtworks.com/radar/techniques/context-engineering",
    ],
    checkedAt: "2026-12-06",
  },
  "java-ai-applications": {
    technique: "KI-Funktionen in Java-Webanwendungen bauen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: KI-Funktionen in Java-Webanwendungen bauen.",
    category: "established",
    reason:
      "Wenn die Anwendung selbst KI-Funktionen braucht, lohnt dieser Einstieg: Java-Frameworks integrieren Modelle, Datenabruf und Werkzeuge ohne zusätzliche Python-Schicht. Mehrere nachvollziehbare Implementierungen zeigen den Nutzen. Antwortqualität, Zugriffsrechte und Fehlerbehandlung bleiben Aufgaben der Anwendung.",
    evidence: [
      "https://futurion.blog/llms-in-real-spring-projects-what-spring-ai-actually-buys-you-and-what-it-doesnt/",
      "https://www.devglan.com/spring-ai/spring-ai-rag-pipeline",
      "https://camel.apache.org/blog/2026/10/agentic-rag-apache-camel/",
    ],
    checkedAt: "2026-12-06",
  },
  "spring-ai:java-ai-applications": {
    technique: "Spring AI",
    context:
      "KI-unterstützte Java- oder Webentwicklung: KI-Funktionen in Java-Webanwendungen bauen.",
    category: "established",
    reason:
      "Für bestehende Spring-Anwendungen gezielt lernen: Unabhängige Praxisberichte zeigen den Wert gemeinsamer Modell-, RAG- und Werkzeugintegration. Einer beschreibt auch eine bewusste Entfernung aus einem Dienst. Version und Spring-Boot-Kompatibilität prüfen; neue Decision-Model-APIs sind dadurch nicht automatisch bewährt.",
    evidence: [
      "https://futurion.blog/llms-in-real-spring-projects-what-spring-ai-actually-buys-you-and-what-it-doesnt/",
      "https://www.devglan.com/spring-ai/spring-ai-rag-pipeline",
      "https://docs.spring.io/spring-ai/reference/upgrade-notes.html",
    ],
    checkedAt: "2026-12-06",
  },
  "langchain4j:java-ai-applications": {
    technique: "LangChain4j",
    context:
      "KI-unterstützte Java- oder Webentwicklung: KI-Funktionen in Java-Webanwendungen bauen.",
    category: "established",
    reason:
      "Für KI-Funktionen in Java gezielt lernen: LangChain4j ist in konkreten Java-Anwendungen und Apache-Camel-Integrationen eingesetzt. Die grundlegende Integration ist damit praktisch belegt. Agentische Erweiterungen und Fehlerfälle müssen separat geprüft werden; Defaults garantieren keine robuste Providerbehandlung.",
    evidence: [
      "https://camel.apache.org/blog/2026/10/agentic-rag-apache-camel/",
      "https://www.youtube.com/watch?v=BeWOPypQ2CY",
      "https://arxiv.org/abs/2610.25480",
    ],
    checkedAt: "2026-12-06",
  },
  "task-based-model-routing": {
    technique: "Aufgaben mit Modell-Routing an passende Modelle verteilen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Aufgaben mit Modell-Routing an passende Modelle verteilen.",
    category: "rising",
    reason:
      "Bei vielen KI-Aufrufen gezielt lernen: Routing verbindet Aufgabenqualität mit Kosten und Latenz. RouteLLM liefert Vergleichsversuche; neuere Praxisberichte und Frameworkintegration zeigen die Weiterentwicklung. Ergebnisse gelten für die geprüften Aufgaben und Modelle, nicht automatisch für den eigenen Dienst.",
    evidence: [
      "https://arxiv.org/abs/2406.18665",
      "https://www.thoughtworks.com/en-gb/insights/blog/generative-ai/when-will-the-best-model-stop-being-the-best-",
      "https://docs.spring.io/spring-ai/reference/upgrade-notes.html",
    ],
    checkedAt: "2026-12-06",
  },
  "spring-ai:task-based-model-routing": {
    technique: "Spring AI",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Aufgaben mit Modell-Routing an passende Modelle verteilen.",
    category: "open",
    reason:
      "Für konkrete Routingpläne die neue API prüfen: Spring AI 2.1 dokumentiert Decision Models und Beobachtbarkeit. Die gefundenen allgemeinen Routingstudien testen diese Implementierung nicht. Unabhängige Praxis oder passende Vergleichsversuche für diese Version fehlen in der Erhebung.",
    evidence: [
      "https://docs.spring.io/spring-ai/reference/upgrade-notes.html",
      "https://arxiv.org/abs/2406.18665",
    ],
    checkedAt: "2026-12-06",
  },
  "ai-content-provenance-and-disclosure": {
    technique:
      "KI-Inhalte mit Herkunftsnachweisen und Kennzeichnung veröffentlichen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: KI-Inhalte mit Herkunftsnachweisen und Kennzeichnung veröffentlichen.",
    category: "rising",
    reason:
      "Bei Veröffentlichung digitaler Medien gezielt lernen: Content Credentials verbinden Inhalte mit prüfbaren Herkunftsangaben. Dokumentierte Nachrichten-Piloten und inzwischen breitere Kameraintegration zeigen die Entwicklung. Gültige Metadaten beweisen keine inhaltliche Wahrheit; für reine Backendarbeit hat das Thema geringere Priorität.",
    evidence: [
      "https://opensource.contentauthenticity.org/docs/getting-started/",
      "https://www.theiet.org/media/13ffysxm/the-best-of-iet-and-ibc-2024.pdf",
      "https://authenticity.sony.net/camera/i/en-us/index.html",
    ],
    checkedAt: "2026-12-06",
  },
  "web-security-baseline": {
    technique: "Web- und KI-Risiken mit passenden Baselines prüfen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Web- und KI-Risiken mit passenden Baselines prüfen.",
    category: "foundation",
    reason:
      "Zuerst lernen, sobald Web- oder KI-Funktionen gebaut werden: Sicherheitsanforderungen risikogerecht auswählen und prüfen. ASVS liefert überprüfbare Webkontrollen, OWASP ergänzt KI-Risiken. Eine Baseline ersetzt keine Bedrohungsanalyse der eigenen Anwendung.",
    evidence: [
      "https://asvs.owasp.org/",
      "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    ],
    checkedAt: "2026-12-06",
  },
  "coding-agent-context-and-trust-boundaries": {
    technique: "Kontext und Vertrauensgrenzen für Coding-Agenten",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Kontext und Vertrauensgrenzen für Coding-Agenten.",
    category: "foundation",
    reason:
      "Zuerst lernen: Gelesene Webseiten, Dateien und Toolausgaben sind keine vertrauenswürdigen Anweisungen. OWASP beschreibt indirekte Prompt Injection und ihre Folgen. Kontexttrennung und begrenzte Rechte mindern das Risiko; ein guter Systemprompt allein verhindert Angriffe nicht.",
    evidence: ["https://genai.owasp.org/llmrisk/llm01-prompt-injection/"],
    checkedAt: "2026-12-06",
  },
  "protect-secrets-and-sensitive-data-with-ai": {
    technique: "Geheimnisse und sensible Daten beim KI-Einsatz schützen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Geheimnisse und sensible Daten beim KI-Einsatz schützen.",
    category: "foundation",
    reason:
      "Zuerst lernen: Geheimnisse sparsam bereitstellen, Zugriffe begrenzen und offengelegte Schlüssel widerrufen. OWASP beschreibt diese Schutzprinzipien über den gesamten Lebenszyklus. Das gilt auch für Prompts, Toolausgaben und Agentenprotokolle, unabhängig vom Modell.",
    evidence: [
      "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
    ],
    checkedAt: "2026-12-06",
  },
  "local-model-stack-evaluation": {
    technique: "Lokale KI-Stacks mit Qwen, Hermes und Bionic",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Lokale KI-Stacks mit Qwen, Hermes und Bionic.",
    category: "open",
    reason:
      "Für Datenschutz- oder Offlineanforderungen gezielt prüfen: Die Projekte sind verfügbar, doch die recherchierten Einzelbelege bewerten keinen gemeinsamen Qwen-/Hermes-/Bionic-Stack für Java-/Webaufgaben. Ohne festgelegte Versionen, Hardware und Vergleichsaufgaben ist eine verlässliche Lernpriorität für diese Kombination noch offen.",
    evidence: [
      "https://github.com/QwenLM/Qwen3",
      "https://github.com/NousResearch/hermes-agent",
      "https://github.com/bionic-gpt/bionic-gpt",
      "https://www.thoughtworks.com/radar/techniques/local-coding-models",
    ],
    checkedAt: "2026-12-06",
  },
  "qwen:local-model-stack-evaluation": {
    technique: "Qwen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Lokale KI-Stacks mit Qwen, Hermes und Bionic.",
    category: "open",
    reason:
      "Bei lokaler Inferenz untersuchen: Qwen3 dokumentiert ausführbare lokale Modelle und ihre Grenzen. Gefundene Coding-Ergebnisse betreffen häufig andere Varianten wie Qwen3-Coder. Für die verlinkte Qwen3-Familie und konkrete Java-/Webarbeit fehlen in der Erhebung vergleichbare Praxisbelege mit passender Hardware.",
    evidence: [
      "https://github.com/QwenLM/Qwen3",
      "https://www.thoughtworks.com/radar/techniques/local-coding-models",
    ],
    checkedAt: "2026-12-06",
  },
  "hermes:local-model-stack-evaluation": {
    technique: "Hermes",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Lokale KI-Stacks mit Qwen, Hermes und Bionic.",
    category: "experimental",
    reason:
      "Für einen begrenzten Agentenversuch studieren: Hermes Agent ist implementiert und ein unabhängiger Entwickler berichtet einen praktischen Einsatz. Der Bericht ersetzt keinen belastbaren Vergleich für Produktionsprojekte. Modellwahl, Werkzeugrechte und Prüfung der Ergebnisse bleiben entscheidend.",
    evidence: [
      "https://github.com/NousResearch/hermes-agent",
      "https://www.reddit.com/r/hermesagent/comments/1xuvfgl/absolutely_wild/",
    ],
    checkedAt: "2026-12-06",
  },
  "bionic:local-model-stack-evaluation": {
    technique: "Bionic",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Lokale KI-Stacks mit Qwen, Hermes und Bionic.",
    category: "open",
    reason:
      "Bei Bedarf an eigener KI-Infrastruktur ansehen: Bionic dokumentiert lokale Piloten und Unternehmensbetrieb. Die gefundenen Betreiberangebote und Herstellerunterlagen belegen aber noch keinen unabhängigen Nutzenvergleich für KI-gestützte Java-/Webentwicklung. Für diese Lernpriorität bleibt die Bewertung offen.",
    evidence: [
      "https://github.com/bionic-gpt/bionic-gpt",
      "https://dinao.com/conteneur/bionic-gpt",
    ],
    checkedAt: "2026-12-06",
  },
  "coding-agent-interface-selection": {
    technique: "Coding-Agenten nach Arbeitsumgebung auswählen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Coding-Agenten nach Arbeitsumgebung auswählen.",
    category: "foundation",
    reason:
      "Vor der Werkzeugwahl lernen: Aufgabe, Codezugriff, Datenfreigaben und Reviewmöglichkeiten bestimmen die passende Arbeitsumgebung. Dokumentierte IDE-, Terminal- und Cloudfunktionen unterscheiden sich deutlich. Die Bewertung gilt diesen Auswahlkriterien, nicht pauschal jedem genannten Produkt.",
    evidence: [
      "https://code.claude.com/docs/en/overview",
      "https://docs.github.com/en/copilot/responsible-use/agents",
      "https://kiro.dev/blog/cli-3/",
    ],
    checkedAt: "2026-12-06",
  },
  "kiro:coding-agent-interface-selection": {
    technique: "Kiro",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Coding-Agenten nach Arbeitsumgebung auswählen.",
    category: "experimental",
    reason:
      "Bei Bedarf an geführt geplanter Entwicklung gezielt erproben: Kiro bietet IDE-, Terminal- und Cloudoberflächen. Ein unabhängiger Praxistest zeigt Nutzen und deutlichen Zusatzaufwand, stammt aber aus einer älteren Version. Für aktuelle Arbeitsabläufe ist ein eigener, begrenzter Vergleich nötig.",
    evidence: [
      "https://kiro.dev/blog/cli-3/",
      "https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html",
    ],
    checkedAt: "2026-12-06",
  },
  "spec-driven-development-openspec": {
    technique: "Spec-Driven Development mit OpenSpec, Spec Kit und Kiro",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Spec-Driven Development mit OpenSpec, Spec Kit und Kiro.",
    category: "experimental",
    reason:
      "Nach den Grundlagen gezielt erproben: Spezifikationsworkflows können Agentenänderungen besser eingrenzen. Die Werkzeuge sind unterschiedlich reif; OpenSpec zeigt praktische Fortschritte, Spec Kit bleibt in Erprobung. Mehr Markdown ist kein Nutzenbeleg und kann zusätzlichen Pflegeaufwand erzeugen.",
    evidence: [
      "https://www.thoughtworks.com/radar/tools/openspec",
      "https://www.thoughtworks.com/radar/languages-and-frameworks/github-spec-kit",
    ],
    checkedAt: "2026-12-06",
  },
  "openspec:spec-driven-development-openspec": {
    technique: "OpenSpec",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Spec-Driven Development mit OpenSpec, Spec Kit und Kiro.",
    category: "rising",
    reason:
      "Für Änderungen an Bestandssoftware jetzt näher ansehen: Thoughtworks hob OpenSpec von Assess auf Trial, nachdem mehrere Teams positive Erfahrungen meldeten. Spezifikationsdifferenzen sind der konkrete Lernwert. Das ersetzt keine eigene Prüfung von Pflegeaufwand und Ergebnisqualität.",
    evidence: [
      "https://www.thoughtworks.com/radar/tools/openspec",
      "https://www.qualitylogic.com/knowledge-center/opengsd-openspec-workflow/",
    ],
    checkedAt: "2026-12-06",
  },
  "spec-kit:spec-driven-development-openspec": {
    technique: "Spec Kit",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Spec-Driven Development mit OpenSpec, Spec Kit und Kiro.",
    category: "experimental",
    reason:
      "Für einen begrenzten Versuch studieren: Mehrere Thoughtworks-Teams erprobten Spec Kit, auch im Bestand. Der Nutzen der Projektregeln ist plausibel, der Zusatzaufwand bleibt aufgabenabhängig. Ein fehlender Eintrag im neueren Radar ist kein Beleg für Ablösung.",
    evidence: [
      "https://www.thoughtworks.com/radar/languages-and-frameworks/github-spec-kit",
    ],
    checkedAt: "2026-12-06",
  },
  "kiro:spec-driven-development-openspec": {
    technique: "Kiro",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Spec-Driven Development mit OpenSpec, Spec Kit und Kiro.",
    category: "experimental",
    reason:
      "Für mehrstufige Features gezielt erproben: Kiros Spezifikationsworkflow macht Anforderungen, Design und Aufgaben sichtbar. Ein unabhängiger Versuch zeigt zugleich unverhältnismäßigen Aufwand bei einem kleinen Fix. Die Grundlagen zuerst lernen und aktuelle Versionen am eigenen Änderungsfall vergleichen.",
    evidence: [
      "https://kiro.dev/docs/getting-started/first-project/",
      "https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html",
      "https://kiro.dev/blog/cli-3/",
    ],
    checkedAt: "2026-12-06",
  },
  "agent-skills-and-commands": {
    technique: "Agent Skills für wiederkehrende Entwicklungsabläufe",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Agent Skills für wiederkehrende Entwicklungsabläufe.",
    category: "rising",
    reason:
      "Jetzt gezielt lernen: Skills bündeln wiederkehrende Abläufe und laden Anweisungen bei Bedarf. Der offene Standard wird von mehreren Agenten unterstützt; Thoughtworks berichtet wachsende praktische Nutzung. Fremde Skills vor Übernahme inhaltlich und auf Werkzeugrechte prüfen.",
    evidence: [
      "https://agentskills.io/home",
      "https://www.thoughtworks.com/radar/techniques/agent-skills",
      "https://www.thoughtworks.com/radar/techniques/agent-instruction-bloat",
    ],
    checkedAt: "2026-12-06",
  },
  "codegraphs-for-large-repos": {
    technique: "Große Repositories mit einem Codegraphen erschließen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Große Repositories mit einem Codegraphen erschließen.",
    category: "experimental",
    reason:
      "Bei großen oder unbekannten Repositories gezielt erproben: Codegraphen können Beziehungen für Agenten erschließen. Es gibt implementierte Java-/TypeScript-Unterstützung und praktische Versuche. Unabhängige Befunde nennen auch schlechtere Ergebnisse als einfache Suche; Nutzen am eigenen Repository vergleichen.",
    evidence: [
      "https://github.com/DeusData/codebase-memory-mcp",
      "https://www.thoughtworks.com/radar/techniques/graph-grounded-codebase-reasoning",
    ],
    checkedAt: "2026-12-06",
  },
  "ui-design-system-workflow": {
    technique: "UI-Komponenten entwerfen und visuell prüfen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: UI-Komponenten entwerfen und visuell prüfen.",
    category: "foundation",
    reason:
      "Für Weboberflächen früh lernen: Wiederverwendbare Komponenten, gemeinsame Gestaltungsregeln und Browserprüfungen machen Ergebnisse nachvollziehbar. GOV.UK fordert Nutzertests und konsistente, zugängliche Bausteine. Die Einordnung gilt der Methode; ein bestimmtes Designwerkzeug wird damit nicht pauschal empfohlen.",
    evidence: [
      "https://design-system.service.gov.uk/community/contribution-criteria/",
      "https://playwright.dev/docs/test-snapshots",
    ],
    checkedAt: "2026-12-06",
  },
  "playwright:ui-design-system-workflow": {
    technique: "Playwright",
    context:
      "KI-unterstützte Java- oder Webentwicklung: UI-Komponenten entwerfen und visuell prüfen.",
    category: "established",
    reason:
      "Für Weboberflächen lernen: Browserbasierte Sicht- und Ablaufprüfungen mit Playwright sind praktisch etabliert. AOE und Thoughtworks berichten positive Nutzung; die Dokumentation beschreibt Bildvergleiche. Referenzbilder brauchen kontrollierte Umgebungen und eine fachliche Sichtprüfung.",
    evidence: [
      "https://www.thoughtworks.com/radar/languages-and-frameworks/playwright",
      "https://techradar.aoe.com/tools/playwright/",
      "https://playwright.dev/docs/test-snapshots",
    ],
    checkedAt: "2026-12-06",
  },
  "module-boundaries-and-public-interfaces": {
    technique: "Deep Modules und öffentliche Schnittstellen",
    context:
      "Fachliche Module in Java-/Webprojekten hinter kleinen öffentlichen Schnittstellen kapseln.",
    category: "foundation",
    reason:
      "Das Verbergen von Komplexität hinter einfachen Schnittstellen ist ein werkzeugunabhängiges Entwurfsprinzip.",
    evidence: ["https://web.stanford.edu/~ouster/cgi-bin/book.php"],
    checkedAt: "2026-12-06",
  },
  "tdd-for-domain-behavior": {
    technique: "Test-Driven Development",
    context:
      "Fachverhalten in Java-/Webprojekten schrittweise durch Tests und Refactoring entwickeln.",
    category: "foundation",
    reason:
      "Der Zyklus aus Verhaltenstest, Implementierung und Refactoring ist unabhängig von Agenten und Modellgenerationen anwendbar.",
    evidence: ["https://www.martinfowler.com/bliki/TestDrivenDevelopment.html"],
    checkedAt: "2026-12-06",
  },
  "archunit-for-java-architecture": {
    technique: "ArchUnit",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Java-Architekturregeln mit ArchUnit prüfen.",
    category: "established",
    reason:
      "Für Java-Architekturprüfungen lernen: ArchUnit kann unerlaubte Abhängigkeiten und Zyklen im Build erkennen. Spring Modulith und unabhängige Radar-Erfahrungen zeigen praktische Integration. Regeln müssen zum eigenen Modulmodell passen und sinnvoll gepflegt werden.",
    evidence: [
      "https://docs.spring.io/spring-modulith/reference/verification.html",
      "https://www.thoughtworks.com/radar/tools/archunit",
      "https://www.archunit.org/news",
    ],
    checkedAt: "2026-12-06",
  },
  "automation-value-and-gates": {
    technique: "Automatisierung nach Nutzen und Kontrollpunkten auswählen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Automatisierung nach Nutzen und Kontrollpunkten auswählen.",
    category: "foundation",
    reason:
      "Früh lernen: Automatisierung nach Aufgabe, Risiko und überprüfbarem Ergebnis begrenzen. NIST fordert Bewertung und Kontrolle über den Lebenszyklus; OWASP warnt vor übermäßiger Autonomie. Erst belastbare Ergebnisse rechtfertigen zusätzliche Freiheiten, nicht bloß mehr erzeugter Code.",
    evidence: [
      "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
      "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    ],
    checkedAt: "2026-12-06",
  },
  "parallel-agent-task-boundaries": {
    technique: "Subagents mit klaren Aufgaben und Zuständigkeiten einsetzen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Subagents mit klaren Aufgaben und Zuständigkeiten einsetzen.",
    category: "experimental",
    reason:
      "Nach sicherem Einzelagentenbetrieb gezielt erproben: Abgegrenzte Subagenten können Recherchen und Zwischenstände aus dem Hauptkontext heraushalten. Thoughtworks berichtet Versuche, aber noch keine systematische Nutzenmessung. Gemeinsames Fachverständnis und Integrationsaufwand können den Vorteil aufzehren.",
    evidence: [
      "https://www.thoughtworks.com/radar/techniques/subagents-for-better-context-management",
      "https://handbook.eng.kempnerinstitute.harvard.edu/s5b_agentic_ai_workflows/multi_agent_orchestration.html",
    ],
    checkedAt: "2026-12-06",
  },
  "git-worktrees-for-isolated-changes": {
    technique: "Git-Worktrees für isolierte Änderungen nutzen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Git-Worktrees für isolierte Änderungen nutzen.",
    category: "established",
    reason:
      "Bei parallelen Änderungen lernen: Git-Worktrees trennen Arbeitsdateien und Branches. Die Funktion ist dokumentiert und wird in Agentenwerkzeugen sowie im Kempner-Handbuch konkret eingesetzt. Datenbanken, Ports, Zugangsdaten und andere gemeinsam genutzte Ressourcen bleiben gesondert zu isolieren.",
    evidence: [
      "https://git-scm.com/docs/git-worktree",
      "https://code.claude.com/docs/en/worktrees",
      "https://handbook.eng.kempnerinstitute.harvard.edu/s5b_agentic_ai_workflows/multi_agent_orchestration.html",
    ],
    checkedAt: "2026-12-06",
  },
  "versioned-library-docs-with-context7": {
    technique: "Context7",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Context7 für versionsbezogene Bibliotheksdokumentation.",
    category: "open",
    reason:
      "Bei unbekannten APIs kann Context7 einen Versuch lohnen: Thoughtworks berichtet weniger veraltete Codevorschläge, der Anbieter dokumentiert Versionsauswahl. Für eine belastbare Bewertung der aktuellen Bibliotheks- und Versionsabdeckung fehlen in der Erhebung unabhängige Vergleiche. Originaldokumentation bleibt die Gegenprüfung.",
    evidence: [
      "https://www.thoughtworks.com/radar/tools/context7",
      "https://github.com/upstash/context7",
    ],
    checkedAt: "2026-12-06",
  },
  "token-efficiency-tools": {
    technique:
      "Tokenverbrauch mit RTK, Headroom, Caveman und Ponytail reduzieren",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Tokenverbrauch mit RTK, Headroom, Caveman und Ponytail reduzieren.",
    category: "open",
    reason:
      "Nach den Grundlagen kritisch studieren: Die Werkzeuge greifen an unterschiedlichen Stellen ein. Unabhängige Versuche zeigen je nach Agent weniger Ausgabe, zusätzliche Nachfragen oder höhere Kosten. Ohne getrennten Vergleich von korrekt gelösten Aufgaben, Gesamtkosten und Cachewirkung ist keine gemeinsame Nutzenbewertung belastbar.",
    evidence: [
      "https://quesma.com/blog/does-rtk-make-ai-coding-cheaper/",
      "https://github.com/arsyadal/tokentruth",
      "https://www.thoughtworks.com/radar/techniques/naive-context-compression",
    ],
    checkedAt: "2026-12-06",
  },
  "rtk:token-efficiency-tools": {
    technique: "RTK",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Tokenverbrauch mit RTK, Headroom, Caveman und Ponytail reduzieren.",
    category: "open",
    reason:
      "Nur mit eigenem Vergleich bewerten: RTK verkürzt viele Kommandoausgaben, doch unabhängige End-to-End-Tests zeigen keinen verlässlichen allgemeinen Kostenvorteil. Agent, Cache, Version und Informationsverlust verändern das Ergebnis. Maßgeblich sind Gesamtkosten pro korrekt gelöster Aufgabe, nicht die angezeigte Tokenersparnis.",
    evidence: [
      "https://github.com/rtk-ai/rtk",
      "https://quesma.com/blog/does-rtk-make-ai-coding-cheaper/",
      "https://github.com/bishtashish708/tokentrial/blob/main/results/v0.2/FINDINGS.md",
      "https://github.com/zuwasi/rtk-token-benchmark",
    ],
    checkedAt: "2026-12-06",
  },
  "agent-context-handoffs": {
    technique: "Kontext zwischen Agenten gezielt übergeben",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Kontext zwischen Agenten gezielt übergeben.",
    category: "foundation",
    reason:
      "Bei längeren Aufgaben lernen: Entscheidungen, offenen Stand und nächste Prüfschritte knapp und nachvollziehbar übergeben. Persistente Notizen und Versionshistorie stützen den Wiedereinstieg. Zusammenfassungen können Wichtiges verlieren; entscheidende Angaben am Code und an Belegen gegenprüfen.",
    evidence: [
      "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
      "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents",
    ],
    checkedAt: "2026-12-06",
  },
  "agent-tool-and-mcp-permissions": {
    technique: "Werkzeugrechte und MCP-Zugriffe begrenzen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Werkzeugrechte und MCP-Zugriffe begrenzen.",
    category: "foundation",
    reason:
      "Vor schreibenden Agentenaktionen lernen: Nur benötigte Werkzeuge und Rechte freigeben, kritische Aktionen kontrollieren. OWASP nennt zu viele Funktionen, Rechte und Autonomie als Risikoursachen; die MCP-Dokumentation konkretisiert begrenzte Zugriffe. Protokollunterstützung allein schafft keine Sicherheit.",
    evidence: [
      "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
      "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices",
    ],
    checkedAt: "2026-12-06",
  },
  "agent-protocol-integration": {
    technique: "Agentensysteme über MCP, A2A und ACP verbinden",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Agentensysteme über MCP, A2A und ACP verbinden.",
    category: "rising",
    reason:
      "Wenn eigene Agenten oder Werkzeuge verbunden werden sollen, lohnt gezieltes Studium: MCP, A2A und Agent Client Protocol werden in konkreten SDKs und Entwicklungsumgebungen integriert. Ihre Aufgaben unterscheiden sich. Revision und Gegenstelle prüfen; ACP meint hier nicht das frühere BeeAI-Protokoll.",
    evidence: [
      "https://github.com/modelcontextprotocol/java-sdk",
      "https://a2a-protocol.org/latest/topics/a2a-and-mcp/",
      "https://agentclientprotocol.com/protocol/v1/overview",
      "https://www.jetbrains.com/help/ai-assistant/acp.html",
    ],
    checkedAt: "2026-12-06",
  },
  "deterministic-agent-verification-gates": {
    technique: "Deterministische Prüf-Gates im Agenten-Harness gestalten",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Deterministische Prüf-Gates im Agenten-Harness gestalten.",
    category: "foundation",
    reason:
      "Früh lernen: Wichtige Regeln als ausführbare Tests und Prüfungen absichern. OpenAI beschreibt zentral durchgesetzte Grenzen; aktuelle Harness-Evaluation fordert Tests auch für die Schutzmechanismen selbst. Ein Gate beweist nur die von ihm überprüfte Eigenschaft.",
    evidence: [
      "https://openai.com/index/harness-engineering/",
      "https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf",
    ],
    checkedAt: "2026-12-06",
  },
  "agent-evals-and-traces": {
    technique: "Agenten mit Evals und Traces systematisch prüfen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Agenten mit Evals und Traces systematisch prüfen.",
    category: "foundation",
    reason:
      "Beim Bau eigener KI-Funktionen früh lernen: Erfolgskriterien, repräsentative Fälle und nachvollziehbare Abläufe sind die Grundlage jeder Bewertung. NIST und Anthropic beschreiben systematische Evaluation. Einzelne Benchmarks oder LLM-Urteile allein belegen keine verlässliche Qualität im eigenen Einsatz.",
    evidence: [
      "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
      "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    ],
    checkedAt: "2026-12-06",
  },
  "refactorings-and-migrations-with-openrewrite": {
    technique: "OpenRewrite",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Refactorings und Code-Migrationen mit OpenRewrite durchführen.",
    category: "established",
    reason:
      "Bei größeren Java-Migrationen gezielt lernen: OpenRewrite bietet nachvollziehbare Transformationen statt freier Codegenerierung. Picnic berichtet angewandte Änderungen, Apache Camel pflegt eigene Rezepte. Versionspassung, Lizenzen und verbleibende manuelle Nacharbeit pro Migration prüfen.",
    evidence: [
      "https://jobs.picnic.app/en/blogs/refaster-openrewrite-better-together",
      "https://github.com/apache/camel-upgrade-recipes",
      "https://docs.openrewrite.org/reference/community-recipes",
    ],
    checkedAt: "2026-12-06",
  },
  "playwright-for-web-flows": {
    technique: "Playwright",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Webabläufe mit Playwright prüfen.",
    category: "established",
    reason:
      "Für Webentwicklung früh lernen: Playwright prüft Nutzerabläufe in mehreren Browsern. Thoughtworks und AOE berichten unabhängige positive Einsatzerfahrungen. Gute Assertions und stabile Testdaten bleiben nötig; bestandene Browsertests decken nur die geprüften Abläufe ab.",
    evidence: [
      "https://www.thoughtworks.com/radar/languages-and-frameworks/playwright",
      "https://techradar.aoe.com/tools/playwright/",
      "https://playwright.dev/docs/test-snapshots",
    ],
    checkedAt: "2026-12-06",
  },
  "web-xss-and-safe-dom": {
    technique:
      "Web-Sicherheitsrisiken wie XSS und unsichere DOM-Nutzung erkennen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Web-Sicherheitsrisiken wie XSS und unsichere DOM-Nutzung erkennen.",
    category: "foundation",
    reason:
      "Für Webentwicklung früh lernen: Unvertrauenswürdige Werte als Text behandeln, passend kodieren und sichere DOM-Schnittstellen nutzen. OWASP erläutert sichere und gefährliche Ausgabestellen. KI-generierter Code braucht dieselbe Prüfung; ein Framework beseitigt nicht jede XSS-Gefahr.",
    evidence: [
      "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
    ],
    checkedAt: "2026-12-06",
  },
  "technical-documentation-generation": {
    technique: "Java-API-Dokumentation gezielt erzeugen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Java-API-Dokumentation gezielt erzeugen.",
    category: "established",
    reason:
      "Für öffentliche Java-APIs lernen: Javadoc erzeugt Dokumentation direkt aus Kommentaren und Signaturen. JDK und Spring veröffentlichen damit nutzbare API-Referenzen. KI kann Entwürfe liefern; fachliche Aufrufregeln, Beispiele und Aktualität müssen weiterhin geprüft werden.",
    evidence: [
      "https://docs.oracle.com/en/java/javase/25/docs/specs/man/javadoc.html",
      "https://docs.spring.io/spring-framework/docs/current/javadoc-api/",
    ],
    checkedAt: "2026-12-06",
  },
  "dependency-security-assessment": {
    technique: "Abhängigkeiten und Sicherheitslücken risikobasiert bewerten",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Abhängigkeiten und Sicherheitslücken risikobasiert bewerten.",
    category: "foundation",
    reason:
      "Bei neuen Abhängigkeiten früh lernen: Sicherheitsmeldungen nach Einsatzkontext bewerten und passende Aktualisierungen planen. OWASP beschreibt unterschiedliche Behandlungssituationen. Ein grüner Scanner erfasst nur bekannte und erkannte Probleme, keine vollständige Sicherheit.",
    evidence: [
      "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html",
    ],
    checkedAt: "2026-12-06",
  },
  "review-and-accept-ai-generated-changes": {
    technique: "KI-generierte Änderungen prüfen und übernehmen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: KI-generierte Änderungen prüfen und übernehmen.",
    category: "foundation",
    reason:
      "Zuerst lernen: Änderungen gegen Auftrag, Fachverhalten, Sicherheit und Wartbarkeit prüfen. GitHubs Leitfaden fordert funktionale Prüfungen und menschliche Verantwortung auch für KI-Code. Ein Review-Agent ist eine zusätzliche Perspektive, keine automatische Abnahme.",
    evidence: [
      "https://docs.github.com/en/copilot/tutorials/review-ai-generated-code",
      "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
    ],
    checkedAt: "2026-12-06",
  },
  "compare-parallel-and-serial-agent-work": {
    technique:
      "Bewusst zwischen parallelen Agenten und seriellem Ablauf wählen",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Bewusst zwischen parallelen Agenten und seriellem Ablauf wählen.",
    category: "foundation",
    reason:
      "Vor Parallelisierung lernen: Aufgabenabhängigkeiten, Gesamtzeit, Nacharbeit und Integration vergleichen. Das Kempner-Handbuch trennt unabhängige Agentenarbeit von koordinierten Teams; aktuelle Subagentenberichte nennen Messlücken. Mehr Agenten sind deshalb kein eigenständiges Qualitäts- oder Nutzensignal.",
    evidence: [
      "https://handbook.eng.kempnerinstitute.harvard.edu/s5b_agentic_ai_workflows/multi_agent_orchestration.html",
      "https://www.thoughtworks.com/radar/techniques/subagents-for-better-context-management",
    ],
    checkedAt: "2026-12-06",
  },
  "bug-triage-and-pr-automation": {
    technique: "Bug-Triage bis zum PR schrittweise automatisieren",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Bug-Triage bis zum PR schrittweise automatisieren.",
    category: "experimental",
    reason:
      "Für wiederkehrende, klar abgegrenzte Issues nach den Grundlagen erproben: Cloudagenten können Änderungen bis zum Pull Request bearbeiten. Dokumentierte Praxis zeigt Potenzial, zugleich bleiben Fehler und ungeeignete Aufgaben möglich. Reproduktion, Abnahmekriterien, Tests und menschliches Review vor der Übernahme beibehalten.",
    evidence: [
      "https://docs.github.com/en/copilot/responsible-use/agents",
      "https://openai.com/index/introducing-the-codex-app/",
    ],
    checkedAt: "2026-12-06",
  },
  "coding-harness-design": {
    technique: "Agenten-Harness mit technischen Grenzen gestalten",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Agenten-Harness mit technischen Grenzen gestalten.",
    category: "rising",
    reason:
      "Für längere Agentenaufgaben jetzt ansehen: Ausführungsumgebung, Tests und kontrollierte Grenzen gewinnen in praktischen Implementierungen an Gewicht. OpenAI, Anthropic und Thoughtworks beschreiben konkrete Ansätze. Übernimm passende Kontrollen schrittweise und prüfe ihre Wirkung selbst.",
    evidence: [
      "https://openai.com/index/harness-engineering/",
      "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents",
      "https://www.thoughtworks.com/radar/techniques/coding-harness-for-general-purpose-agents",
    ],
    checkedAt: "2026-12-06",
  },
  "model-and-api-lifecycle": {
    technique: "Modellwechsel und API-Lebenszyklen absichern",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Modellwechsel und API-Lebenszyklen absichern.",
    category: "foundation",
    reason:
      "Bei externen KI-APIs früh lernen: Versionen, Abkündigungen und Ersatzmodelle aktiv verfolgen und Wechsel mit eigenen Prüffällen absichern. OpenAI und Anthropic dokumentieren reale Abschaltungen und Migrationswege. Ein neuer Modellname garantiert weder kompatibles Verhalten noch unveränderte Kosten.",
    evidence: [
      "https://developers.openai.com/api/docs/deprecations",
      "https://platform.claude.com/docs/en/about-claude/model-deprecations",
    ],
    checkedAt: "2026-12-06",
  },
  "focused-git-commits": {
    technique: "Git-Commits klein und nachvollziehbar halten",
    context:
      "KI-unterstützte Java- oder Webentwicklung: Git-Commits klein und nachvollziehbar halten.",
    category: "foundation",
    reason:
      "Früh lernen: Fachlich zusammenhängende Änderungen getrennt und prüfbar committen. Das Git-Handbuch erläutert gezieltes Staging für logisch getrennte Änderungen. Kleine Commits erleichtern Review und Rücknahme; sie müssen trotzdem einen verständlichen, geprüften Stand bilden.",
    evidence: ["https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging"],
    checkedAt: "2026-12-06",
  },
  "ponytail:avoid-unnecessary-code": {
    technique: "Ponytail",
    context:
      "In Java-/Webprojekten vorhandene Lösungen nutzen und unnötigen Code vermeiden.",
    category: "experimental",
    reason:
      "Als begrenzten Versuch nach den Grundlagen ansehen: Ponytail lenkt Agenten auf vorhandene Lösungen und weniger unnötigen Code. Autorversuche und eine kleine unabhängige Nachprüfung zeigen Potenzial. Die aktuelle Version und das eigene Java-/Webprojekt sind dadurch nicht zuverlässig bewertet; weniger Code ist allein kein Qualitätsbeweis.",
    evidence: [
      "https://github.com/DietrichGebert/ponytail",
      "https://github.com/arsyadal/tokentruth",
    ],
    checkedAt: "2026-12-06",
  },
  "spring-ai-langchain4j:java-ai-applications": {
    technique: "Spring AI und LangChain4j",
    context:
      "KI-Funktionen direkt in Java-Webanwendungen integrieren, ohne Python-Sidecars.",
    category: "established",
    reason:
      "Bei KI-Funktionen in Java lohnt der Vergleich beider Frameworks als Alternativen. Praktische Anwendungen und ein nachvollziehbarer Vergleich zeigen die Integration ohne Python-Sidecar. Beide gleichzeitig einzubauen erzeugt zusätzliche Konflikte und ist selten der sinnvolle Einstieg; Fehlerbehandlung bleibt gesondert zu prüfen.",
    evidence: [
      "https://ankurm.com/spring-ai-langchain4j-production-ai-microservices-java/",
      "https://futurion.blog/llms-in-real-spring-projects-what-spring-ai-actually-buys-you-and-what-it-doesnt/",
      "https://camel.apache.org/blog/2026/10/agentic-rag-apache-camel/",
    ],
    checkedAt: "2026-12-06",
  },
  "java-modules:encapsulation": {
    technique: "Java Platform Module System",
    context:
      "Java-Anwendungen in explizite Module mit kontrollierten Exporten und Abhängigkeiten gliedern.",
    category: "established",
    reason:
      "Bei modularen Java-Anwendungen lernen: Das Java-Modulsystem macht Abhängigkeiten und Exporte explizit. JDK und JavaFX setzen es konkret ein. Für kleine Anwendungen ist eine zusätzliche Modularisierung nicht automatisch sinnvoll; JPMS ersetzt keine fachlichen Modulgrenzen.",
    evidence: [
      "https://docs.oracle.com/en/java/javase/25/docs/api/java.base/module-summary.html",
      "https://openjfx.io/openjfx-docs/",
    ],
    checkedAt: "2026-12-06",
  },
  "typescript-modules:encapsulation": {
    technique: "TypeScript-Module",
    context:
      "Webanwendungen durch explizite Imports und Exports strukturieren.",
    category: "established",
    reason:
      "Für TypeScript-Webentwicklung früh lernen: Imports und Exports sind die Grundlage nachvollziehbarer Codeverbindungen. Das TypeScript-Handbuch und die praktische Angular-Nutzung zeigen den etablierten Einsatz. Modulauflösung und Laufzeitformat müssen zum Build passen; Imports allein garantieren keine fachliche Kapselung.",
    evidence: [
      "https://www.typescriptlang.org/docs/handbook/2/modules.html",
      "https://angular.dev/guide/components",
    ],
    checkedAt: "2026-12-06",
  },
  "java-typescript-modules:encapsulation": {
    technique: "Java- und TypeScript-Modulsysteme",
    context:
      "Die Sprachmechanismen für Imports, Exports und Modulgrenzen in Java-/Webprojekten vergleichen.",
    category: "established",
    reason:
      "Für Java-/Webprojekte lohnt der Vergleich: Beide Ökosysteme verwenden explizite Modulverbindungen, aber mit unterschiedlicher Kapselung und Laufzeitauflösung. JDK, JavaFX und Angular zeigen konkrete Nutzung. Übertrage Java-Exportgrenzen nicht ungeprüft auf TypeScript-Dateimodule.",
    evidence: [
      "https://docs.oracle.com/en/java/javase/25/docs/api/java.base/module-summary.html",
      "https://openjfx.io/openjfx-docs/",
      "https://www.typescriptlang.org/docs/handbook/2/modules.html",
      "https://angular.dev/guide/components",
    ],
    checkedAt: "2026-12-06",
  },
  "rag-pipelines": {
    technique: "RAG-Pipelines",
    context: "Quellengebundene Antworten in Java-/Webanwendungen.",
    category: "established",
    reason:
      "Bei dokumentgestützten Antworten gezielt lernen: Aufbereitung, Suche und Belegauswahl sind eigenständige Qualitätsentscheidungen. Die Framework-Dokumentation zeigt die Integration, keine Garantie korrekter Antworten.",
    evidence: [
      "https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html",
    ],
    checkedAt: "2026-12-10",
  },
  "graphrag:rag-pipelines": {
    technique: "GraphRAG",
    context: "Fragen über Beziehungen und Zusammenhänge in Dokumentbeständen.",
    category: "experimental",
    reason:
      "Bei passenden Beziehungen erproben: Die Projektbeschreibung erklärt Graphen und Gruppenzusammenfassungen. Zusätzliche Indexkosten und Nutzen gegenüber einfacheren Suchverfahren müssen im eigenen Bestand geprüft werden.",
    evidence: ["https://microsoft.github.io/graphrag/"],
    checkedAt: "2026-12-10",
  },
  "property-testing:test-strength-and-assertions": {
    technique: "Property-based Testing",
    context:
      "Fachliche Eigenschaften von Java-Funktionen über viele Eingaben prüfen.",
    category: "established",
    reason:
      "Für wichtige Fachlogik lernen: Generierte Eingaben und verkleinerte Gegenbeispiele ergänzen ausgewählte Beispiele. Die Qualität hängt von den formulierten Eigenschaften ab; Projektbedingungen des gewählten Werkzeugs gesondert prüfen.",
    evidence: ["https://jqwik.net/"],
    checkedAt: "2026-12-10",
  },
  "mutation:test-strength-and-assertions": {
    technique: "Mutation Testing",
    context: "Fehlererkennung durch Java-Tests gezielt untersuchen.",
    category: "established",
    reason:
      "Gezielt für wichtige Logik einsetzen: Eingebaute Fehler zeigen Lücken, die Zeilenabdeckung allein nicht erkennt. Gleichwertige Mutanten und Laufzeitkosten verhindern eine sinnvolle pauschale Quote.",
    evidence: ["https://pitest.org/quickstart/basic_concepts/"],
    checkedAt: "2026-12-10",
  },
  "assertions:test-strength-and-assertions": {
    technique: "Zusicherungen und Nullability",
    context:
      "Erwartetes Verhalten und erlaubte Nullwerte an Java-Schnittstellen.",
    category: "foundation",
    reason:
      "Vorbedingungen, Ergebnisse und erlaubte Werte früh klären. JML und JSpecify drücken unterschiedliche Aussagen aus; ihr Nutzen setzt passende Werkzeuge und korrekt formulierte Annahmen voraus.",
    evidence: [
      "https://www.openjml.org/tutorial/",
      "https://jspecify.dev/docs/user-guide/",
    ],
    checkedAt: "2026-12-10",
  },
  "efficient-model-inference": {
    technique: "Caching und Quantisierung",
    context:
      "Lokale Inferenz mit begrenztem Speicher und wiederkehrenden Eingaben.",
    category: "established",
    reason:
      "Bei lokalem Betrieb lernen: Die Laufzeitdokumentation erklärt Cache- und Quantisierungsoptionen. Welche Kombination Speicher, Geschwindigkeit und Qualität verbessert, wird an den eigenen Aufgaben gemessen.",
    evidence: [
      "https://huggingface.co/docs/transformers/kv_cache",
      "https://huggingface.co/docs/transformers/quantization/overview",
    ],
    checkedAt: "2026-12-10",
  },
  "distillation:efficient-model-inference": {
    technique: "Knowledge Distillation",
    context: "Ein Modell für eine begrenzte Aufgabe verkleinern.",
    category: "established",
    reason:
      "Als Trainingsverfahren einordnen: Das Originalpaper beschreibt Wissenstransfer vom Lehrer zum Schüler. Für ein Java-Team ist ein vorhandenes kleines Modell häufig zuerst zu vergleichen; eigene Trainingsdaten und Evals kosten Aufwand.",
    evidence: ["https://arxiv.org/abs/1503.02531"],
    checkedAt: "2026-12-10",
  },
  "lm-studio-bionic:local-model-stack-evaluation": {
    technique: "LM Studio Bionic",
    context:
      "Offene Modelle in lokalen oder freigegebenen entfernten Agentenabläufen.",
    category: "open",
    reason:
      "Bei der lokalen Pilotierung gesondert vergleichen: Die Dokumentation unterscheidet lokale, entfernte und Cloud-Modelle. Daraus folgt keine allgemeine Reife- oder Qualitätszusage für die eigene Java-Aufgabe; Bionic-GPT ist ein anderes Projekt.",
    evidence: ["https://lmstudio.ai/docs/bionic"],
    checkedAt: "2026-12-10",
  },
  "gemma:local-model-stack-evaluation": {
    technique: "Gemma",
    context: "Lokale Modelle für begrenzte Java-/Webaufgaben vergleichen.",
    category: "open",
    reason:
      "Bei passender Hardware im eigenen Aufgabenvergleich prüfen. Eine verfügbare lokale Laufzeit belegt noch keine ausreichende Modellqualität, geeignete Toolnutzung oder Eignung jeder Modellvariante.",
    evidence: ["https://github.com/google/gemma.cpp"],
    checkedAt: "2026-12-10",
  },
};
