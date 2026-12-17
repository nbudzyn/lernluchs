import { fingerprint } from "../../shared/fingerprint";
import { describe, expect, it } from "vitest";
import { contextDependentQuestions } from "./contextDependentQuestions";

import {
  availableLearningCheckTopicIds,
  questionsForTopic,
} from "../../../src/verticals/learning-checks/questionPools";

// These reviewed pools additionally reject giveaway absolutes in distractors.
const reviewedDistractorPools = new Set([
  "parallel-agent-task-boundaries",
  "agent-context-handoffs",
  "agent-tool-and-mcp-permissions",
  "deterministic-agent-verification-gates",
  "agent-skills-and-commands",
  "spec-driven-development-openspec",
  "automation-value-and-gates",
  "web-security-baseline",
  "ui-design-system-workflow",
  "technical-documentation-generation",
  "bug-triage-and-pr-automation",
  "local-model-stack-evaluation",
]);

const weakExamples: Record<string, string[]> = {
  "human-ai-responsibility": [
    "Mit dem abschließenden Audit",
    "Nur die Anzahl der UI-Klicks",
    "Nur den Speicherbedarf beim Training",
  ],
  "agents-md": [
    "Binärdatei",
    "Mit einer Datei im Browsercache",
    "Eine Liste aller früheren Chatnachrichten",
  ],
  "ears-requirements": [
    "Die Anzahl der Entwickler",
    "Genau fünf",
    "Langsame Netzwerkverbindungen",
  ],
  "problem-understanding-and-change-boundaries": [
    "Die Anzahl historischer Sterne",
    "Nur den Browser-Tabtitel ansehen",
    "Nur die Anzahl der Klassen zählen",
  ],
  "research-plan-tasks": [
    "Nur die Farbe der Entwicklungsumgebung",
    "Ein geheimes Token im Bild verstecken",
    "Welche Datei die meisten Leerzeichen hat",
  ],
  "spec-driven-development-openspec": [
    "Der Lockfile",
    "Ein Konsolenprotokoll",
    "Nur die geschätzte Arbeitszeit",
  ],
};

const reviewedTerminology: Record<string, string[]> = {
  "problem-understanding-and-change-boundaries": ["P14"],
  "spec-driven-development-openspec": ["S11", "S13", "SF10"],
  "domain-language-and-complexity": ["DL15"],
  "project-documentation-and-checklists": ["PD08", "PD16"],
};

