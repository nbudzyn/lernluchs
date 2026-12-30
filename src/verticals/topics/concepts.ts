// Starts of consecutive passages in each section, followed by their practice goal IDs.
// The first passage starts at the beginning of the section.
export const concepts: Record<
  string,
  Record<string, [string, ...string[]][]>
> = {
  "human-ai-responsibility": {
    problem: [["KI-Ausgaben können", "responsibilities", "human-control"]],
    coreConcept: [
      ["Menschen legen Zweck und", "responsibilities"],
      ["Menschen bewerten", "human-control"],
      ["Der EU AI Act knüpft", "responsibilities"],
      ["Im Team werden diese", "responsibilities", "human-control"],
    ],
    javaWebUse: [
      ["Bei einem Java-Webdienst", "responsibilities"],
      ["Für einen", "human-control"],
    ],
    boundary: [
      ["Menschliche Kontrolle ist", "human-control"],
      ["Eine Risikoeinordnung", "responsibilities"],
    ],
  },
  "problem-understanding-and-change-boundaries": {
    problem: [["Ein scheinbar klarer", "agent-scope"]],
    coreConcept: [
      ["Vor dem Coding klärt ein", "agent-scope"],
      ["Bei Unsicherheit werden", "agent-scope", "agent-brief"],
    ],
    javaWebUse: [
      ["Vor einer neuen oder", "agent-scope"],
      ["Vor dem KI-Auftrag", "agent-brief"],
    ],
    boundary: [["Diese Klärung ist kein", "agent-scope", "agent-brief"]],
  },
  "domain-language-and-complexity": {
    problem: [["Uneinheitliche Namen und", "agent-vocabulary", "module-scope"]],
    coreConcept: [
      ["Ein Team klärt Begriffe", "agent-vocabulary"],
      ["Verantwortlichkeiten", "module-scope"],
    ],
    javaWebUse: [
      ["In einer", "agent-vocabulary"],
      ["Ponytail bündelt solche", "module-scope"],
      ["Im Auftrag an die KI", "agent-vocabulary"],
      ["Ein Blick in den Diff", "module-scope"],
    ],
    boundary: [["Eine feste Zahl von", "module-scope"]],
  },
  "design-and-legacy-specification": {
    problem: [["Ein Plan für Legacy-Code", "verify-ai-claims", "ai-sketch"]],
    coreConcept: [
      ["Beobachtungen aus Code,", "verify-ai-claims"],
      ["Für riskante Änderungen", "ai-sketch"],
    ],
    javaWebUse: [
      ["Vor dem Ersatz einer", "verify-ai-claims"],
      ["Erst dann skizziert es", "ai-sketch"],
    ],
    boundary: [
      ["Eine von KI erzeugte", "verify-ai-claims"],
      ["GOAP ist ein", "ai-sketch"],
    ],
  },
  "standards-and-constraint-rationale": {
    problem: [["Eine pauschale", "agent-guidance", "agent-rule-check"]],
    coreConcept: [
      ["Für den konkreten Einsatz", "agent-guidance"],
      ["Auch projektspezifische", "agent-rule-check"],
    ],
    javaWebUse: [
      ["Für einen öffentlichen", "agent-guidance"],
      ["Ein ArchUnit-Test sichert", "agent-rule-check"],
      ["Der Agent erhält die", "agent-guidance"],
      ["Nach seiner Änderung", "agent-rule-check"],
    ],
    boundary: [["ASVS ist ein", "agent-guidance"]],
  },
  "project-documentation-and-checklists": {
    problem: [["Wenn Regeln, Erklärungen", "agent-done", "linked-knowledge"]],
    coreConcept: [
      ["Kurze, verlinkte", "linked-knowledge"],
      ["Eine konkrete Definition", "agent-done"],
    ],
    javaWebUse: [
      ["Ein Java-/Web-Team", "linked-knowledge"],
      ["Der Auftrag verweist auf", "agent-done"],
    ],
    boundary: [["Eine Checkliste ersetzt", "agent-done"]],
  },
  "agents-md": {
    problem: [["Agenten kennen", "project-instructions", "linked-rules"]],
    coreConcept: [
      ["AGENTS.md ist eine", "project-instructions"],
      ["Dauerhafte Projektregeln", "linked-rules"],
    ],
    javaWebUse: [["In einem", "project-instructions", "linked-rules"]],
    boundary: [["Sie ersetzt weder README", "project-instructions"]],
  },
  "research-plan-tasks": {
    problem: [["Wenn Recherche,", "agent-tasks", "research"]],
    coreConcept: [["In der Recherche werden", "agent-tasks", "research"]],
    javaWebUse: [
      ["Vor einem Umbau eines", "research"],
      ["Ein Tracer Bullet setzt", "agent-tasks"],
    ],
    boundary: [["Die Reihenfolge ist eine", "agent-tasks", "research"]],
  },
  "context-selection-and-reset": {
    problem: [
      [
        "Zu viele unpassende",
        "focused-context",
        "reconcile-context",
        "fresh-task",
      ],
    ],
    coreConcept: [
      ["Relevante Ausschnitte", "focused-context"],
      ["Ergebnisse werden knapp", "reconcile-context"],
      ["Unabhängige Aufgaben", "fresh-task"],
    ],
    javaWebUse: [
      ["Für einen Spring-Fehler", "focused-context"],
      ["Widersprechen sich zwei", "reconcile-context"],
      ["Für eine unabhängige", "fresh-task"],
    ],
    boundary: [
      ["Durch Compaction können", "reconcile-context"],
      ["Ein Kontext-Reset ersetzt", "fresh-task"],
      ["Prompting ist außerdem", "focused-context"],
    ],
  },
  "java-ai-applications": {
    problem: [
      [
        "Ein Support-Endpunkt soll",
        "validated-output",
        "provider-sdk",
        "spring-ai",
        "langchain4j",
        "conversation-context",
        "retrieve-passages",
        "spring-ai-alibaba",
      ],
    ],
    coreConcept: [
      [
        "Spring AI und LangChain4j",
        "spring-ai",
        "langchain4j",
        "validated-output",
        "conversation-context",
        "retrieve-passages",
      ],
      ["Spring AI organisiert", "spring-ai"],
      ["LangChain4j bietet AI", "langchain4j"],
      ["Ein direktes Anbieter-SDK", "provider-sdk"],
      ["Spring AI Alibaba", "spring-ai-alibaba"],
    ],
    javaWebUse: [
      ["Ein Support-Endpunkt", "validated-output", "retrieve-passages"],
      ["Seit 20.", "spring-ai"],
      ["Session Memory", "spring-ai", "conversation-context"],
      ["Streaming gibt", "spring-ai"],
      ["Gesprächshistorie", "conversation-context"],
      ["Prompt Chaining", "spring-ai", "langchain4j", "spring-ai-alibaba"],
      ["Für aktualisierte", "retrieve-passages"],
      ["Für eine Rückfrage", "conversation-context", "retrieve-passages"],
      ["Der Dienst prüft", "validated-output"],
    ],
    boundary: [
      ["Strukturierte Ausgabe", "validated-output"],
      ["ChatMemory wird erst in", "conversation-context"],
      ["Das separate Spring", "spring-ai"],
      [
        "Verfügbare",
        "validated-output",
        "provider-sdk",
        "spring-ai",
        "langchain4j",
        "conversation-context",
        "retrieve-passages",
        "spring-ai-alibaba",
      ],
    ],
  },
  "rag-pipelines": {
    problem: [
      ["Ein Support-Assistent", "missing-evidence"],
      [
        "Mehr Kontext allein",
        "document-preparation",
        "document-access",
        "document-freshness",
        "missing-evidence",
        "hybrid-retrieval",
        "graph-retrieval",
      ],
    ],
    coreConcept: [
      [
        "Retrieval-Augmented",
        "document-preparation",
        "document-access",
        "document-freshness",
        "missing-evidence",
        "hybrid-retrieval",
        "graph-retrieval",
      ],
      ["Die Pipeline bereitet", "document-preparation"],
      ["Hybride Suche kombiniert", "hybrid-retrieval"],
      ["Ein Knowledge Graph", "document-access"],
      ["GraphRAG kann solche", "graph-retrieval"],
    ],
    javaWebUse: [
      ["Eine Spring-Anwendung", "document-preparation"],
      ["Artikelnummern und", "hybrid-retrieval"],
      ["Änderungen und Löschungen", "document-freshness"],
      [
        "Das Team stellt",
        "document-access",
        "document-freshness",
        "missing-evidence",
      ],
    ],
    boundary: [
      ["Doclings HybridChunker", "document-preparation"],
      ["GraphRAG erfordert", "graph-retrieval"],
      ["Berechtigungen müssen vor", "document-access"],
      ["Eine zitierte Quelle", "missing-evidence"],
    ],
  },
  "task-based-model-routing": {
    problem: [["Ein Java-Supportdienst", "routing-policy", "decision-output"]],
    coreConcept: [
      ["Modell-Routing ordnet", "routing-policy"],
      ["Die Anwendung", "decision-output"],
    ],
    javaWebUse: [
      ["Vor dem Modellaufruf", "decision-output"],
      ["Bei fehlenden Fähigkeiten", "routing-policy"],
    ],
    boundary: [
      ["Routing selbst kostet", "routing-policy"],
      ["Typkonforme", "decision-output"],
      ["Bei gleichartigen", "routing-policy"],
    ],
  },
  "ai-content-provenance-and-disclosure": {
    problem: [
      [
        "Eine Webredaktion",
        "visible-disclosure",
        "machine-marking",
        "provenance",
      ],
    ],
    coreConcept: [
      ["Content Credentials nach", "provenance"],
      ["Wasserzeichen oder", "machine-marking"],
      ["Eine sichtbare", "visible-disclosure"],
      ["Der EU AI Act", "visible-disclosure", "machine-marking", "provenance"],
    ],
    javaWebUse: [
      ["Ein", "visible-disclosure", "machine-marking", "provenance"],
      ["Die Redaktion zeigt einen", "visible-disclosure"],
      ["Anbieter- und", "visible-disclosure", "machine-marking", "provenance"],
      ["Beim Export prüft das", "machine-marking"],
    ],
    boundary: [
      ["C2PA macht signierte", "provenance"],
      [
        "Der EU AI Act verlangt",
        "visible-disclosure",
        "machine-marking",
        "provenance",
      ],
      ["C2PA allein ist kein", "provenance"],
    ],
  },
  "web-security-baseline": {
    problem: [
      [
        "Eine allgemeine",
        "agent-security-requirements",
        "verify-agent-security",
      ],
    ],
    coreConcept: [["OWASP Top 10 für", "agent-security-requirements"]],
    javaWebUse: [
      ["Für eine", "agent-security-requirements"],
      ["SAST untersucht Quellcode", "verify-agent-security"],
      ["Die Anwendung validiert", "agent-security-requirements"],
      ["Adversariale Tests", "verify-agent-security"],
      ["Das Team leitet aus dem", "agent-security-requirements"],
    ],
    boundary: [
      ["CSP und Trusted Types", "agent-security-requirements"],
      ["Eine statische", "verify-agent-security"],
    ],
  },
  "coding-agent-context-and-trust-boundaries": {
    problem: [
      ["Ein Coding-Agent kann", "controlled-actions", "untrusted-content"],
    ],
    coreConcept: [["Externe Inhalte bleiben", "untrusted-content"]],
    javaWebUse: [
      ["Bei der Analyse eines", "untrusted-content"],
      ["Das ist von DeepWiki als", "controlled-actions"],
      ["Der Forschungsbefund", "untrusted-content"],
    ],
    boundary: [
      ["Eine Warnung im Prompt", "untrusted-content"],
      ["Rechtebegrenzung und", "controlled-actions"],
    ],
  },
  "protect-secrets-and-sensitive-data-with-ai": {
    problem: [["Prompts, Dateien und", "data-minimization", "secret-storage"]],
    coreConcept: [
      ["Vor dem KI-Einsatz werden", "data-minimization"],
      ["Zugangsdaten bleiben in", "secret-storage"],
    ],
    javaWebUse: [
      ["Für die Fehlersuche an", "data-minimization", "secret-storage"],
    ],
    boundary: [
      ["Eine bloße Anweisung zum", "data-minimization"],
      ["Bei einem offengelegten", "secret-storage"],
    ],
  },
  "local-model-stack-evaluation": {
    problem: [
      [
        "Ein lokales Modell, ein",
        "local-model",
        "local-harness",
        "internal-workflows",
      ],
    ],
    coreConcept: [
      ["Qwen ist eine", "local-model"],
      [
        "Erst eine Pilotierung",
        "local-model",
        "local-harness",
        "internal-workflows",
      ],
    ],
    javaWebUse: [
      ["Ein Team testet eine", "local-harness"],
      ["LM Studio Bionic ist ein", "local-model"],
      ["Ein lokaler Fallback wird", "internal-workflows"],
    ],
    boundary: [
      ["Lokal bedeutet nicht", "local-harness"],
      ["Für produktive", "internal-workflows"],
    ],
  },
  "efficient-model-inference": {
    problem: [
      ["Ein lokaler Assistent", "cache-strategy"],
      ["Modellgewichte und lange", "quantization"],
      ["Ein kleineres Modell ist", "distillation"],
    ],
    coreConcept: [
      ["Ein KV-Cache bewahrt", "cache-strategy"],
      ["Quantisierung reduziert", "quantization"],
      ["Distillation ist dagegen", "distillation"],
    ],
    javaWebUse: [
      ["Ein Spring-Dienst ruft", "cache-strategy"],
      ["Für Quantisierung werden", "quantization"],
      ["Vor einem eigenen", "distillation"],
    ],
    boundary: [
      ["Caches sind weder ein", "cache-strategy"],
      ["Quantisierung kann", "quantization"],
      ["Distillation spart nicht", "distillation"],
      [
        "Keine feste Bitzahl oder",
        "quantization",
        "cache-strategy",
        "distillation",
      ],
    ],
  },
  "coding-agent-interface-selection": {
    problem: [
      ["Ein Agent im Terminal,", "local-or-cloud", "environment-comparison"],
    ],
    coreConcept: [
      ["Codex, Copilot, Claude", "environment-comparison"],
      ["Lokale Ausführung", "local-or-cloud"],
      ["Gemini Gems sind", "environment-comparison"],
    ],
    javaWebUse: [["Das Team lässt dieselbe", "environment-comparison"]],
    boundary: [
      ["Ein lokales Terminal", "local-or-cloud"],
      ["Funktionen und Preise", "environment-comparison"],
    ],
  },
  "spec-driven-development-openspec": {
    problem: [
      [
        "Bei größeren",
        "agent-spec-check",
        "openspec-acceptance",
        "spec-kit-acceptance",
        "kiro-acceptance",
      ],
    ],
    coreConcept: [
      [
        "Spec-Driven Development",
        "agent-spec-check",
        "openspec-acceptance",
        "spec-kit-acceptance",
        "kiro-acceptance",
      ],
      ["OpenSpec hält Proposal,", "openspec-acceptance"],
      ["GitHub Spec Kit", "spec-kit-acceptance"],
      ["Kiro strukturieren", "kiro-acceptance"],
      ["Bei Spec Kit ergänzt", "spec-kit-acceptance"],
      [
        "Im Pilotprojekt zählen",
        "agent-spec-check",
        "openspec-acceptance",
        "spec-kit-acceptance",
        "kiro-acceptance",
      ],
      ["Umfangreichere Frameworks", "agent-spec-check"],
    ],
    javaWebUse: [
      ["Für eine neue", "agent-spec-check"],
      ["Bei OpenSpec liest das", "openspec-acceptance"],
      ["BMAD und GSD sind", "agent-spec-check"],
      [
        "Aktuelle",
        "agent-spec-check",
        "openspec-acceptance",
        "spec-kit-acceptance",
        "kiro-acceptance",
      ],
      ["Bei jeder Variante erhält", "agent-spec-check"],
    ],
    boundary: [
      ["Ein automatischer", "agent-spec-check"],
      ["OpenSpec ist kein", "openspec-acceptance"],
    ],
  },
  "agent-skills-and-commands": {
    problem: [["Ein", "rules-and-permissions", "skill-procedure"]],
    coreConcept: [
      ["Agent Skills ist ein", "skill-procedure"],
      ["Welche Werkzeuge und", "rules-and-permissions"],
      ["Ein wiederverwendbarer", "skill-procedure"],
      ["Dauerhafte Projektregeln", "rules-and-permissions"],
    ],
    javaWebUse: [["Nach mehreren", "skill-procedure"]],
    boundary: [
      ["Das offene Format", "skill-procedure"],
      ["Eine Rollenbeschreibung", "rules-and-permissions"],
      ["Sein retro trennt", "skill-procedure"],
    ],
  },
  "codegraphs-for-large-repos": {
    problem: [
      ["Wo wird ein Java-Service", "agent-code-search", "agent-search-scope"],
    ],
    coreConcept: [
      ["Ein Codegraph hält", "agent-code-search"],
      ["Diese Zugänge ergänzen", "agent-code-search", "agent-search-scope"],
    ],
    javaWebUse: [
      ["Vor dem Umbau eines", "agent-code-search"],
      ["Die gefundenen Aufrufer", "agent-search-scope"],
    ],
    boundary: [
      ["Ein Index kann veralten", "agent-code-search"],
      ["Air Context ist ein", "agent-search-scope"],
      ["Hersteller-Benchmarks", "agent-code-search"],
    ],
  },
  "ui-design-system-workflow": {
    problem: [
      [
        "Wiederkehrende",
        "presentation",
        "usability",
        "accessibility",
        "compare-agent-states",
        "agent-design-input",
      ],
    ],
    coreConcept: [
      ["Penpot verwaltet", "agent-design-input", "compare-agent-states"],
      ["Ein Frontend-Review", "presentation", "usability", "accessibility"],
    ],
    javaWebUse: [
      ["Für eine React", "compare-agent-states", "agent-design-input"],
      ["Der Agent erhält die", "agent-design-input"],
      ["Das Team vergleicht", "presentation", "compare-agent-states"],
      ["Danach erprobt", "usability", "accessibility"],
    ],
    boundary: [
      ["Für eine kleine einmalige", "presentation"],
      ["Ein visueller Skill", "usability", "accessibility"],
    ],
  },
  "test-strength-and-assertions": {
    problem: [
      ["Beispieltests prüfen nur", "extend-ai-tests"],
      ["Auch eine hohe", "mutation-ai-tests"],
      ["KI-generierte Tests", "check-ai-assumptions"],
    ],
    coreConcept: [
      ["Property-based Testing", "extend-ai-tests"],
      ["Mutation Testing", "mutation-ai-tests"],
      ["Zusicherungen beschreiben", "check-ai-assumptions"],
      [
        "Diese Verfahren ergänzen",
        "check-ai-assumptions",
        "extend-ai-tests",
        "mutation-ai-tests",
      ],
    ],
    javaWebUse: [
      ["Für eine", "extend-ai-tests"],
      ["PIT tauscht etwa >= gegen", "mutation-ai-tests"],
      ["JML (Java Modeling", "check-ai-assumptions"],
    ],
    boundary: [
      ["Eine falsch formulierte", "check-ai-assumptions"],
      ["Gleichwertige Mutanten", "mutation-ai-tests"],
      ["JML und Nullability", "check-ai-assumptions"],
      ["jqwik weist seit 1.10 auf", "extend-ai-tests"],
    ],
  },
  "automation-value-and-gates": {
    problem: [
      ["Ein automatisierter", "automation-pilot", "controlled-workflow"],
    ],
    coreConcept: [
      ["Wiederholung, klare", "automation-pilot"],
      ["Ein Workflow hält", "controlled-workflow"],
    ],
    javaWebUse: [
      ["Ein Bot darf einen", "automation-pilot", "controlled-workflow"],
    ],
    boundary: [
      ["Ein Prompt steuert keinen", "controlled-workflow"],
      ["Automatisierung lohnt", "automation-pilot"],
    ],
  },
  "parallel-agent-task-boundaries": {
    problem: [
      ["Ohne Zuständigkeiten", "ownership-and-stop", "delegation-contract"],
    ],
    coreConcept: [
      ["Ein koordinierender Agent", "ownership-and-stop"],
      ["Vor der Delegation werden", "delegation-contract"],
    ],
    javaWebUse: [
      ["Ein Agent untersucht die", "delegation-contract"],
      ["Ein Integrationsbranch", "ownership-and-stop"],
    ],
    boundary: [
      ["Parallelität hilft bei", "ownership-and-stop"],
      ["Rollenbeschreibungen", "delegation-contract"],
    ],
  },
  "token-efficiency-tools": {
    problem: [
      [
        "Lange Terminalausgaben",
        "code-reuse",
        "avoid-extra-steps",
        "context-compression",
        "concise-replies",
        "output-compression",
      ],
    ],
    coreConcept: [
      ["RTK verdichtet typische", "output-compression"],
      ["Headroom komprimiert", "context-compression"],
      ["Caveman bietet", "concise-replies", "output-compression"],
      ["Ponytail vermeidet", "code-reuse", "avoid-extra-steps"],
      [
        "Die Werkzeuge greifen an",
        "code-reuse",
        "avoid-extra-steps",
        "context-compression",
        "concise-replies",
        "output-compression",
      ],
    ],
    javaWebUse: [
      ["Ein Java-/Web-Team", "output-compression"],
      ["Code Mode ergänzt", "output-compression"],
      ["Bei unverändertem", "avoid-extra-steps"],
      ["Für die Antwort", "concise-replies"],
    ],
    boundary: [
      ["Caveman Code wird im", "concise-replies"],
      ["Projektbenchmarks", "code-reuse"],
      ["Vollständige", "output-compression"],
    ],
  },
  "agent-tool-and-mcp-permissions": {
    problem: [
      ["Ein Agent mit pauschalem", "least-privilege", "approval-boundaries"],
    ],
    coreConcept: [
      ["Werkzeuge, Datenquellen", "least-privilege"],
      ["Riskante Aktionen werden", "approval-boundaries"],
    ],
    javaWebUse: [
      ["Ein Rechercheagent darf", "least-privilege"],
      ["Claude Mods erweitern die", "approval-boundaries"],
    ],
    boundary: [["Prompt-Regeln sind keine", "least-privilege"]],
  },
  "agent-protocol-integration": {
    problem: [
      [
        "Ein Java-Service soll",
        "tool-protocol",
        "client-protocol",
        "agent-protocol",
      ],
    ],
    coreConcept: [
      ["MCP verbindet eine", "tool-protocol"],
      ["A2A verbindet", "agent-protocol"],
      ["ACP meint hier Agent", "client-protocol"],
      ["MCP 2026-07-28 führt", "tool-protocol"],
      ["ACP stabilisierte im", "client-protocol"],
      ["Schema-/SDK-Versionen", "tool-protocol", "client-protocol"],
    ],
    javaWebUse: [
      ["Ein Java-Team bietet", "tool-protocol", "agent-protocol"],
      ["Das MCP Java SDK", "tool-protocol"],
      ["Eine gültige Artikel-ID", "tool-protocol"],
    ],
    boundary: [
      ["Eine aktuelle", "tool-protocol"],
      ["Erweiterungen,", "tool-protocol", "client-protocol", "agent-protocol"],
    ],
  },
  "deterministic-agent-verification-gates": {
    problem: [
      ["Der Agent meldet fertig,", "blocking-gates"],
      ["Oder die Tests sind grün,", "eval-complement"],
      [
        "Für diese beiden Probleme",
        "blocking-gates",
        "event-hooks",
        "eval-complement",
      ],
    ],
    coreConcept: [
      ["Harness und CI führen", "blocking-gates"],
      ["Evals ergänzen diese", "eval-complement"],
      ["Shell-Hooks starten", "event-hooks"],
    ],
    javaWebUse: [
      ["Für einen Spring- und", "blocking-gates"],
      ["Ändert der Patch den", "eval-complement"],
      [
        "Technische Checks und",
        "blocking-gates",
        "event-hooks",
        "eval-complement",
      ],
      ["Huntley fordert, auch die", "blocking-gates"],
    ],
    boundary: [
      ["Ein übersprungener oder", "blocking-gates"],
      ["Auch ein Eval kann am", "eval-complement"],
      [
        "Das Team prüft daher",
        "blocking-gates",
        "event-hooks",
        "eval-complement",
      ],
      ["Prompt- oder", "event-hooks"],
    ],
  },
  "agent-evals-and-traces": {
    problem: [
      [
        "Ein Coding-Agent behebt",
        "trace-analysis",
        "representative-evals",
        "regression-feedback",
      ],
    ],
    coreConcept: [
      ["Evals prüfen Agenten an", "representative-evals"],
      ["Traces halten Modell- und", "trace-analysis"],
      ["Eindeutige Regeln prüft", "representative-evals"],
      ["Wiederholte Läufe unter", "regression-feedback"],
      ["Shankar und Husain", "trace-analysis"],
    ],
    javaWebUse: [
      ["Für einen Spring-Endpunkt", "representative-evals"],
      ["Tests prüfen das", "regression-feedback"],
      ["Traces helfen zu prüfen,", "trace-analysis"],
      ["Nach Modell-, Prompt-,", "regression-feedback"],
      ["Sicherheitsfälle", "representative-evals"],
      ["OpenLIT instrumentiert", "trace-analysis"],
      ["NIST TEVV umfasst Testen,", "representative-evals"],
    ],
    boundary: [
      ["Ein hoher Gesamtscore", "representative-evals"],
      ["Traces können sensible", "trace-analysis"],
      ["Evals ergänzen technische", "representative-evals"],
      ["Forschung zu agentischem", "regression-feedback"],
      ["Ein", "trace-analysis"],
    ],
  },
  "dependency-security-assessment": {
    problem: [["Eine neue oder", "agent-dependency", "review-agent-priority"]],
    coreConcept: [
      ["Abhängigkeiten müssen", "agent-dependency", "review-agent-priority"],
    ],
    javaWebUse: [
      ["Vor einem npm- oder", "agent-dependency"],
      ["Schlägt die KI ein Paket", "review-agent-priority"],
    ],
    boundary: [["Ein Scan ohne", "agent-dependency", "review-agent-priority"]],
  },
  "review-and-accept-ai-generated-changes": {
    problem: [
      ["Ein Agent liefert einen", "review-perspectives", "verified-acceptance"],
    ],
    coreConcept: [
      ["Menschen prüfen den Diff", "review-perspectives"],
      ["Projektkonventionen und", "verified-acceptance"],
    ],
    javaWebUse: [
      ["Das Team begrenzt den", "review-perspectives"],
      ["Ein Nachweispaket nennt", "verified-acceptance"],
      ["Ein Designreview prüft", "review-perspectives"],
      ["Reviewbefunde werden am", "verified-acceptance"],
    ],
    boundary: [
      ["Ein Review-Agent kann", "review-perspectives"],
      ["Grüne Tests und Scanner", "verified-acceptance"],
      ["Anthropics Bericht vom", "review-perspectives"],
    ],
  },
  "bug-triage-and-pr-automation": {
    problem: [["Ein Agent, der aus einem", "agent-regression", "agent-pr"]],
    coreConcept: [
      ["Triage, Reproduktion,", "agent-regression"],
      ["Ein Mensch entscheidet", "agent-pr"],
    ],
    javaWebUse: [
      ["Für einen Spring-Bug", "agent-regression"],
      ["Der Agent soll die", "agent-pr"],
    ],
    boundary: [["Unternehmenssysteme,", "agent-pr"]],
  },
  "coding-harness-design": {
    problem: [
      [
        "Ein Agent arbeitet eine",
        "bounded-loops",
        "explicit-transitions",
        "harness-boundaries",
        "resume-run",
        "persist-state",
      ],
    ],
    coreConcept: [
      ["Ein Harness verbindet", "harness-boundaries"],
      ["Für lange Läufe kommen", "resume-run"],
      ["Die interne", "bounded-loops"],
      ["Zustand hält den", "persist-state"],
      ["Graph Engineering macht", "explicit-transitions"],
    ],
    javaWebUse: [
      ["Ein fehlgeschlagener", "bounded-loops"],
      ["Der Agent hält Commit-ID", "persist-state"],
      ["Lässt sich der Fehler", "bounded-loops"],
      ["Nach einer Unterbrechung", "resume-run"],
      ["In Zechners Praxisprojekt", "harness-boundaries"],
      ["ReAct wechselt", "explicit-transitions"],
      ["Karpathys autoresearch", "bounded-loops"],
      ["Das eigene System", "persist-state"],
      ["Wer den Lauf fortsetzt,", "resume-run"],
    ],
    boundary: [
      ["Für eine klar abgegrenzte", "bounded-loops"],
      ["Bei einem Betriebsalarm", "harness-boundaries"],
      ["Ein Abbruch lässt bereits", "resume-run"],
      ["Identität und", "harness-boundaries"],
    ],
  },
  "model-and-api-lifecycle": {
    problem: [
      ["Ein Modell oder eine", "lifecycle-inventory", "evaluated-migration"],
    ],
    coreConcept: [
      ["Modell-IDs, API- und", "lifecycle-inventory"],
      ["Ein Wechsel wird mit", "evaluated-migration"],
    ],
    javaWebUse: [
      ["Ein Java-Team vergleicht", "lifecycle-inventory"],
      ["Erst nach der Auswertung", "evaluated-migration"],
    ],
    boundary: [
      ["Eine kompatible API oder", "evaluated-migration"],
      ["Anbietertermine und", "lifecycle-inventory"],
    ],
  },
  "focused-git-commits": {
    problem: [["Wenn unabhängige", "stage-agent-diff", "split-agent-diff"]],
    coreConcept: [
      ["Ein Commit verknüpft eine", "split-agent-diff"],
      ["Über die Staging Area", "stage-agent-diff"],
    ],
    javaWebUse: [
      ["Bei Änderungen an einem", "split-agent-diff"],
      ["Vor jedem Commit wird", "stage-agent-diff"],
      ["Atomic Commits enthalten", "split-agent-diff"],
      ["git reset --hard verwirft", "stage-agent-diff"],
    ],
    boundary: [["Ein kleiner Commit ist", "split-agent-diff"]],
  },
};
