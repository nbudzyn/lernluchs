import { isBundledAudioPath } from "../../../src/verticals/topics/bundledAudio";
import assets from "../../../src/verticals/topics/podcastAssets.json";
import { describe, expect, it } from "vitest";
import type { TopicSource } from "../../../src/verticals/topics/topicContract";
import { topics } from "../../../src/verticals/topics/topics";

import { validateTopics } from "../../../src/verticals/topics/validateTopics";

// Markierungsschlüssel einer Folge im Sinne des Podcast-Ablaufs: die URL, unter
// der die App das Gehört vor der Übernahme der mitgelieferten Datei gemerkt hat.
function completionKey(source: TopicSource) {
  return source.previousCompletionUrl ?? source.url;
}

// Redaktionelle Abnahme der freigegebenen Ergänzungen aus forContentUpdates.md.
it("represents the three approved additions with distinct applied goals and learning paths", () => {
  const additions = [
    ["rag-pipelines", ["Docling", "Chunking", "Reranking", "GraphRAG"], 6],
    [
      "test-strength-and-assertions",
      ["jqwik", "Mutation", "JML", "Nullability"],
      3,
    ],
    [
      "efficient-model-inference",
      ["KV-Cache", "Quantisierung", "Distillation"],
      3,
    ],
  ] as const;
  for (const [id, concepts, goalCount] of additions) {
    const topic = topics.items.find((item) => item.id === id);
    expect.soft(topic, id).toBeDefined();
    if (!topic) continue;
    for (const concept of concepts)
      expect
        .soft(Object.values(topic.content).join(" "), `${id}: ${concept}`)
        .toContain(concept);
    expect
      .soft(topic.subtopics, `${id}: eigenständige Praxisziele`)
      .toHaveLength(goalCount);
    expect
      .soft(
        topics.paths?.some((path) => path.topicIds.includes(id)),
        `${id}: Lernpfad`,
      )
      .toBe(true);
    expect
      .soft(
        topic.sources.some(
          (source) =>
            source.origin === "primary" && source.mediaType === "text",
        ),
        `${id}: Primärquelle`,
      )
      .toBe(true);
  }
});

it("explains the concrete additions to existing topics without conflating similarly named tools", () => {
  const additions = [
    ["llm-fallibility-and-counterchecks", "Rationalisierung"],
    ["project-documentation-and-checklists", "Zettelkasten"],
    ["research-plan-tasks", "Traceability"],
    ["java-ai-applications", "Streaming"],
    ["web-security-baseline", "SAST"],
    ["coding-agent-context-and-trust-boundaries", "Wiki"],
    ["local-model-stack-evaluation", "LM Studio Bionic"],
    ["coding-agent-interface-selection", "OpenCode"],
    ["spec-driven-development-openspec", "GSD"],
    ["agent-skills-and-commands", "pstack"],
    ["codegraphs-for-large-repos", "DeepWiki"],
    ["module-boundaries-and-public-interfaces", "Deep Modules"],
    ["tdd-for-domain-behavior", "Beyoncé"],
    ["agent-tool-and-mcp-permissions", "Blast Radius"],
    ["agent-protocol-integration", "Zod"],
    ["deterministic-agent-verification-gates", "SpotBugs"],
    ["agent-evals-and-traces", "OpenLIT"],
    ["dependency-security-assessment", "Anti-AI"],
    ["review-and-accept-ai-generated-changes", "Gray Cat"],
    ["coding-harness-design", "ReAct"],
    ["focused-git-commits", "Trunk-Based"],
  ];
  const missing = additions.flatMap(([id, concept]) => {
    const topic = topics.items.find((item) => item.id === id);
    return Object.values(topic?.content ?? {})
      .join(" ")
      .includes(concept)
      ? []
      : [`${id}: ${concept}`];
  });
  expect(missing).toEqual([]);
});

it("keeps verified upload dates for the complete published video catalog", () => {
  const undatedVideos = topics.items.flatMap((topic) =>
    topic.sources
      .filter((source) => source.mediaType === "video" && !source.publishedAt)
      .map((source) => `${topic.id}: ${source.url}`),
  );
  expect(undatedVideos).toEqual([]);
});

it("provides a consistent time estimate or duration for every published source", () => {
  const minutesByUrl = new Map<string, number>();
  for (const topic of topics.items) {
    for (const source of topic.sources) {
      const label = `${topic.id}: ${source.url}`;
      if (source.mediaType === "text") {
        expect
          .soft(
            Number.isSafeInteger(source.readingMinutes) &&
              source.readingMinutes! > 0,
            label,
          )
          .toBe(true);
        if (minutesByUrl.has(source.url))
          expect
            .soft(source.readingMinutes, label)
            .toBe(minutesByUrl.get(source.url));
        minutesByUrl.set(source.url, source.readingMinutes!);
      } else {
        expect
          .soft(source.duration, label)
          .toMatch(/^(?:\d+:)?\d{1,2}:[0-5]\d$/);
      }
    }
  }
});

it("offers the December OpenSpec update as the newest bundled podcast", () => {
  const topic = topics.items.find(
    (item) => item.id === "spec-driven-development-openspec",
  );
  expect(
    topic?.sources.find((source) => source.type === "audio-summary"),
  ).toMatchObject({
    title:
      "Aktualisierung Dezember 2026: KI-Agenten zähmen mit OpenSpec und GSD Core",
    url: "podcasts/spec-driven-development-openspec-update-2026-12.m4a",
    publishedAt: "2026-12-14",
    duration: "23:01",
    origin: "secondary",
    language: "de",
  });
});

it("removes superseded OKF and MCP references and the unavailable Spec Kit history", () => {
  const obsolete =
    /GoogleCloudPlatform\/open-knowledge-format|modelcontextprotocol\/java-sdk\/blob\/main\/(?:ROADMAP|CHANGELOG)\.md|github\/spec-kit\/blob\/main\/docs\/history\.md/;
  expect(
    topics.items
      .flatMap((topic) => topic.sources.map((source) => source.url))
      .filter((url) => obsolete.test(url)),
  ).toEqual([]);
});

// Redaktionelle Abnahme der Quellenprüfung vom 28.11.2026, keine Netztests.
it("explains the November updates and their migration boundaries", () => {
  const requirements = [
    ["open-knowledge-format", ["0.3", "generated.at", "Bundle"]],
    [
      "design-and-legacy-specification",
      ["Malykhin", "Bestandssoftware", "Ausgangszustand"],
    ],
    ["java-ai-applications", ["2.1.0", "2.0.3", "Session Memory", "Dezember"]],
    ["task-based-model-routing", ["DecisionModel", "nicht deterministisch"]],
    ["codegraphs-for-large-repos", ["Air Context", "Cloud"]],
    ["token-efficiency-tools", ["Caveman Code", "Routing", "Telemetrie"]],
    [
      "versioned-library-docs-with-context7",
      ["verified", "aktuelle Dokumentation"],
    ],
    [
      "agent-protocol-integration",
      ["2.2.0", "io.modelcontextprotocol.modern", "1.22.0"],
    ],
    [
      "refactorings-and-migrations-with-openrewrite",
      ["Spring Boot 4", "Lizenz", "Bestandssoftware"],
    ],
    ["model-and-api-lifecycle", ["automatische", "1. Dezember 2026"]],
  ] as const;
  const missing: string[] = [];
  for (const [id, concepts] of requirements) {
    const topic = topics.items.find((item) => item.id === id);
    const text = Object.values(topic?.content ?? {}).join(" ");
    for (const concept of concepts)
      if (!text.includes(concept)) missing.push(`${id}: ${concept}`);
  }
  expect(missing).toEqual([]);
});

