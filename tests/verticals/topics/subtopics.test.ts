import type { Topic } from "../../../src/verticals/topics/topicContract";
import { expect, it } from "vitest";
import { topics } from "../../../src/verticals/topics/topics";
import { validateTopics } from "../../../src/verticals/topics/validateTopics";
import { relevanceAssessments } from "../../../src/verticals/topics/relevance";

it("gives every topic stable, meaningful subtopics with practice goals and explicit relevance references", () => {
  for (const topic of topics.items) {
    expect.soft(topic.subtopics?.length, topic.id).toBeGreaterThan(0);
    if (!topic.subtopics) continue;
    expect
      .soft(new Set(topic.subtopics.map((part) => part.id)).size, topic.id)
      .toBe(topic.subtopics.length);
    expect
      .soft(
        topic.subtopics.length <= 4 ||
          Boolean(topic.subtopicCountReason?.trim()),
        topic.id,
      )
      .toBe(true);
    for (const part of topic.subtopics) {
      expect.soft(part.id, topic.id).toMatch(/^[a-z][a-z0-9-]*$/);
      expect
        .soft(part.title.trim().length, `${topic.id}/${part.id}`)
        .toBeGreaterThan(0);
      expect
        .soft(part.practiceGoal.trim().length, `${topic.id}/${part.id}`)
        .toBeGreaterThan(0);
      expect
        .soft(part.relevanceIds.length, `${topic.id}/${part.id}`)
        .toBeGreaterThan(0);
      for (const id of part.relevanceIds)
        expect
          .soft(
            Object.hasOwn(relevanceAssessments, id),
            `${topic.id}/${part.id}: ${id}`,
          )
          .toBe(true);
    }
  }
});

it("rejects missing, duplicate or incomplete subtopics, dangling relevance references and unexplained excess goals", () => {
  const topic = topics.items[0];
  const part = {
    id: "responsibility",
    title: "Verantwortung",
    practiceGoal: "Verantwortung im Projekt geklärt",
    relevanceIds: ["human-ai-responsibility"],
  };
  for (const subtopics of [
    undefined,
    [],
    [part, part],
    [{ ...part, id: "" }],
    [{ ...part, title: " " }],
    [{ ...part, practiceGoal: " " }],
    [{ ...part, relevanceIds: [] }],
    [{ ...part, relevanceIds: ["missing"] }],
    [
      {
        ...part,
        relevanceIds: ["human-ai-responsibility", "human-ai-responsibility"],
      },
    ],
    Array.from({ length: 5 }, (_, i) => ({ ...part, id: `goal-${i}` })),
  ]) {
    expect
      .soft(
        validateTopics({
          version: "1",
          items: [
            {
              ...topic,
              subtopics,
              subtopicCountReason: undefined,
            } as unknown as Topic,
          ],
        }).valid,
        JSON.stringify(subtopics),
      )
      .toBe(false);
  }
  const subtopics = Array.from({ length: 5 }, (_, i) => ({
    ...part,
    id: `alternative-${i}`,
  }));
  expect(
    validateTopics({
      version: "1",
      items: [
        {
          ...topic,
          subtopics,
          subtopicCountReason: "Alternative Technologien",
        },
      ],
    }).valid,
  ).toBe(true);
});
