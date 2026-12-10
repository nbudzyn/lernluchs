// @vitest-environment node
import { describe, expect, it } from "vitest";
import {
  chapters,
  decide,
  continueStory,
  isAvailable,
  visitedChapters,
  storyLengthRange,
} from "../../../src/verticals/architecture-adventure/adventure";
import type {
  Learning,
  Story,
} from "../../../src/verticals/architecture-adventure/adventure";

const story: Story = {
  id: "one",
  name: "Mein Support-Assistent",
  decisions: [],
};
const empty: Learning = { learnedTopicIds: [], completedPracticeGoals: [] };

describe("architecture adventure", () => {
  it.each([
    {
      adventureId: "support",
      contentVersion: 3,
      decisions: [
        "clarify-behavior",
        "keep-small",
        "evaluate-small",
        "small-ending-read",
      ],
      chapterIds: [
        "one-shot",
        "requirements",
        "small-workflow",
        "small-ending",
        "small-ending-arrival",
      ],
    },
    {
      adventureId: "warehouse",
      contentVersion: 1,
      decisions: [
        "warehouse-define-receipt",
        "warehouse-limit-scope",
        "warehouse-evaluate-intake",
        "warehouse-count-read",
      ],
      chapterIds: [
        "warehouse-start",
        "warehouse-requirements",
        "warehouse-small",
        "warehouse-count",
        "warehouse-count-arrival",
      ],
    },
    {
      adventureId: "steampunk",
      contentVersion: 1,
      decisions: [
        "steampunk-follow-ada",
        "steampunk-lock-gates",
        "steampunk-gates-read",
        "steampunk-gates-arrival-read",
      ],
      chapterIds: [
        "steampunk-start",
        "steampunk-sluices",
        "steampunk-gates",
        "steampunk-gates-arrival",
        "steampunk-gates-barge-scene-1",
      ],
    },
  ] as const)(
    "preserves saved steps 4 and 5 and allows continuing $adventureId after content additions",
    ({ adventureId, contentVersion, decisions, chapterIds }) => {
      // Vor der Content-Ergänzung veröffentlichte Lesewege bewusst einfrieren.
      for (const step of [4, 5]) {
        const saved: Story = {
          id: `${adventureId}-${step}`,
          name: "Gespeicherter Weg",
          adventureId,
          contentVersion,
          decisions: decisions.slice(0, step - 1),
        };
        const restored: Story = JSON.parse(JSON.stringify(saved));
        const path = visitedChapters(restored);
        expect
          .soft(
            path.map((chapter) => chapter.id),
            `${adventureId}: bisheriger Leseweg ${step}`,
          )
          .toEqual(chapterIds.slice(0, step));
        const current = path.at(-1)!;
        const next = continueStory(restored, current.id);
        expect
          .soft(next, `${adventureId}: Schritt ${step} weiterlesen`)
          .not.toBeNull();
        if (next) {
          expect.soft(visitedChapters(next)).toHaveLength(step + 1);
          expect
            .soft(next.decisions.slice(0, saved.decisions.length))
            .toEqual(saved.decisions);
        }
      }
    },
  );

  it("narrows the total possible length using committed decisions without counting only visited pages", () => {
    expect(storyLengthRange({ ...story, contentVersion: 2 })).toEqual({
      min: 14,
      max: 15,
    });
    expect(
      storyLengthRange({
        ...story,
        contentVersion: 2,
        decisions: ["clarify-behavior", "keep-small"],
      }),
    ).toEqual({ min: 14, max: 14 });
    expect(
      storyLengthRange({
        ...story,
        decisions: ["clarify-behavior", "keep-small", "evaluate-small"],
      }),
    ).toEqual({ min: 4, max: 4 });
  });
  it("starts with a one-shot support app and has an entirely reachable finite tree with subtopic decisions", () => {
    expect(chapters[0]?.id).toBe("one-shot");
    expect(chapters[0]?.level).toBe(0);
    expect(chapters[0]?.paragraphs.join(" ")).toMatch(/Prompt/);
    expect(chapters[0]?.paragraphs.join(" ")).toMatch(/Support/);
    const seen = new Set<string>();
    function walk(id: string, level: number) {
      expect(seen.has(id), `cycle or merged branch: ${id}`).toBe(false);
      seen.add(id);
      const chapter = chapters.find((item) => item.id === id);
      expect(chapter, id).toBeTruthy();
      if (!chapter) return;
      expect.soft(chapter.level, id).toBeGreaterThanOrEqual(level);
      expect.soft(chapter.paragraphs.length, id).toBeGreaterThan(0);
      expect
        .soft(new Set(chapter.choices.map((choice) => choice.id)).size, id)
        .toBe(chapter.choices.length);
      for (const choice of chapter.choices) {
        expect.soft(choice.requirement.topicId, choice.id).toBeTruthy();
        expect.soft(choice.requirement.subtopicId, choice.id).toBeTruthy();
        walk(choice.next, chapter.level);
      }
    }
    if (chapters[0]) walk(chapters[0].id, 0);
    expect(seen.size).toBe(chapters.length);
    expect(
      chapters.filter((chapter) => chapter.choices.length === 0).length,
    ).toBeGreaterThan(1);
  });

  it("unlocks exactly the linked practice goal OR its learned topic", () => {
    const choice = chapters[0]?.choices[0];
    expect(choice).toBeTruthy();
    if (!choice) return;
    expect(isAvailable(choice, empty)).toBe(false);
    expect(
      isAvailable(choice, {
        ...empty,
        learnedTopicIds: [choice.requirement.topicId],
      }),
    ).toBe(true);
    expect(
      isAvailable(choice, {
        ...empty,
        completedPracticeGoals: [choice.requirement],
      }),
    ).toBe(true);
    expect(
      isAvailable(choice, {
        ...empty,
        completedPracticeGoals: [
          { ...choice.requirement, subtopicId: "unrelated" },
        ],
      }),
    ).toBe(false);
    expect(
      isAvailable(choice, {
        ...empty,
        completedPracticeGoals: [
          { ...choice.requirement, topicId: "unrelated" },
        ],
      }),
    ).toBe(false);
  });

  it("only appends a permitted decision at the current chapter, preserving past decisions after learning is revoked", () => {
    const first = chapters[0];
    expect(first).toBeTruthy();
    if (!first) return;
    const choice = first.choices[0];
    const learning = {
      ...empty,
      learnedTopicIds: [choice.requirement.topicId],
    };
    expect(decide(story, first.id, choice.id, empty)).toBeNull();
    const next = decide(story, first.id, choice.id, learning);
    expect(next?.decisions).toEqual([choice.id]);
    expect(story.decisions).toEqual([]);
    if (!next) return;
    expect(visitedChapters(next).map((chapter) => chapter.id)).toEqual([
      "one-shot",
      choice.next,
    ]);
    expect(decide(next, first.id, first.choices[1].id, learning)).toBeNull();
    expect(visitedChapters(next)).toHaveLength(2);
    expect(decide(next, "unknown", choice.id, learning)).toBeNull();
    expect(decide(story, first.id, "unknown", learning)).toBeNull();
  });
});
