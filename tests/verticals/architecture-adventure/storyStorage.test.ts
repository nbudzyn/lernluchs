import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  readStories,
  saveStories,
  resetStories,
} from "../../../src/verticals/architecture-adventure/storyStorage";
const key = "lernluchs.architecture-adventure.v1";
const story = { id: "one", name: "Support", decisions: ["clarify-behavior"] };
beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
describe("local adventure stories", () => {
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