// Bewusste redaktionelle Abnahme: exakte Prüfdaten nur an dieser Stelle.
const expectedEditorialDatesByTopic: Record<string, readonly [string, string]> =
  {
    "rag-pipelines": ["2026-12-10", "2027-03-10"],
    "test-strength-and-assertions": ["2026-12-10", "2027-06-10"],
    "efficient-model-inference": ["2026-12-10", "2027-03-10"],
    "human-ai-responsibility": ["2026-11-28", "2027-02-28"],
    "problem-understanding-and-change-boundaries": ["2026-11-28", "2027-02-28"],
    "domain-language-and-complexity": ["2026-11-28", "2027-02-28"],
    "design-and-legacy-specification": ["2026-11-28", "2027-02-28"],
    "standards-and-constraint-rationale": ["2026-11-28", "2027-02-28"],
    "llm-fallibility-and-counterchecks": ["2026-12-10", "2027-03-10"],
    "project-documentation-and-checklists": ["2026-12-10", "2027-03-10"],
    "open-knowledge-format": ["2026-11-28", "2027-02-28"],
    "agents-md": ["2026-11-28", "2027-02-28"],
    "ears-requirements": ["2026-11-28", "2027-05-28"],
    "research-plan-tasks": ["2026-12-10", "2027-03-10"],
    "context-selection-and-reset": ["2026-11-28", "2027-02-28"],
    "java-ai-applications": ["2026-12-10", "2027-03-10"],
    "task-based-model-routing": ["2026-11-28", "2027-02-28"],
    "ai-content-provenance-and-disclosure": ["2026-11-28", "2027-02-28"],
    "web-security-baseline": ["2026-12-10", "2027-03-10"],
    "coding-agent-context-and-trust-boundaries": ["2026-12-10", "2027-03-10"],
    "protect-secrets-and-sensitive-data-with-ai": ["2026-11-28", "2027-05-28"],
    "local-model-stack-evaluation": ["2026-12-10", "2027-03-10"],
    "coding-agent-interface-selection": ["2026-12-10", "2027-03-10"],
    "spec-driven-development-openspec": ["2026-12-10", "2027-03-10"],
    "agent-skills-and-commands": ["2026-12-10", "2027-03-10"],
    "codegraphs-for-large-repos": ["2026-12-10", "2027-03-10"],
    "ui-design-system-workflow": ["2026-11-28", "2027-02-28"],
    "module-boundaries-and-public-interfaces": ["2026-12-10", "2027-03-10"],
    "tdd-for-domain-behavior": ["2026-12-10", "2027-03-10"],
    "archunit-for-java-architecture": ["2026-11-28", "2027-02-28"],
    "automation-value-and-gates": ["2026-11-28", "2027-02-28"],
    "parallel-agent-task-boundaries": ["2026-11-28", "2027-02-28"],
    "git-worktrees-for-isolated-changes": ["2026-11-28", "2027-05-28"],
    "versioned-library-docs-with-context7": ["2026-11-28", "2027-02-28"],
    "token-efficiency-tools": ["2026-11-28", "2027-02-28"],
    "agent-context-handoffs": ["2026-11-28", "2027-02-28"],
    "agent-tool-and-mcp-permissions": ["2026-12-10", "2027-03-10"],
    "agent-protocol-integration": ["2026-12-10", "2027-03-10"],
    "deterministic-agent-verification-gates": ["2026-12-10", "2027-03-10"],
    "agent-evals-and-traces": ["2026-12-10", "2027-03-10"],
    "refactorings-and-migrations-with-openrewrite": [
      "2026-11-28",
      "2027-02-28",
    ],
    "playwright-for-web-flows": ["2026-11-28", "2027-05-28"],
    "web-xss-and-safe-dom": ["2026-11-28", "2027-05-28"],
    "technical-documentation-generation": ["2026-11-28", "2027-05-28"],
    "dependency-security-assessment": ["2026-12-10", "2027-03-10"],
    "review-and-accept-ai-generated-changes": ["2026-12-10", "2027-03-10"],
    "compare-parallel-and-serial-agent-work": ["2026-11-28", "2027-02-28"],
    "bug-triage-and-pr-automation": ["2026-11-28", "2027-02-28"],
    "coding-harness-design": ["2026-12-10", "2027-03-10"],
    "model-and-api-lifecycle": ["2026-11-28", "2027-02-28"],
    "focused-git-commits": ["2026-12-10", "2027-03-10"],
  };

it("keeps the agreed review and revisit dates for all published topics", () => {
  expect(topics.items.map(({ id }) => id).sort()).toEqual(
    Object.keys(expectedEditorialDatesByTopic).sort(),
  );
  for (const topic of topics.items) {
    expect
      .soft([topic.editorial.reviewedAt, topic.editorial.reviewDueAt], topic.id)
      .toEqual(expectedEditorialDatesByTopic[topic.id]);
  }
});

// Redaktionelle Abnahme: konkrete neue Praktiken mit Originalbelegen;
// vorhandene Quellen behalten ihren eigenen bisherigen Prüftag.
const practitionerUpdates = [
  [
    "agent-protocol-integration",
    "Sitzungsmeldungen",
    "https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md",
  ],
  [
    "problem-understanding-and-change-boundaries",
    "zurückspiegeln",
    "https://blog.fsck.com/2026/10/09/what-a-year/",
  ],
  [
    "parallel-agent-task-boundaries",
    "Abhängigkeitsgraph",
    "https://github.com/mattpocock/skills/releases/tag/v1.3.1",
  ],
  [
    "agent-skills-and-commands",
    "resolving-merge-conflicts",
    "https://github.com/mattpocock/skills/releases/tag/v1.3.1",
  ],
  [
    "token-efficiency-tools",
    "Code Mode",
    "https://lucumr.pocoo.org/2026/10/6/codemode/",
  ],
  [
    "coding-harness-design",
    "Unterbrechung",
    "https://mariozechner.at/posts/2026-05-30-shitty-robot/",
  ],
  [
    "coding-harness-design",
    "je Worktree",
    "https://openai.com/index/harness-engineering/",
  ],
  [
    "coding-harness-design",
    "interne Werkzeugschleife",
    "https://addyosmani.com/blog/loop-engineering/",
  ],
  ["coding-harness-design", "Commit-ID", "https://arxiv.org/abs/2611.18571"],
  [
    "coding-harness-design",
    "vereinbarten Messwerten",
    "https://developers.openai.com/blog/production-monitoring-with-codex",
  ],
  [
    "review-and-accept-ai-generated-changes",
    "Mergezahl",
    "https://www.anthropic.com/research/redesigning-source-control",
  ],
  [
    "coding-agent-interface-selection",
    "Spracheingabe",
    "https://simonwillison.net/2026/Oct/9/built-using-my-voice/",
  ],
  [
    "review-and-accept-ai-generated-changes",
    "Nachweispaket",
    "https://addyosmani.com/blog/agentic-code-review/",
  ],
  [
    "context-selection-and-reset",
    "bewusste Verdichtung",
    "https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy",
  ],
  [
    "design-and-legacy-specification",
    "Capture/Replay",
    "https://charity.wtf/p/ai-demands-more-engineering-discipline",
  ],
  [
    "agent-evals-and-traces",
    "Fehleranalyse",
    "https://hamel.dev/blog/posts/evals-faq/index.html",
  ],
  [
    "deterministic-agent-verification-gates",
    "Nix",
    "https://ghuntley.com/agency/",
  ],
] as const;

it("publishes practitioner-led workflow updates with dated primary evidence", () => {
  const violations: string[] = [];
  for (const [id, concept, url] of practitionerUpdates) {
    const topic = topics.items.find((item) => item.id === id);
    if (!topic) {
      violations.push(`${id}: Thema fehlt`);
      continue;
    }
    if (!Object.values(topic.content).join(" ").includes(concept))
      violations.push(`${id}: ${concept} fehlt`);
    if (
      !topic.sources.some(
        (source) =>
          source.url === url &&
          source.origin === "primary" &&
          source.checkedAt >= "2026-10-20" &&
          source.checkedAt <= topic.editorial.reviewedAt,
      )
    )
      violations.push(`${id}: geprüfter Originalbeleg fehlt`);
  }
  expect(violations).toEqual([]);
});

const expandedTopicIds = [
  "task-based-model-routing",
  "ai-content-provenance-and-disclosure",
  "agent-evals-and-traces",
  "model-and-api-lifecycle",
  "agent-protocol-integration",
  "java-ai-applications",
  "domain-language-and-complexity",
  "project-documentation-and-checklists",
  "open-knowledge-format",
  "problem-understanding-and-change-boundaries",
  "design-and-legacy-specification",
  "standards-and-constraint-rationale",
  "llm-fallibility-and-counterchecks",
  "context-selection-and-reset",
  "codegraphs-for-large-repos",
  "token-efficiency-tools",
  "coding-agent-interface-selection",
  "agent-skills-and-commands",
  "spec-driven-development-openspec",
  "automation-value-and-gates",
  "web-security-baseline",
  "ui-design-system-workflow",
  "technical-documentation-generation",
  "bug-triage-and-pr-automation",
  "local-model-stack-evaluation",
  "coding-harness-design",
];