describe("questionPools", () => {
  it("names the applicable workflow in each reviewed question prompt", () => {
    // Pool titles are absent when learners see a question in isolation.
    const prompts: [string, string[], string][] = [
      [
        "spec-driven-development-openspec",
        [
          "S02",
          "S03",
          "S04",
          "S05",
          "S07",
          "S10",
          "S11",
          "S12",
          "S13",
          "S14",
          "S15",
          "S16",
          "S17",
          "S18",
        ],
        "OpenSpec",
      ],
      [
        "spec-driven-development-openspec",
        ["SF12", "SF14", "SF16"],
        "Spec Kit",
      ],
      ["spec-driven-development-openspec", ["SF20"], "Kiro"],
      ["project-documentation-and-checklists", ["PD08"], "Diátaxis"],
    ];
    const missing: string[] = [];
    for (const [topicId, ids, name] of prompts) {
      const pool = questionsForTopic(topicId)!;
      for (const id of ids) {
        if (
          !pool
            .find((question) => question.id === id)
            ?.prompt.replace("Spec-Kit", "Spec Kit")
            .includes(name)
        )
          missing.push(`${topicId}/${id}: ${name}`);
      }
    }
    expect(missing).toEqual([]);
  });
  it("uses concrete technical terms in the reviewed questions", () => {
    // Limit this wording check to technical uses, preserving legal terms elsewhere.
    const violations: string[] = [];
    for (const [topicId, ids] of Object.entries(reviewedTerminology)) {
      const pool = questionsForTopic(topicId)!;
      for (const id of ids) {
        const question = pool.find((item) => item.id === id);
        expect(question, `${topicId}/${id}`).toBeDefined();
        for (const option of question!.options) {
          if (/vertr[aä]g/i.test(`${option.text} ${option.explanation}`))
            violations.push(`${topicId}/${id}/${option.id}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });
  it("removes reviewed questions that require an unstated context", () => {
    const remaining = [];
    for (const [topicId, removedIds] of Object.entries(
      contextDependentQuestions,
    )) {
      const ids = questionsForTopic(topicId)!.map(({ id }) => id);
      for (const id of removedIds)
        if (ids.includes(id)) remaining.push(`${topicId}/${id}`);
    }
    expect(remaining, "questions requiring an unstated context").toEqual([]);
  });
  it("removes the obsolete Caveman Code maintenance claim without replacing it", () => {
    const questions = questionsForTopic("token-efficiency-tools")!;
    expect.soft(questions).toHaveLength(23);
    expect(questions.map(({ id }) => id)).not.toContain("TK21");
  });
  it("reuses deeply immutable pools and the published topic ID list", () => {
    expect(Object.isFrozen(availableLearningCheckTopicIds)).toBe(true);
    for (const id of availableLearningCheckTopicIds) {
      const pool = questionsForTopic(id)!;
      expect.soft(questionsForTopic(id), `${id}: stable view`).toBe(pool);
      expect.soft(Object.isFrozen(pool), `${id}: pool`).toBe(true);
      for (const question of pool) {
        expect
          .soft(Object.isFrozen(question), `${id}/${question.id}`)
          .toBe(true);
        expect
          .soft(
            Object.isFrozen(question.options),
            `${id}/${question.id}: options`,
          )
          .toBe(true);
        for (const option of question.options)
          expect
            .soft(Object.isFrozen(option), `${id}/${question.id}/${option.id}`)
            .toBe(true);
      }
    }
  });

  it("keeps reviewed distractors plausible and removes unrelated examples", () => {
    for (const topicId of new Set([
      ...reviewedDistractorPools,
      ...Object.keys(reviewedTerminology),
      ...Object.keys(weakExamples),
    ])) {
      const questions = questionsForTopic(topicId);
      expect.soft(questions, `${topicId}: missing reviewed pool`).toBeDefined();
      if (!questions) continue;
      const distractors = questions.flatMap((question) =>
        question.options
          .filter((option) => !option.correct)
          .map((option) => ({ question, option })),
      );
      expect
        .soft(distractors.length, `${topicId}: distractor count`)
        .toBeGreaterThanOrEqual(questions.length * 2);
      for (const { question, option } of distractors) {
        const context = `${topicId}/${question.id}/${option.id}`;
        expect
          .soft(option.explanation.trim(), `${context}: explanation`)
          .not.toBe("");
        expect
          .soft(weakExamples[topicId] ?? [], `${context}: unrelated answer`)
          .not.toContain(option.text);
        // Preserve the extra review scope of each original pool after consolidation.
        if (
          reviewedTerminology[topicId]?.includes(question.id) ||
          (reviewedDistractorPools.has(topicId) &&
            (topicId !== "spec-driven-development-openspec" ||
              question.id.startsWith("SF")) &&
            (topicId !== "parallel-agent-task-boundaries" ||
              question.id.startsWith("subagent-ownership-")))
        ) {
          expect
            .soft(option.text, `${context}: giveaway absolute`)
            .not.toMatch(/\b(nur|immer|nie|ausschließlich)\b/i);
        }
      }
    }
  });

  it("retains all reviewed distinct concepts", () => {
    const concepts: [string, string, RegExp][] = [
      [
        "parallel-agent-task-boundaries",
        "subagent-ownership-19",
        /Simulationen/,
      ],
      ["parallel-agent-task-boundaries", "subagent-ownership-23", /Skills/],
      ["agent-context-handoffs", "agent-handoff-22", /Werkzeugnamen/],
      [
        "deterministic-agent-verification-gates",
        "agent-verification-04",
        /schreibberechtigte/,
      ],
    ];
    for (const [topicId, questionId, concept] of concepts) {
      const question = questionsForTopic(topicId)?.find(
        (item) => item.id === questionId,
      );
      expect
        .soft(question, `${topicId}/${questionId}: missing concept question`)
        .toBeDefined();
      expect
        .soft(
          question?.options.find((option) => option.correct)?.text,
          `${topicId}/${questionId}: reviewed concept`,
        )
        .toMatch(concept);
    }
  });

  it("preserves the reviewed question pool contents", async () => {
    const questions = availableLearningCheckTopicIds
      .flatMap((id) => questionsForTopic(id)!)
      .sort((a, b) => a.id.localeCompare(b.id));
    expect(availableLearningCheckTopicIds).toHaveLength(42);
    expect(await fingerprint(questions)).toBe(
      "766638d5c2dbb5b391539a9b3dd6fb40375f37a75a7183b02bc44e88201ea84a",
    );
  });
});
