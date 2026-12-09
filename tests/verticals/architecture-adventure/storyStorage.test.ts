import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  readStories,
  saveStories,
  resetStories,
} from "../../../src/verticals/architecture-adventure/storyStorage";
import {
  chaptersForStory,
  decide,
  continueStory,
  visitedChapters,
} from "../../../src/verticals/architecture-adventure/adventure";
import type { Story } from "../../../src/verticals/architecture-adventure/contracts";
const key = "lernluchs.architecture-adventure.v1";
const story = { id: "one", name: "Support", decisions: ["clarify-behavior"] };
beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
describe("local adventure stories", () => {
  it("keeps all three settings separate and rejects decisions from another world", () => {
    const warehouse: Story = {
      id: "warehouse-one",
      name: "Lager",
      adventureId: "warehouse",
      contentVersion: 1,
      decisions: ["warehouse-define-receipt"],
    };
    const steampunk: Story = {
      id: "steampunk-one",
      name: "Grauhafen",
      adventureId: "steampunk",
      contentVersion: 1,
      decisions: ["steampunk-follow-signal"],
    };
    const all = [story, warehouse, steampunk];
    expect(saveStories(all)).toBe(true);
    expect(readStories()).toEqual({ status: "ready", stories: all });
    const saved = localStorage.getItem(key);
    expect(
      saveStories([
        story,
        warehouse,
        { ...steampunk, decisions: warehouse.decisions },
      ]),
    ).toBe(false);
    expect(
      saveStories([story, warehouse, { ...steampunk, contentVersion: 3 }]),
    ).toBe(false);
    expect(localStorage.getItem(key)).toBe(saved);
    expect(visitedChapters(steampunk).at(-1)?.id).toBe("steampunk-beacon");
  });
  it.each([
    { adventureId: "support", contentVersion: 2, endings: 8 },
    { adventureId: "support", contentVersion: 3, endings: 51 },
    { adventureId: "warehouse", contentVersion: 1, endings: 51 },
    { adventureId: "steampunk", contentVersion: 1, endings: 51 },
  ] as const)(
    "round-trips every complete $adventureId version $contentVersion path alongside the unchanged legacy ending",
    ({ adventureId, contentVersion, endings }) => {
      const newStory: Story = {
        id: "long",
        name: "Langer Weg",
        decisions: [],
        contentVersion,
        adventureId,
      };
      const learnedTopicIds = chaptersForStory(newStory).flatMap((chapter) =>
        chapter.choices.map((choice) => choice.requirement.topicId),
      );
      const learning = { learnedTopicIds, completedPracticeGoals: [] };
      const completed: Story[] = [];
      function finish(current: Story) {
        const path = visitedChapters(current);
        const chapter = path.at(-1)!;
        if (chapter.continuation) {
          const next = continueStory(current, chapter.id);
          expect(next).not.toBeNull();
          finish(next!);
        } else if (!chapter.choices.length) {
          expect(path.length).toBeGreaterThanOrEqual(12);
          completed.push({ ...current, id: `long-${completed.length}` });
        } else {
          for (const choice of chapter.choices) {
            const next = decide(current, chapter.id, choice.id, learning);
            expect(next).not.toBeNull();
            finish(next!);
          }
        }
      }
      finish(newStory);
      expect(completed.length).toBe(endings);
      const legacy = {
        ...story,
        decisions: ["clarify-behavior", "keep-small", "evaluate-small"],
      };
      expect(visitedChapters(legacy)).toHaveLength(4);
      expect(visitedChapters(legacy).at(-1)?.choices).toHaveLength(0);
      const all = [legacy, ...completed];
      expect(saveStories(all)).toBe(true);
      expect(readStories()).toEqual({ status: "ready", stories: all });
      for (const complete of completed) {
        expect(
          decide(complete, "one-shot", "reproduce-failure", learning),
        ).toBeNull();
      }
    },
  );
  it("rejects unknown content versions without overwriting a legacy story", () => {
    expect(saveStories([story])).toBe(true);
    const raw = localStorage.getItem(key);
    expect(
      saveStories([{ ...story, contentVersion: 999 } as typeof story]),
    ).toBe(false);
    expect(localStorage.getItem(key)).toBe(raw);
  });
  it("round-trips multiple independent stories and preserves immutable paths", () => {
    expect(readStories()).toEqual({ status: "ready", stories: [] });
    expect(
      saveStories([story, { id: "two", name: "Anderer Weg", decisions: [] }]),
    ).toBe(true);
    expect(readStories()).toEqual({
      status: "ready",
      stories: [story, { id: "two", name: "Anderer Weg", decisions: [] }],
    });
  });
  it("refuses damaged, incompatible and impossible histories without overwriting other or original data", () => {
    localStorage.setItem("unrelated", "keep");
    for (const raw of [
      "{",
      JSON.stringify({ version: 2, stories: [] }),
      ...[
        [{ ...story, decisions: ["unknown"] }],
        [{ ...story, decisions: ["clarify-behavior", "reproduce-failure"] }],
        [story, story],
        [{ ...story, name: " " }],
      ].map((stories) =>
        JSON.stringify({ version: 1, treeVersion: 1, stories }),
      ),
    ]) {
      localStorage.setItem(key, raw);
      expect.soft(readStories().status).toBe("damaged");
      expect.soft(saveStories([])).toBe(false);
      expect.soft(localStorage.getItem(key)).toBe(raw);
    }
    expect(resetStories()).toBe(true);
    expect(localStorage.getItem("unrelated")).toBe("keep");
  });
  it("reports inaccessible storage and failed writes without claiming a saved mutation", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    expect(saveStories([story])).toBe(false);
    expect(readStories()).toEqual({ status: "ready", stories: [] });
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(readStories().status).toBe("unavailable");
  });
});
