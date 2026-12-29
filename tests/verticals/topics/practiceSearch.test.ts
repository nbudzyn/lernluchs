import { expect, it } from "vitest";
import { semanticCorpus } from "../../../src/verticals/topics/semanticCorpus";
import { topics } from "../../../src/verticals/topics/topics";
it("indexes each goal with its anchor and a topic excerpt separately from topic search", async () => {
  const corpus = await import("../../../src/verticals/topics/semanticCorpus");
  expect(corpus).toHaveProperty("goalCorpus");
  expect(corpus.goalCorpus).toHaveLength(116);
  expect(semanticCorpus).toHaveLength(topics.items.length);
  for (const topic of topics.items)
    for (const part of topic.subtopics) {
      const entry = corpus.goalCorpus.find(
        (e) => e.id === JSON.stringify([topic.id, part.id]),
      );
      for (const phrase of [
        part.practiceGoal,
        topic.everydayAnchor,
        part.title,
        topic.content.coreConcept.slice(0, 40),
      ])
        expect.soft(entry?.text, part.id).toContain(phrase);
    }
});