it("publishes current development topics with distinct concepts and sources", () => {
  // Redaktionelle Abnahme: neue Lösungen und die freigegebenen Ergänzungen.
  for (const [id, concepts] of [
    ["task-based-model-routing", ["Routing", "Jev", "Clef", "Rückfall"]],
    [
      "ai-content-provenance-and-disclosure",
      ["C2PA", "Wasserzeichen", "EU AI Act", "Anbieter", "Betreiber"],
    ],
    ["human-ai-responsibility", ["EU AI Act", "Einsatzzweck"]],
    ["agent-skills-and-commands", ["gelegentlich", "Projektregeln"]],
    [
      "standards-and-constraint-rationale",
      ["projektspezifische", "automatisiert", "vertikale", "Modulgrenze"],
    ],
    [
      "archunit-for-java-architecture",
      ["vertikale", "Bestellung", "öffentliche", "Zyklen"],
    ],
    [
      "coding-harness-design",
      [
        "Loop Engineering",
        "Graph Engineering",
        "Fortschritt",
        "Zustand",
        "Memory",
        "Orchestrierung",
      ],
    ],
    ["deterministic-agent-verification-gates", ["Hooks", "modellbasierte"]],
    ["agent-evals-and-traces", ["Testdatenkontamination", "Regelumgehung"]],
    ["coding-agent-interface-selection", ["Dots"]],
    ["domain-language-and-complexity", ["Wiederverwendung"]],
    ["review-and-accept-ai-generated-changes", ["Projektkonventionen"]],
  ] as const) {
    const topic = topics.items.find((item) => item.id === id);
    expect.soft(topic, id).toBeDefined();
    if (!topic) continue;
    const text = Object.values(topic.content).join(" ");
    expect
      .soft(
        concepts.filter((concept) => !text.includes(concept)),
        id,
      )
      .toEqual([]);
  }
  for (const id of [
    "problem-understanding-and-change-boundaries",
    "standards-and-constraint-rationale",
    "archunit-for-java-architecture",
  ]) {
    const topic = topics.items.find((item) => item.id === id)!;
    expect
      .soft(Object.values(topic.content).join(" "), id)
      .not.toMatch(/Schicht/);
  }
  for (const id of [
    "task-based-model-routing",
    "ai-content-provenance-and-disclosure",
  ]) {
    const topic = topics.items.find((item) => item.id === id);
    if (!topic) continue;
    expect
      .soft(
        topic.sources.some((source) => source.origin === "primary"),
        id,
      )
      .toBe(true);
    expect
      .soft(
        topic.sources.some((source) => source.origin === "secondary"),
        id,
      )
      .toBe(true);
    expect.soft(topic.title, id).not.toMatch(/prüfen|verstehen/i);
    expect.soft(topic.everydayAnchor, id).not.toMatch(/prüfen|verstehen/i);
    expect
      .soft(
        // Ergänzte Podcasts datieren keine fachliche Prüfung des Thementexts um.
        topic.sources
          .filter((source) => source.mediaType !== "audio")
          .every((source) => source.checkedAt <= topic.editorial.reviewedAt),
        id,
      )
      .toBe(true);
  }
  const context = topics.items.find(
    (item) => item.id === "context-selection-and-reset",
  )!;
  expect
    .soft(
      context.sources.find(
        (source) =>
          source.url ===
          "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5",
      ),
    )
    .toMatchObject({
      origin: "primary",
      mediaType: "text",
      checkedAt: "2026-11-28",
    });
  for (const [id, title, anchorTerm] of [
    [
      "problem-understanding-and-change-boundaries",
      "Problem, Ziel und Änderungsumfang klären",
      "genug",
    ],
    [
      "spec-driven-development-openspec",
      "Spec-Driven Development mit OpenSpec, Spec Kit und Kiro",
      "Chat",
    ],
    [
      "parallel-agent-task-boundaries",
      "Subagents mit klaren Aufgaben und Zuständigkeiten einsetzen",
      "verantwortet",
    ],
    [
      "agent-skills-and-commands",
      "Agent Skills für wiederkehrende Entwicklungsabläufe",
      "Skill",
    ],
    [
      "versioned-library-docs-with-context7",
      "Context7 für versionsbezogene Bibliotheksdokumentation",
      "Bibliotheksversion",
    ],
    [
      "local-model-stack-evaluation",
      "Lokale KI-Stacks mit Qwen, Hermes und Bionic",
      "lokal",
    ],
    [
      "token-efficiency-tools",
      "Tokenverbrauch mit RTK, Headroom, Caveman und Ponytail reduzieren",
      "Tokens",
    ],
  ]) {
    const topic = topics.items.find((item) => item.id === id);
    expect.soft(topic?.title, id).toBe(title);
    expect.soft(topic?.everydayAnchor, id).toContain(anchorTerm);
  }
  for (const topic of topics.items.filter((item) =>
    [
      "problem-understanding-and-change-boundaries",
      "spec-driven-development-openspec",
      "parallel-agent-task-boundaries",
    ].includes(item.id),
  )) {
    const secondary = topic.sources.filter(
      (source) => source.origin === "secondary",
    );
    const firstOther = secondary.findIndex(
      (source) => source.mediaType !== "audio",
    );
    if (firstOther >= 0) {
      expect
        .soft(
          secondary
            .slice(firstOther)
            .every((source) => source.mediaType !== "audio"),
          topic.id + ": Podcasts zuerst",
        )
        .toBe(true);
    }
  }
  const invalidAnchors = topics.items
    .filter((topic) => {
      const anchor = topic.everydayAnchor;
      return typeof anchor !== "string" || !anchor.trim().endsWith(".");
    })
    .map((topic) => topic.id);
  expect.soft(invalidAnchors, "Nicht vollständige Alltagsanker").toEqual([]);

  expect
    .soft(
      topics.items.find(
        (item) => item.id === "protect-secrets-and-sensitive-data-with-ai",
      )?.everydayAnchor,
    )
    .toBe("Der Agent pusht meinen API-Key auf GitHub.");

  expect
    .soft(
      topics.items.find((item) => item.id === "agent-evals-and-traces")
        ?.everydayAnchor,
    )
    .toBe(
      "Bei derselben Aufgabe liefert mein Agent mal gute Ergebnisse und mal Murks.",
    );
  // Bewusste redaktionelle Bindung: diese Beispiele müssen agentisches Coding adressieren.
  for (const [id, field, required] of [
    ["spec-driven-development-openspec", "problem", "geprüften Umsetzung"],
    ["agent-evals-and-traces", "javaWebUse", "Spring-Endpunkt"],
    ["refactorings-and-migrations-with-openrewrite", "problem", "Coding-Agent"],
    ["technical-documentation-generation", "problem", "Coding-Agent"],
  ] as const) {
    const topic = topics.items.find((item) => item.id === id)!;
    expect.soft(topic.content[field], id).toContain(required);
  }
  // Redaktionelle Abnahme: Die vereinbarten neuen Aspekte je Thema absichern.
  for (const [id, concepts] of [
    [
      "agent-evals-and-traces",
      ["Traces", "Toolabläufe", "LLM-Judge", "Regressionen"],
    ],
    ["coding-harness-design", ["Wiederaufnahme", "Abbruch", "Budget"]],
    [
      "codegraphs-for-large-repos",
      ["Codegraph", "semantische Suche", "Codeabschnitte"],
    ],
    ["spec-driven-development-openspec", ["converge", "fehlende Anforderung"]],
    [
      "coding-agent-interface-selection",
      ["Junie", "Cloud", "Modellverarbeitung"],
    ],
    ["agent-skills-and-commands", ["Agent Skills", "bedarfsgerecht", "Evals"]],
    [
      "review-and-accept-ai-generated-changes",
      ["zweite", "Review-Agent", "Review-Aufwand"],
    ],
    ["deterministic-agent-verification-gates", ["Evals", "Bewertungsmaßstäbe"]],
    [
      "agent-protocol-integration",
      ["MCP", "A2A", "ACP", "2026-07-28", "2025-11-25"],
    ],
    ["model-and-api-lifecycle", ["Abkündigungen", "Regression", "Rückfall"]],
    [
      "java-ai-applications",
      [
        "Spring AI",
        "LangChain4j",
        "Quarkus",
        "SDK",
        "2.0.3",
        "2.1.0",
        "angekündigt",
      ],
    ],
  ] as const) {
    const topic = topics.items.find((item) => item.id === id);
    expect.soft(topic, id).toBeDefined();
    if (!topic) continue;
    const text = Object.values(topic.content).join(" ");
    expect
      .soft(
        concepts.filter((concept) => !text.includes(concept)),
        id,
      )
      .toEqual([]);
    expect.soft(topic.editorial, id).toMatchObject({
      status: "active",
    });
    expect
      .soft(
        topic.sources.some((source) => source.origin === "primary"),
        id,
      )
      .toBe(true);
    expect
      .soft(
        // Ergänzende Sekundärquellen werden unabhängig vom Thementext geprüft.
        topic.sources
          .filter((source) => source.origin === "primary")
          .every((source) => source.checkedAt <= topic.editorial.reviewedAt),
        id,
      )
      .toBe(true);
    if (id === "agent-evals-and-traces") {
      expect
        .soft(
          topic.sources.map((source) => source.url),
          id,
        )
        .toContain(
          "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
        );
      expect.soft(topic.editorial, id).toMatchObject({
        publishedAt: "2026-10-07",
      });
      expect
        .soft(
          topic.sources.some((source) => source.origin === "secondary"),
          id,
        )
        .toBe(true);
      expect
        .soft(
          topic.sources.map((source) => source.url),
          id,
        )
        .toContain(
          "https://www.testmuai.com/blog/build-trustworthy-ai-agents/",
        );
    }
  }
});

it("sources tool-specific token guidance and the supplementary video", () => {
  const tokenTopic = topics.items.find(
    (item) => item.id === "token-efficiency-tools",
  )!;
  for (const url of [
    "https://github.com/headroomlabs-ai/headroom",
    "https://github.com/DietrichGebert/ponytail",
  ])
    expect
      .soft(
        tokenTopic.sources.map((source) => source.url),
        url,
      )
      .toContain(url);
  expect.soft(tokenTopic.content.coreConcept).toContain("unnötigen Code");
  expect
    .soft(
      tokenTopic.sources.find(
        (source) =>
          source.url === "https://www.youtube.com/watch?v=vq70qWphRfk",
      ),
    )
    .toMatchObject({
      mediaType: "video",
      origin: "secondary",
      duration: "6:57",
      checkedAt: "2026-10-03",
    });
});

