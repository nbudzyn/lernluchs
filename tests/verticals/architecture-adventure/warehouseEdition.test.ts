import { beforeEach, expect, it } from "vitest";
import {
  chaptersForStory,
  visitedChapters,
} from "../../../src/verticals/architecture-adventure/adventure";
import type { Story } from "../../../src/verticals/architecture-adventure/contracts";
import {
  readStories,
  saveStories,
} from "../../../src/verticals/architecture-adventure/storyStorage";

const warehouse: Story = {
  id: "warehouse-one",
  name: "Frühschicht",
  decisions: [],
  contentVersion: 1,
  adventureId: "warehouse",
};
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "");
});

it("keeps warehouse and support histories separate without migrating old stories", () => {
  const support: Story = {
    id: "old",
    name: "Support",
    decisions: ["clarify-behavior"],
  };
  const first = chaptersForStory(warehouse)[0];
  expect(first.id).toBe("warehouse-start");
  const next = { ...warehouse, decisions: [first.choices[0].id] };
  expect(saveStories([support, next])).toBe(true);
  expect(readStories()).toEqual({
    status: "ready",
    stories: [support, next],
    unassigned: [],
  });
  expect(visitedChapters(support)[0].id).toBe("one-shot");
  expect(saveStories([{ ...warehouse, decisions: ["clarify-behavior"] }])).toBe(
    false,
  );
  expect(
    saveStories([{ ...warehouse, adventureId: "unknown" } as unknown as Story]),
  ).toBe(false);
  expect(saveStories([{ ...warehouse, contentVersion: 3 }])).toBe(false);
  expect(readStories()).toEqual({
    status: "ready",
    stories: [support, next],
    unassigned: [],
  });
});

it("has a complete warehouse tree with meaningful choices and comparable story lengths", () => {
  const chapters = chaptersForStory(warehouse);
  expect(chapters[0].id).toBe("warehouse-start");
  const byId = new Map(chapters.map((chapter) => [chapter.id, chapter]));
  expect(byId.size).toBe(chapters.length);
  const seen = new Set<string>();
  const transitionIds = new Set<string>();
  const lengths: number[] = [];
  function walk(id: string, depth: number) {
    expect(seen.has(id), `cycle or merged branch ${id}`).toBe(false);
    if (seen.has(id)) return;
    seen.add(id);
    const chapter = byId.get(id);
    expect(chapter, `missing ${id}`).toBeDefined();
    if (!chapter) return;
    expect.soft(chapter.paragraphs.join(" ").length, id).toBeGreaterThan(80);
    expect.soft(chapter.choices.length, id).toBeLessThanOrEqual(5);
    const transitions = chapter.continuation
      ? [chapter.continuation]
      : chapter.choices;
    if (!transitions.length) lengths.push(depth);
    for (const transition of transitions) {
      expect.soft(transitionIds.has(transition.id), transition.id).toBe(false);
      transitionIds.add(transition.id);
      walk(transition.next, depth + 1);
    }
  }
  walk(chapters[0].id, 1);
  expect(seen.size).toBe(chapters.length);
  expect(Math.min(...lengths)).toBeGreaterThanOrEqual(12);
  expect(Math.max(...lengths)).toBeLessThanOrEqual(30);
  expect(lengths.length).toBeGreaterThanOrEqual(40);
  const choices = chapters.filter((chapter) => chapter.choices.length);
  expect(
    choices.filter((chapter) => chapter.choices.length === 1).length /
      choices.length,
  ).toBeLessThanOrEqual(0.2);
});
