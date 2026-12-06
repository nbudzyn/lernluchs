import { describe, expect, it } from "vitest";
import { topics } from "../../../src/verticals/topics/topics";
import {
  relevanceAssessments,
  relevanceCategories,
} from "../../../src/verticals/topics/relevance";

describe("central technique relevance", () => {
  it("keeps concrete tools and module systems separate from timeless design principles", () => {
    const expectations = [
      [
        "https://github.com/DietrichGebert/ponytail",
        "ponytail:avoid-unnecessary-code",
      ],
      [
        "podcasts/problem-understanding-and-change-boundaries-2.m4a",
        "spring-ai-langchain4j:java-ai-applications",
      ],
      [
        "https://dev.java/learn/organizing/modules/intro/",
        "java-modules:encapsulation",
      ],
      [
        "https://www.typescriptlang.org/docs/handbook/2/modules.html",
        "typescript-modules:encapsulation",
      ],
    ];
    for (const [url, id] of expectations) {
      const sources = topics.items
        .flatMap((item) => item.sources)
        .filter((source) => source.url === url);
      expect.soft(sources.length, url).toBeGreaterThan(0);
      for (const source of sources)
        expect.soft(source.relevanceId, url).toBe(id);
    }
  });
  it("assigns every source to a documented technique and task assessment", () => {
    expect(Object.keys(relevanceCategories)).toHaveLength(6);
    expect(Object.keys(relevanceAssessments).length).toBeGreaterThan(0);
    const unresearched = Object.entries(relevanceAssessments)
      .filter(
        ([, assessment]) =>
          assessment.evidence.length === 0 ||
          assessment.reason.includes("keine abgeschlossene Relevanzprüfung"),
      )
      .map(([id]) => id);
    expect(
      unresearched,
      "Every assessment needs researched evidence, including open conclusions",
    ).toEqual([]);
    for (const topic of topics.items) {
      for (const source of topic.sources) {
        const assessment = relevanceAssessments[source.relevanceId];
        expect.soft(assessment, `${topic.id}: ${source.title}`).toBeDefined();
      }
    }
    for (const [id, assessment] of Object.entries(relevanceAssessments)) {
      expect.soft(assessment.technique.trim(), id).not.toBe("");
      expect.soft(assessment.context.trim(), id).not.toBe("");
      expect.soft(assessment.reason.trim(), id).not.toBe("");
      expect.soft(assessment.checkedAt, id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect.soft(relevanceCategories[assessment.category], id).toBeDefined();
      if (assessment.category !== "open") {
        expect.soft(assessment.evidence.length, id).toBeGreaterThan(0);
      }
      for (const url of assessment.evidence)
        expect.soft(url, id).toMatch(/^https:\/\//);
    }
  });
  it("distinguishes transferable learning priorities from conflicting or version-mismatched tool evidence", () => {
    // Redaktionelle Abnahme der Erhebung vom 06.12.2026; keine Netztests.
    const expected = {
      "human-ai-responsibility": "foundation",
      "web-security-baseline": "foundation",
      "playwright-for-web-flows": "established",
      "archunit-for-java-architecture": "established",
      "openspec:spec-driven-development-openspec": "rising",
      "spec-kit:spec-driven-development-openspec": "experimental",
      "rtk:token-efficiency-tools": "open",
      "spring-ai:task-based-model-routing": "open",
      "qwen:local-model-stack-evaluation": "open",
    };
    expect(
      Object.fromEntries(
        Object.keys(expected).map((id) => [
          id,
          relevanceAssessments[id].category,
        ]),
      ),
    ).toEqual(expected);
  });
  it("uses one assessment for text, video and podcast sources about the same technique and task", () => {
    const topic = topics.items.find(
      (item) => item.id === "tdd-for-domain-behavior",
    )!;
    expect(
      new Set(topic.sources.map((source) => source.relevanceId)).size,
    ).toBe(1);
    expect(relevanceAssessments[topic.sources[0].relevanceId].category).toBe(
      "foundation",
    );
  });
});