it("uses the current sandbox-security source for agent tool permissions", () => {
  const topic = topics.items.find(
    (item) => item.id === "agent-tool-and-mcp-permissions",
  );
  expect(topic?.sources.map((source) => source.url)).toContain(
    "https://developers.openai.com/api/docs/guides/agents-api/environments/security",
  );
  expect(topic?.sources.map((source) => source.url)).not.toContain(
    "https://developers.openai.com/api/docs/guides/agent-builder-safety",
  );
});

describe("public content topics", () => {
  it.each([
    [
      "agent-skills-and-commands",
      "https://developers.openai.com/plugins/build/skills",
    ],
    [
      "spec-driven-development-openspec",
      "https://openspec.dev/docs/schemas/spec-driven",
    ],
    [
      "automation-value-and-gates",
      "https://developers.openai.com/api/docs/guides/agents/guardrails-approvals",
    ],
    [
      "web-security-baseline",
      "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    ],
    [
      "web-security-baseline",
      "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/",
    ],
    [
      "web-security-baseline",
      "https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/",
    ],
    [
      "web-security-baseline",
      "https://top10.owasp.org/2025/A05_2025-Injection/",
    ],
  ])("links the focused source for %s", (topicId, sourceUrl) => {
    const topic = topics.items.find((item) => item.id === topicId);
    expect(topic?.sources.some((source) => source.url === sourceUrl)).toBe(
      true,
    );
  });

  it("links the context-management source used by the new learning check", () => {
    const item = topics.items.find(
      (candidate) => candidate.id === "context-selection-and-reset",
    );
    expect(
      item?.sources.some(
        (source) =>
          source.url ===
          "https://docs.github.com/en/copilot/concepts/agents/copilot-cli/context-management",
      ),
    ).toBe(true);
  });

  it("includes the phase-separation source for Research, Plan and Tasks", () => {
    const item = topics.items.find(
      (candidate) => candidate.id === "research-plan-tasks",
    );
    expect(
      item?.sources.some(
        (source) =>
          source.url ===
          "https://docs.github.com/en/copilot/tutorials/optimize-ai-usage",
      ),
    ).toBe(true);
  });

  it("marks written sources as text independently of audio and video providers", () => {
    expect(
      topics.items.every((item) =>
        item.sources
          .filter((source) => !["audio", "video"].includes(source.mediaType))
          .every((source) => source.mediaType === "text"),
      ),
    ).toBe(true);
    expect(
      topics.items
        .flatMap((item) => item.sources)
        .filter((source) => source.mediaType === "text").length,
    ).toBeGreaterThan(0);
  });
  it("provides audio sources with titles and valid delivery URLs", () => {
    const audioSources = topics.items.flatMap((item) =>
      item.sources
        .filter((source) => source.mediaType === "audio")
        .map((source) => ({ topicId: item.id, source })),
    );
    expect(audioSources.length).toBeGreaterThan(0);
    for (const { topicId, source } of audioSources) {
      expect
        .soft(
          topics.items.some((topic) => topic.id === topicId),
          topicId + ": " + source.url + ": Themenreferenz",
        )
        .toBe(true);
      expect
        .soft(
          source.title.trim(),
          topicId + ": " + source.url + ": Quellentitel",
        )
        .not.toBe("");
      expect
        .soft(
          source.url,
          topicId +
            ": " +
            source.url +
            ": HTTPS- oder mitgelieferte Audioquelle",
        )
        .toMatch(/^(?:https:\/\/|podcasts\/[a-z0-9-]+\.m4a$)/);
    }
  });
  it("ships every NotebookLM podcast and preserves its completion key", () => {
    const notebookUrl =
      /^https:\/\/(?:notebook\.google\.com|notebooklm\.link\.google|notebooklm\.google\.com)\//;
    const sources = topics.items.flatMap((topic) =>
      topic.sources.map((source) => ({ topicId: topic.id, source })),
    );
    const episodes = sources.filter(({ source }) =>
      isBundledAudioPath(source.url),
    );
    // 80 migrierte Folgen plus 24 Aktualisierungsfolgen vom Dezember 2026.
    expect(
      episodes.filter(({ source }) => notebookUrl.test(completionKey(source)))
        .length,
    ).toBeGreaterThanOrEqual(104);
    expect(Object.keys(assets).sort()).toEqual(
      episodes.map(({ source }) => source.url).sort(),
    );
    expect(
      sources.filter(
        ({ source }) =>
          source.type === "audio-summary" && notebookUrl.test(source.url),
      ),
    ).toEqual([]);
    for (const { topicId, source } of episodes) {
      expect
        .soft(source.url, source.title)
        .toMatch(/^podcasts\/[a-z0-9-]+\.m4a$/);
      expect
        .soft(source.publishedAt, source.title)
        .toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const update = source.url.match(
        /^podcasts\/[a-z0-9-]+-update-(\d{4}-\d{2})\.m4a$/,
      );
      if (update) {
        // Übernahme nach Podcast-Ablauf: Dateiname beim Thema, Titel mit
        // Aktualisierungsmonat, Veröffentlichung im selben Monat.
        expect
          .soft(source.url.startsWith(`podcasts/${topicId}-`), source.url)
          .toBe(true);
        expect
          .soft(source.title, source.title)
          .toMatch(/^Aktualisierung \p{L}+ \d{4}: .+/u);
        expect
          .soft((source.publishedAt ?? "").slice(0, 7), source.title)
          .toBe(update[1]);
      }
      const asset = assets[source.url as keyof typeof assets];
      expect.soft(asset?.size, source.url).toBeGreaterThan(0);
      expect.soft(asset?.tag, source.url).toMatch(/^podcasts-\d{3,}$/);
      expect.soft(asset?.sha256, source.url).toMatch(/^[a-f0-9]{64}$/);
      expect
        .soft(asset?.filename, source.url)
        .toBe(source.url.slice(9, -4) + "-" + asset?.sha256 + ".m4a");
    }
  });
  it("places each adopted update podcast first and retains earlier secondary sources", () => {
    // Bewusste redaktionelle Abnahme: je Thema die geprüfte Laufzeit, der
    // Markierungsschlüssel der übernommenen Folge und alle bisherigen
    // Sekundärquellen.
    const cases = [
      {
        topicId: "research-plan-tasks",
        duration: "20:31",
        checkedAt: "2026-12-10",
        completionUrl:
          "https://notebook.google.com/notebook/8932be36-08e1-4ce6-ab5c-70d96050e9a5/artifact/d85b9288-45d3-42e8-a724-7019628c189e",
        earlier: [
          "https://notebook.google.com/notebook/4d11bf4c-c3b3-4f0e-a69e-8dc0be511835/artifact/13a375b4-f5fd-4e99-aa84-9c0565a3b164",
          "https://notebook.google.com/notebook/e8f2213d-6d4e-4a47-a523-fd9163a6a96e/artifact/afab811e-4bd2-4fb2-96fc-59406ac984be",
          "https://www.youtube.com/watch?v=JDX-ljnaW2A",
          "https://www.youtube.com/watch?v=xJQuF02NAK8",
          "https://www.youtube.com/watch?v=WNx-s-RxVxk",
          "https://www.youtube.com/watch?v=kZ-zzHVUrO4",
        ],
      },
      {
        topicId: "spec-driven-development-openspec",
        duration: "23:01",
        checkedAt: "2026-12-14",
        completionUrl:
          "https://notebook.google.com/notebook/d8b4ab5b-d42d-481c-8fc6-f87c46644aa4/artifact/d0eb12a0-f536-4e73-a0b5-c5f488d71c0d",
        earlier: [
          "https://notebook.google.com/notebook/f2b52aa6-b183-418f-9ccd-4704b4215e03/artifact/e80d0eaf-1012-486f-8987-e9ae47e3aaa6",
          "https://notebook.google.com/notebook/e3f5dc74-c796-45e0-bd67-c188051843ab/artifact/a1c155d2-5eab-487b-bf11-f5cdbd5c260d",
          "https://notebook.google.com/notebook/b660f74e-9aa5-422a-bfca-f4b5935c11c0/artifact/fe6aa068-4945-4013-a02f-52cc1db8b771",
          "https://notebooklm.link.google/wZfxiPXJMLxP",
          "https://www.youtube.com/watch?v=P4EwAIflyq8",
          "https://www.youtube.com/watch?v=YHPMs252Opc",
          "https://www.youtube.com/watch?v=raPTOBUpc3M",
          "https://www.youtube.com/watch?v=fsVX9OfkFi0",
          "https://www.youtube.com/watch?v=z6MWGIa-bos",
          "https://www.youtube.com/watch?v=qQZENQkraT4",
        ],
      },
      {
        topicId: "review-and-accept-ai-generated-changes",
        duration: "22:12",
        checkedAt: "2026-12-14",
        completionUrl:
          "https://notebook.google.com/notebook/1ce24fc9-14d0-4e79-a424-777a67b7c345/artifact/3ef17aff-d4ca-49f1-8c64-7aea35804e49",
        earlier: [
          "https://notebook.google.com/notebook/2200aa61-91d2-4de3-9aab-8b25c22404af/artifact/706621fe-3e55-41b7-9329-2c35c63d6068",
          "https://www.youtube.com/watch?v=b35FvjoUqUs",
          "https://www.youtube.com/watch?v=As2xy_cSx00",
          "https://www.youtube.com/watch?v=X0UI0O8YzJM",
          "https://www.youtube.com/watch?v=c57vAe-mMLo",
        ],
      },
      {
        topicId: "agent-tool-and-mcp-permissions",
        duration: "26:02",
        checkedAt: "2026-12-15",
        completionUrl:
          "https://notebook.google.com/notebook/a6e77e9b-9cd3-4248-8296-3a967955317a/artifact/155c8b9d-e872-4d64-8051-92b202842848",
        earlier: [
          "https://notebooklm.link.google/LJGcfxbqoCLN",
          "https://www.youtube.com/watch?v=n9OiWOeyU-E&t=600s",
          "https://www.youtube.com/watch?v=pGce9T4E5Yw",
          "https://www.youtube.com/watch?v=NH0plIdqDMk",
          "https://www.youtube.com/watch?v=xHJ0_Vm7lK8",
        ],
      },
      {
        topicId: "agent-protocol-integration",
        duration: "17:25",
        checkedAt: "2026-12-15",
        completionUrl:
          "https://notebook.google.com/notebook/ca6c4816-af09-4da1-8f38-afaaec60bfb0/artifact/6447778c-e9df-46b6-976e-38f392fc641d",
        earlier: [
          "https://notebook.google.com/notebook/e9f155a3-f255-4421-8bf3-d5e76ce25f6c/artifact/2b130ae9-f16f-49ed-9ec0-5a945604250c",
          "https://notebook.google.com/notebook/eaa1e619-f45e-4055-bb61-5bab8de704bf/artifact/dadbcad1-8cc5-4279-8474-199ff40295a1",
          "https://notebooklm.link.google/fmEZjflpZjTm",
          "https://www.infoq.com/news/2026/08/mcp-stateless-gateway/",
        ],
      },
      {
        topicId: "versioned-library-docs-with-context7",
        duration: "14:01",
        checkedAt: "2026-11-29",
        completionUrl:
          "https://notebook.google.com/notebook/0d96e3fa-020b-410b-8a4f-625e6351cfc5/artifact/e9e9fa64-45a8-4be7-852d-dddf96096736",
        earlier: [
          "https://notebooklm.link.google/8eFGLrldN073",
          "https://www.youtube.com/watch?v=9RiTjWRT8kA",
          "https://www.youtube.com/watch?v=Tk4y63IsA4s",
          "https://www.youtube.com/watch?v=IJipWGrElhE",
          "https://www.youtube.com/watch?v=-ls0D-rtET4",
        ],
      },
      {
        topicId: "task-based-model-routing",
        duration: "23:30",
        checkedAt: "2026-11-03",
        completionUrl:
          "https://notebook.google.com/notebook/e0ee0994-81f4-4a2b-88a3-832438ac23a9/artifact/a1c6561d-bed3-42e2-870f-f6540e111095",
        earlier: [
          "https://notebooklm.link.google/cMwKUNuKYShC",
          "https://www.ibm.com/think/topics/agent-gateway",
          "https://www.youtube.com/watch?v=cdvNTmDIvec",
        ],
      },
      {
        topicId: "model-and-api-lifecycle",
        duration: "21:11",
        checkedAt: "2026-11-28",
        completionUrl:
          "https://notebook.google.com/notebook/5baa409a-dcbf-4afb-858c-7508f2411dba/artifact/221e6e34-b7f9-48c6-b429-515667650442",
        earlier: [
          "https://notebook.google.com/notebook/4db1470e-29f0-46d0-a10f-79c2d6a5d232/artifact/0efb3e6f-d82e-4913-b717-1eb581ebb103",
          "https://notebooklm.link.google/dJnOZfMw39BC",
          "https://martinfowler.com/articles/gen-ai-patterns/",
        ],
      },
      {
        topicId: "refactorings-and-migrations-with-openrewrite",
        duration: "18:12",
        checkedAt: "2026-11-28",
        completionUrl:
          "https://notebook.google.com/notebook/36d5b562-aed2-4927-85ea-eccb53409037/artifact/7a6fd3f0-fcc1-4fa3-9c16-e7e91655a9d3",
        earlier: [
          "https://notebook.google.com/notebook/4a21743d-3270-4920-a694-4c25f4e531e3/artifact/d63f9455-4c09-4a79-97d9-fe08f6f6dccc",
          "https://notebooklm.link.google/koj4x9y1KFDR",
          "https://www.youtube.com/watch?v=e4R6AZHpAD8",
          "https://www.youtube.com/watch?v=6LGL64AwEEY",
          "https://www.youtube.com/watch?v=50mhP1SBTis",
        ],
      },
      {
        topicId: "design-and-legacy-specification",
        duration: "12:58",
        checkedAt: "2026-11-28",
        completionUrl:
          "https://notebook.google.com/notebook/8382adb5-cf70-4292-8606-063ded9faec9/artifact/b4a39ffa-e0bc-4176-82f7-e7b3e0b9613a",
        earlier: [
          "https://notebook.google.com/notebook/e3146540-4862-4f85-a548-e13ceb9b0ad6/artifact/10bf36a3-b005-438a-ae65-35c950f738eb",
          "https://notebooklm.link.google/FkCKFPc1qhmF",
          "https://www.youtube.com/watch?v=3wPZGfSiWYw",
          "https://www.youtube.com/watch?v=2q5PdGdlL8Y",
          "https://www.youtube.com/watch?v=P_6eDL1aqtA&t=411s",
          "https://www.youtube.com/watch?v=UiU6khrBuV8",
        ],
      },
      {
        topicId: "coding-agent-context-and-trust-boundaries",
        duration: "21:15",
        checkedAt: "2026-12-11",
        completionUrl:
          "https://notebook.google.com/notebook/d61caa5a-e1c8-40a5-9209-7590fe1406ea/artifact/5ca6409f-b16b-4d67-a4c2-28cc90823a4b",
        earlier: [
          "https://notebook.google.com/notebook/abd9c365-49cd-42c2-b847-0e628eaf9f3d/artifact/374d1ad8-f7a8-4fa0-af3c-87f76e92ad4d",
          "https://notebook.google.com/notebook/b48701c3-1b7f-47f7-9725-242e0a8f22e8/artifact/eb2c1bae-2423-483a-b5ad-2289bd1afca4",
          "https://www.youtube.com/watch?v=sPQfn_nGr30",
          "https://www.youtube.com/watch?v=5ZA1lTxTH3c",
          "https://www.youtube.com/watch?v=jrHRe9lSqqA",
          "https://www.youtube.com/watch?v=NH0plIdqDMk",
        ],
      },
      {
        topicId: "archunit-for-java-architecture",
        duration: "27:55",
        checkedAt: "2026-11-03",
        completionUrl:
          "https://notebook.google.com/notebook/39e76abf-63e1-41df-a746-72e302f6fca7/artifact/226c754e-e40c-4794-99c5-071552ed5e6e",
        earlier: [
          "https://notebooklm.link.google/mNsAbcCSJbuy",
          "https://www.youtube.com/watch?v=hcT2yZRxRvg",
          "https://www.youtube.com/watch?v=FAykZTP4Aa4",
          "https://www.youtube.com/watch?v=ef0lUToWxI8",
          "https://www.youtube.com/watch?v=sGmhaizFcEA",
        ],
      },
      {
        topicId: "module-boundaries-and-public-interfaces",
        duration: "15:34",
        checkedAt: "2026-12-14",
        completionUrl:
          "https://notebook.google.com/notebook/779e6442-9464-41b9-97bd-329f3b586503/artifact/184ac698-1038-4354-9c54-4180d733e14b",
        earlier: [
          "https://notebook.google.com/notebook/98fbbd83-2a48-45f4-94b0-9bd075155d3c/artifact/c9fe67f9-c3f3-4e84-9435-8064fc4c77d6",
          "https://notebooklm.link.google/3gLdqqbwL36m",
          "https://www.youtube.com/watch?v=6PuLzd5rvAc",
          "https://www.youtube.com/watch?v=3KP5YiKLkeo",
          "https://www.youtube.com/watch?v=MGX-JfMl9-Y",
          "https://www.youtube.com/watch?v=89tplxrXJTU",
        ],
      },
      {
        topicId: "web-security-baseline",
        duration: "22:18",
        checkedAt: "2026-12-11",
        completionUrl:
          "https://notebook.google.com/notebook/6a29a120-dc04-449a-bbf3-972a298350a2/artifact/3080bda7-4c2f-44b8-a936-6a1445ab79d1",
        earlier: [
          "https://notebook.google.com/notebook/02ced92f-9fe2-4d16-a43e-a138710f57a8/artifact/12778ed9-d818-4571-87cb-84b49cbd328e",
          "https://notebooklm.link.google/XF3Q0l2PVblq",
          "https://www.youtube.com/watch?v=R1KSXSd_lmk",
          "https://www.youtube.com/watch?v=qzvfKXynk-I",
          "https://www.youtube.com/watch?v=soFWS8NBcSU",
          "https://www.youtube.com/watch?v=5ZA1lTxTH3c",
        ],
      },
      {
        topicId: "protect-secrets-and-sensitive-data-with-ai",
        duration: "15:07",
        checkedAt: "2026-11-03",
        completionUrl:
          "https://notebook.google.com/notebook/96789260-2d66-465c-b6ad-5beb35a81cb1/artifact/bd596799-dc7a-40f1-9dc2-665bc89f2116",
        earlier: [
          "https://notebook.google.com/notebook/ffcf3f8a-7112-4ece-a5d0-7ca0440b8eda/artifact/eb19995d-ec09-4d27-8736-7f5266fd741d",
          "https://www.youtube.com/watch?v=yS0rEzcXfm4",
          "https://www.youtube.com/watch?v=BqekRTA6VCs",
          "https://www.youtube.com/watch?v=kyJ1vd7yEPc",
          "https://www.youtube.com/watch?v=LyfG7SGRiZA",
        ],
      },
      {
        topicId: "local-model-stack-evaluation",
        duration: "23:13",
        checkedAt: "2026-12-14",
        completionUrl:
          "https://notebook.google.com/notebook/a0547c09-2cd1-41ba-becb-657b9bfd4204/artifact/77a6798b-8138-4f2b-be98-0b6d4ac6d1ce",
        earlier: [
          "https://notebook.google.com/notebook/ccc77b9c-48ac-4ee7-bb75-fe264f6228b7/artifact/4245dcff-163b-4952-8567-c07a1502e464",
          "https://notebooklm.link.google/ecxzpX9FMo7r",
          "https://www.youtube.com/watch?v=M1j_uRqKMKI",
          "https://www.youtube.com/watch?v=i96JY0zzEZg",
          "https://www.youtube.com/watch?v=UtSSMs6ObqY",
          "https://www.youtube.com/watch?v=MAZUI4jGlU8",
        ],
      },
      {
        topicId: "dependency-security-assessment",
        duration: "17:14",
        checkedAt: "2026-12-14",
        completionUrl:
          "https://notebook.google.com/notebook/b806d9d6-2eaa-407a-a824-558f0cac4001/artifact/db278586-114a-4d63-81db-456921d9b249",
        earlier: [
          "https://notebook.google.com/notebook/57153066-87f3-4699-b975-8c4e0f307656/artifact/06d1d220-3c64-4a3d-82ae-1cf47587f972",
          "https://notebooklm.link.google/HEqpUp9TtMsa",
          "https://www.youtube.com/watch?v=2cEKEEJraDk",
          "https://www.youtube.com/watch?v=7IoXciSucw4",
          "https://www.youtube.com/watch?v=ee-jtLAmGnI",
          "https://www.youtube.com/watch?v=WqvCJLpwExY",
        ],
      },
      {
        topicId: "llm-fallibility-and-counterchecks",
        duration: "22:13",
        checkedAt: "2026-12-10",
        completionUrl:
          "https://notebook.google.com/notebook/40b88499-eada-41b2-8851-766b43c0c6c2/artifact/733c58c3-cba9-4400-b326-dd75d25923e0",
        earlier: [
          "https://notebook.google.com/notebook/6e4945e5-4da3-451f-a55f-567d0752d498/artifact/d1d3e847-c26d-4e7a-94c3-869278079ad9",
          "https://notebooklm.link.google/oHeFwonSdM7H",
          "https://www.youtube.com/watch?v=-ttJuqi8Rho",
          "https://www.youtube.com/watch?v=cfqtFvWOfg0",
          "https://www.youtube.com/watch?v=bNRhppHct54",
          "https://www.youtube.com/watch?v=005JLRt3gXI",
        ],
      },
      {
        topicId: "token-efficiency-tools",
        duration: "23:22",
        checkedAt: "2026-11-28",
        completionUrl:
          "https://notebook.google.com/notebook/2bd3ad40-6db7-4ef5-8dac-350448099a89/artifact/d6ff40b6-78ec-47f6-bf4c-1d58bd14af6d",
        earlier: [
          "https://notebooklm.link.google/PfVKsYCYeOHz",
          "https://www.youtube.com/watch?v=vq70qWphRfk",
          "https://www.youtube.com/watch?v=3BHcuLZhZgM",
          "https://www.youtube.com/watch?v=_Fo9hfgTlMw",
          "https://www.youtube.com/watch?v=fgIbgHMwtWg",
        ],
      },
      {
        topicId: "open-knowledge-format",
        duration: "28:26",
        checkedAt: "2026-11-28",
        completionUrl:
          "https://notebook.google.com/notebook/f4fdeb4c-1bf6-4afb-a262-575ee3d26afe/artifact/88fad341-ba98-4457-8af3-b5bbf3c5e42f",
        earlier: [
          "https://notebooklm.link.google/3F9u8SJass7g",
          "https://www.youtube.com/watch?v=_LZJ-OiPzV0",
          "https://www.youtube.com/watch?v=14C0E6pwBIQ",
          "https://www.youtube.com/watch?v=wczuwg9EZdg",
          "https://www.youtube.com/watch?v=5zUK_UB5HtY",
        ],
      },
      {
        topicId: "rag-pipelines",
        duration: "20:13",
        checkedAt: "2026-12-10",
        completionUrl:
          "https://notebook.google.com/notebook/5ff355f4-b0d2-40b4-93de-14082c7c4acb/artifact/9c23008d-15d2-4419-9a7b-a20c48fd6244",
        earlier: [
          "https://www.youtube.com/watch?v=UrqpEhTr8Ow",
          "https://www.youtube.com/watch?v=xkPiDtqdQjs",
        ],
      },
      {
        topicId: "test-strength-and-assertions",
        duration: "18:47",
        checkedAt: "2026-12-10",
        completionUrl:
          "https://notebook.google.com/notebook/114cf0b3-1700-4ece-8738-552ece7ab6e4/artifact/a2121155-5d2b-49d9-be05-a30c7ea290d9",
        earlier: [
          "https://www.youtube.com/watch?v=sgKa3T3yykg",
          "https://www.youtube.com/watch?v=ToDILLd_aTM",
        ],
      },
      {
        topicId: "java-ai-applications",
        duration: "19:54",
        checkedAt: "2026-12-11",
        completionUrl:
          "https://notebook.google.com/notebook/9b059b53-29ad-48bf-9cc5-7a5e8d495680/artifact/7d8ba5b0-37a7-435b-a287-cd5e1bbc857c",
        earlier: [
          "https://notebook.google.com/notebook/ee75ad0f-61d0-4895-a97d-d1cd5deb36a7/artifact/416e4209-b5f3-4fff-a57c-b8cbd604faf3",
          "https://notebook.google.com/notebook/8368ac08-ebf1-4e4f-bb7d-2063f7e10c92/artifact/b17a5156-1692-4b44-9a6c-b8e0fca7283b",
          "https://notebook.google.com/notebook/8b4f2ac5-db68-4076-a9a4-b70c3cc7e1b8/artifact/b9b8a784-e8a6-4fd3-9e5c-d34260c529f9",
          "https://notebooklm.link.google/u0T0goRCcnks",
        ],
      },
      {
        topicId: "tdd-for-domain-behavior",
        duration: "24:19",
        checkedAt: "2026-12-14",
        completionUrl:
          "https://notebook.google.com/notebook/d6a61090-f95e-4af1-9fde-5fab2db5dbc8/artifact/ca554c27-5678-4044-98fc-0efda914bc27",
        earlier: [
          "https://notebook.google.com/notebook/86d98751-a331-480c-9e9e-41a66f3b0d0a/artifact/76d53329-bc1e-4184-8e4c-e52e581703ce",
          "https://martinfowler.com/bliki/TestDrivenDevelopment.html",
          "https://www.youtube.com/watch?v=71nLhdZuMk0",
          "https://www.youtube.com/watch?v=zFJdQYn9u_8",
          "https://www.youtube.com/watch?v=eMU_hninZAs",
          "https://www.youtube.com/watch?v=ZEpIYARW6Us",
        ],
      },
      {
        topicId: "focused-git-commits",
        duration: "26:55",
        checkedAt: "2026-12-15",
        completionUrl:
          "https://notebook.google.com/notebook/77ff0069-608c-4060-8bfc-24c1e0cd9764/artifact/8d91c32f-044c-4ee9-8a1d-aa4a0ce4ae61",
        earlier: [
          "https://notebooklm.link.google/oiA9K16a7yuI",
          "https://www.youtube.com/watch?v=Tl9PV3Kso_k",
          "https://www.youtube.com/watch?v=zzh7cRpTNS4",
          "https://www.youtube.com/watch?v=zH0mn7gktsQ",
          "https://www.youtube.com/watch?v=16xT6BYoVr4",
        ],
      },
      {
        topicId: "coding-agent-interface-selection",
        publishedAt: "2026-12-15",
        duration: "21:45",
        checkedAt: "2026-12-16",
        completionUrl:
          "https://notebook.google.com/notebook/b9574885-1b95-493e-982c-dba2756c77ca/artifact/f612f5e0-6e33-4911-8128-9a96795d9e34",
        earlier: [
          "https://notebooklm.link.google/oEQqgl4NOu6r",
          "https://www.youtube.com/watch?v=oQgAytGUXLc",
          "https://www.youtube.com/watch?v=ncNG21JfYws",
          "https://www.youtube.com/watch?v=dMSZ0WcK1oI",
          "https://www.youtube.com/watch?v=7_F2rGhK0iE",
        ],
      },
      {
        topicId: "agent-skills-and-commands",
        publishedAt: "2026-12-15",
        duration: "21:55",
        checkedAt: "2026-12-16",
        completionUrl:
          "https://notebook.google.com/notebook/92e0bb75-7394-49fb-a01d-6e91a65eda7a/artifact/f323d8fd-62e6-4214-a85a-89a547fcdc95",
        earlier: [
          "https://notebook.google.com/notebook/ae71e380-e0d3-4e72-b918-7d0640e22297/artifact/e2cbd97e-5cb1-4bff-9573-bd9a94f36f8c",
          "https://notebooklm.link.google/3r54pMvsIYVd",
          "https://www.youtube.com/watch?v=-qwEBmCo2f8",
          "https://www.youtube.com/watch?v=fOxC44g8vig",
          "https://www.youtube.com/watch?v=Lg-meK5IU8Q",
          "https://www.youtube.com/watch?v=qYNs80FKIVc",
        ],
      },
      {
        topicId: "codegraphs-for-large-repos",
        publishedAt: "2026-12-15",
        duration: "22:29",
        checkedAt: "2026-12-16",
        completionUrl:
          "https://notebook.google.com/notebook/9281f8b7-4930-4ebf-882b-b92df8b1cf17/artifact/ade1906a-6cee-40fb-9b9b-bff0d3eaf4da",
        earlier: [
          "https://notebook.google.com/notebook/f2fc9664-9a43-4b1a-8410-ec877e1c9bba/artifact/443597d6-9964-492d-9f73-8f7de5d9ec22",
          "https://notebooklm.link.google/he847C693xb5",
          "https://www.youtube.com/watch?v=3GuP8gdE2Fk",
          "https://www.youtube.com/watch?v=5kAJ7CA7ZB4",
          "https://www.youtube.com/watch?v=Xr2MjfirjqA",
          "https://www.dsebastien.net/jetbrains-context/",
        ],
      },
      {
        topicId: "deterministic-agent-verification-gates",
        publishedAt: "2026-12-15",
        duration: "16:39",
        checkedAt: "2026-12-16",
        completionUrl:
          "https://notebook.google.com/notebook/41d12428-b00f-4ef7-9bb8-a9559dadca34/artifact/4d78610f-ea54-4955-a6c9-e4fda57dfe0b",
        earlier: [
          "https://notebooklm.link.google/e2cgy0vqbC3h",
          "https://www.youtube.com/watch?v=DAVJ1OGNi4o",
          "https://www.youtube.com/watch?v=LGY1jPUso5I",
          "https://www.youtube.com/watch?v=uFcXrWT4f80",
        ],
      },
      {
        topicId: "agent-evals-and-traces",
        publishedAt: "2026-12-16",
        duration: "20:17",
        checkedAt: "2026-12-16",
        completionUrl:
          "https://notebook.google.com/notebook/738f4ecf-a3ba-413e-82b7-2f9b2a8c223e/artifact/bfff2b55-4973-46af-82e4-a166004fed08",
        earlier: [
          "https://notebook.google.com/notebook/e5136ac5-e0b6-4e20-95b4-4bbc839ddc35/artifact/06446223-ae06-41f8-ad1e-74530716cb61",
          "https://notebooklm.link.google/LxibEYMXuVso",
          "https://www.testmuai.com/blog/build-trustworthy-ai-agents/",
        ],
      },
      {
        topicId: "coding-harness-design",
        publishedAt: "2026-12-16",
        duration: "15:11",
        checkedAt: "2026-12-16",
        completionUrl:
          "https://notebook.google.com/notebook/d3bda75a-8ef2-4511-a843-a8410dcf9b82/artifact/a054cf2b-6e30-468f-86a3-912bb2ca0558",
        earlier: [
          "https://notebooklm.link.google/YmTxJdAbk8qj",
          "https://www.youtube.com/watch?v=7_F2rGhK0iE",
          "https://www.youtube.com/watch?v=UmZytjgs2eo",
          "https://www.youtube.com/watch?v=gxVZ_1tuuq4",
          "https://www.youtube.com/watch?v=pGce9T4E5Yw",
        ],
      },
    ];
    for (const {
      topicId,
      duration,
      publishedAt,
      checkedAt,
      completionUrl,
      earlier: expectedEarlier,
    } of cases) {
      const topic = topics.items.find((item) => item.id === topicId);
      const [newest, ...earlierSecondary] =
        topic?.sources.filter((source) => source.origin === "secondary") ?? [];

      if (publishedAt !== undefined) {
        expect
          .soft(newest?.publishedAt, topicId + ": Veröffentlichung")
          .toBe(publishedAt);
      }
      expect.soft(newest, topicId + ": erster Sekundärpodcast").toMatchObject({
        type: "audio-summary",
        mediaType: "audio",
        origin: "secondary",
        language: "de",
        checkedAt,
        duration,
      });
      expect
        .soft(
          newest === undefined ? undefined : completionKey(newest),
          topicId + ": Markierungsschlüssel",
        )
        .toBe(completionUrl);
      expect
        .soft(newest?.duration, topicId + ": Laufzeit")
        .toMatch(/^(?:\d+:)?\d{1,2}:[0-5]\d$/);
      expect
        .soft(
          earlierSecondary.map(completionKey),
          topicId + ": bisherige Sekundärquellen in Reihenfolge",
        )
        .toEqual([...expectedEarlier]);
    }
  });
  it("keeps all five Java podcast episodes with their earlier content", () => {
    const topic = topics.items.find(
      (item) => item.id === "java-ai-applications",
    );
    const audio =
      topic?.sources.filter(
        (source) =>
          source.origin === "secondary" && source.mediaType === "audio",
      ) ?? [];
    const byCompletionKey = (completionUrl: string) =>
      audio.find((source) => completionKey(source) === completionUrl);
    // Reihenfolge und vollständiger Erhalt je Thema stehen in
    // "places each adopted update podcast first"; hier bleibt der Inhalt der
    // bisherigen Folgen über ihren Markierungsschlüssel geprüft.
    expect.soft(audio).toHaveLength(5);
    expect
      .soft(
        byCompletionKey(
          "https://notebook.google.com/notebook/ee75ad0f-61d0-4895-a97d-d1cd5deb36a7/artifact/416e4209-b5f3-4fff-a57c-b8cbd604faf3",
        ),
        "Spring AI 2.1 Upgrade",
      )
      .toMatchObject({
        type: "audio-summary",
        mediaType: "audio",
        origin: "secondary",
        title: "Spring AI 2.1 Upgrade und Breaking Changes",
        language: "de",
        duration: "25:12",
        checkedAt: "2026-11-28",
      });
    // Redaktionelle Abnahme der früheren Zweiteilung; die inhaltliche Abgrenzung wird
    // zusätzlich am erzeugten Audio/Transkript geprüft, nicht durch Netzaufrufe.
    for (const { title, completionUrl } of [
      {
        title: /Architektur|Konzepte/i,
        completionUrl:
          "https://notebook.google.com/notebook/8368ac08-ebf1-4e4f-bb7d-2063f7e10c92/artifact/b17a5156-1692-4b44-9a6c-b8e0fca7283b",
      },
      {
        title: /Spring AI/i,
        completionUrl:
          "https://notebook.google.com/notebook/8b4f2ac5-db68-4076-a9a4-b70c3cc7e1b8/artifact/b9b8a784-e8a6-4fd3-9e5c-d34260c529f9",
      },
    ]) {
      expect.soft(byCompletionKey(completionUrl), String(title)).toMatchObject({
        title: expect.stringMatching(title),
        type: "audio-summary",
        mediaType: "audio",
        origin: "secondary",
        language: "de",
        checkedAt: "2026-10-24",
        duration: expect.stringMatching(/^(?:\d+:)?\d{1,2}:[0-5]\d$/),
      });
    }
  });
  it("includes an independent research and planning practice as a textual primary source", () => {
    const topic = topics.items.find(
      (item) => item.id === "research-plan-tasks",
    );
    expect(topic?.sources).toContainEqual(
      expect.objectContaining({
        url: "https://boristane.com/blog/how-i-use-claude-code/",
        origin: "primary",
        mediaType: "text",
        checkedAt: "2026-11-28",
      }),
    );
  });
  it("curates current sources for every topic outside the foundation path", () => {
    const foundationIds = new Set(topics.paths?.[0].topicIds);
    const expandedIds = new Set(expandedTopicIds);
    const otherTopics = topics.items.filter(
      (item) => !foundationIds.has(item.id) && !expandedIds.has(item.id),
    );
    expect(otherTopics).toHaveLength(21);
    expect(otherTopics.map((item) => item.id)).toContain("focused-git-commits");
    for (const item of otherTopics) {
      const expectedReviewDate = expectedEditorialDatesByTopic[item.id]![0];
      expect
        .soft(
          item.sources
            .filter((source) => source.mediaType === "text")
            .every(
              (source) =>
                source.checkedAt >= "2026-09-27" &&
                source.checkedAt <= expectedReviewDate,
            ),
          item.id + ": Quellenprüfdatum",
        )
        .toBe(true);
    }
    const sourcesFor = (id: string) =>
      topics.items
        .find((item) => item.id === id)
        ?.sources.map((source) => source.url);
    expect(sourcesFor("coding-agent-context-and-trust-boundaries")).toContain(
      "https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations",
    );
    expect(sourcesFor("module-boundaries-and-public-interfaces")).toContain(
      "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    );
    expect(sourcesFor("playwright-for-web-flows")).toContain(
      "https://playwright.dev/docs/locators",
    );
  });
  it("contains six complete, editorially checked foundation topics", () => {
    const foundationIds = [
      "human-ai-responsibility",
      "problem-understanding-and-change-boundaries",
      "agents-md",
      "ears-requirements",
      "research-plan-tasks",
      "spec-driven-development-openspec",
    ];
    expect(
      topics.items
        .map((item) => item.id)
        .filter((id) => foundationIds.includes(id)),
    ).toEqual(foundationIds);

    for (const item of topics.items.filter((item) =>
      foundationIds.includes(item.id),
    )) {
      expect.soft(item, item.id + ": Inhaltsvertrag").toMatchObject({
        title: expect.any(String),
        content: {
          language: "de",
          problem: expect.any(String),
          coreConcept: expect.any(String),
          javaWebUse: expect.any(String),
          boundary: expect.any(String),
        },
        editorial: {
          publishedAt: "2026-09-20",
          status: "active",
        },
      });
      expect
        .soft(item.sources.length, item.id + ": Quellen vorhanden")
        .toBeGreaterThan(0);
      expect.soft(item.sources[0], item.id + ": Primärquelle").toMatchObject({
        title: expect.any(String),
        url: expect.stringMatching(/^https:\/\//),
        origin: "primary",
        language: expect.stringMatching(/^(de|en)$/),
      });
    }

    expect(validateTopics(topics)).toEqual({ valid: true, errors: [] });
  });

  it("preserves the six sourced topics from the second learning path in order", () => {
    const newIds = [
      "module-boundaries-and-public-interfaces",
      "tdd-for-domain-behavior",
      "archunit-for-java-architecture",
      "playwright-for-web-flows",
      "web-xss-and-safe-dom",
      "dependency-security-assessment",
    ];
    expect(
      topics.items.map((item) => item.id).filter((id) => newIds.includes(id)),
    ).toEqual(newIds);
    for (const item of topics.items.filter((item) =>
      newIds.includes(item.id),
    )) {
      expect
        .soft(item.content.problem.trim(), item.id + ": Problem vorhanden")
        .not.toBe("");
      expect
        .soft(
          item.content.coreConcept.trim(),
          item.id + ": Kernkonzept vorhanden",
        )
        .not.toBe("");
      expect
        .soft(item.content.javaWebUse.trim(), item.id + ": Anwendung vorhanden")
        .not.toBe("");
      expect
        .soft(item.content.boundary.trim(), item.id + ": Grenze vorhanden")
        .not.toBe("");
      expect
        .soft(item.sources.length, item.id + ": Quellen vorhanden")
        .toBeGreaterThan(0);
      expect
        .soft(item.editorial.publishedAt, item.id + ": Veröffentlichungsdatum")
        .toBe("2026-09-26");
      expect
        .soft(
          item.sources
            .filter((source) => source.mediaType === "text")
            .every(
              (source) =>
                source.checkedAt >= "2026-09-27" &&
                source.checkedAt <= item.editorial.reviewedAt,
            ),
          item.id + ": Quellenprüfdatum",
        )
        .toBe(true);
    }
    expect(validateTopics(topics)).toEqual({ valid: true, errors: [] });
  });

  it("uses the agreed problem-first order of all published topics", () => {
    const newIds = [
      "coding-agent-context-and-trust-boundaries",
      "protect-secrets-and-sensitive-data-with-ai",
      "review-and-accept-ai-generated-changes",
    ];
    const ids = topics.items.map((item) => item.id);

    expect(ids).toEqual([
      "human-ai-responsibility",
      "problem-understanding-and-change-boundaries",
      "domain-language-and-complexity",
      "design-and-legacy-specification",
      "standards-and-constraint-rationale",
      "llm-fallibility-and-counterchecks",
      "project-documentation-and-checklists",
      "open-knowledge-format",
      "agents-md",
      "ears-requirements",
      "research-plan-tasks",
      "context-selection-and-reset",
      "java-ai-applications",
      "rag-pipelines",
      "task-based-model-routing",
      "ai-content-provenance-and-disclosure",
      "web-security-baseline",
      "coding-agent-context-and-trust-boundaries",
      "protect-secrets-and-sensitive-data-with-ai",
      "local-model-stack-evaluation",
      "efficient-model-inference",
      "coding-agent-interface-selection",
      "spec-driven-development-openspec",
      "agent-skills-and-commands",
      "codegraphs-for-large-repos",
      "ui-design-system-workflow",
      "module-boundaries-and-public-interfaces",
      "tdd-for-domain-behavior",
      "test-strength-and-assertions",
      "archunit-for-java-architecture",
      "automation-value-and-gates",
      "parallel-agent-task-boundaries",
      "git-worktrees-for-isolated-changes",
      "versioned-library-docs-with-context7",
      "token-efficiency-tools",
      "agent-context-handoffs",
      "agent-tool-and-mcp-permissions",
      "agent-protocol-integration",
      "deterministic-agent-verification-gates",
      "agent-evals-and-traces",
      "refactorings-and-migrations-with-openrewrite",
      "playwright-for-web-flows",
      "web-xss-and-safe-dom",
      "technical-documentation-generation",
      "dependency-security-assessment",
      "review-and-accept-ai-generated-changes",
      "compare-parallel-and-serial-agent-work",
      "bug-triage-and-pr-automation",
      "coding-harness-design",
      "model-and-api-lifecycle",
      "focused-git-commits",
    ]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(
      topics.items.every((item) => !("contentVersion" in item.editorial)),
    ).toBe(true);
    for (const item of topics.items.filter((item) =>
      newIds.includes(item.id),
    )) {
      expect
        .soft(item.title.trim(), item.id + ": Titel vorhanden")
        .not.toBe("");
      expect
        .soft(item.content.problem.trim(), item.id + ": Problem vorhanden")
        .not.toBe("");
      expect
        .soft(
          item.content.coreConcept.trim(),
          item.id + ": Kernkonzept vorhanden",
        )
        .not.toBe("");
      expect
        .soft(item.content.javaWebUse.trim(), item.id + ": Anwendung vorhanden")
        .not.toBe("");
      expect
        .soft(item.content.boundary.trim(), item.id + ": Grenze vorhanden")
        .not.toBe("");
      expect
        .soft(item.editorial, item.id + ": Redaktionelle Metadaten")
        .toMatchObject({
          publishedAt: "2026-09-26",
          status: "active",
        });
      expect
        .soft(item.sources.length, item.id + ": Quellen vorhanden")
        .toBeGreaterThan(0);
      expect
        .soft(
          item.sources
            .filter((source) => source.mediaType === "text")
            .every(
              (source) =>
                source.checkedAt >= "2026-09-27" &&
                source.checkedAt <= item.editorial.reviewedAt,
            ),
          item.id + ": Quellenprüfdatum",
        )
        .toBe(true);
    }
    expect(validateTopics(topics)).toEqual({ valid: true, errors: [] });
  });

  it("preserves the existing learning paths and assigns the Git topic to a new path", () => {
    expect(topics.paths?.slice(0, 3)).toEqual([
      {
        name: pathName(0),
        topicIds: [
          "human-ai-responsibility",
          "problem-understanding-and-change-boundaries",
          "agents-md",
          "ears-requirements",
          "research-plan-tasks",
          "spec-driven-development-openspec",
        ],
      },
      {
        name: pathName(1),
        topicIds: [
          "problem-understanding-and-change-boundaries",
          "ears-requirements",
          "module-boundaries-and-public-interfaces",
          "tdd-for-domain-behavior",
          "archunit-for-java-architecture",
          "playwright-for-web-flows",
          "web-xss-and-safe-dom",
          "dependency-security-assessment",
        ],
      },
      {
        name: pathName(2),
        topicIds: [
          "human-ai-responsibility",
          "problem-understanding-and-change-boundaries",
          "agents-md",
          "research-plan-tasks",
          "coding-agent-context-and-trust-boundaries",
          "protect-secrets-and-sensitive-data-with-ai",
          "tdd-for-domain-behavior",
          "review-and-accept-ai-generated-changes",
        ],
      },
    ]);
    expect(
      topics.paths
        ?.slice(0, 5)
        .every((path) => !path.topicIds.includes("focused-git-commits")),
    ).toBe(true);
    expect(
      topics.paths
        ?.slice(5)
        .some((path) => path.topicIds.includes("focused-git-commits")),
    ).toBe(true);
    expect(validateTopics(topics)).toEqual({ valid: true, errors: [] });
  });
});

function pathName(index: number) {
  return topics.paths![index].name;
}

it("removes obsolete topic path references", () => {
  expect(topics.paths?.flatMap((path) => path.topicIds)).not.toContain(
    "code-navigation-with-symbols-and-references",
  );
});
