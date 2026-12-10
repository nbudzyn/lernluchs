import { describe, expect, it } from "vitest";
import {
  editionFor,
  stepsOf,
} from "../../../src/verticals/architecture-adventure/editions";

const expandedChapters = stepsOf(editionFor("support", 2)!);

describe("expanded support-assistant story", () => {
  it("offers all 96 current practice goals as decisions", () => {
    const goals = new Set(
      expandedChapters.flatMap((chapter) =>
        chapter.choices.map(
          (choice) =>
            `${choice.requirement.topicId}/${choice.requirement.subtopicId}`,
        ),
      ),
    );
    expect(goals.size).toBe(96);
  });

  it("has only reachable chapters, no cycles, at most five alternatives and 12–24 reading steps", () => {
    const byId = new Map(
      expandedChapters.map((chapter) => [chapter.id, chapter]),
    );
    expect(byId.size).toBe(expandedChapters.length);
    const active = new Set<string>();
    const lengths = new Map<string, { min: number; max: number }>();
    function visit(id: string): { min: number; max: number } {
      expect(active.has(id), `cycle at ${id}`).toBe(false);
      const cached = lengths.get(id);
      if (cached) return cached;
      const chapter = byId.get(id);
      expect(chapter, `missing chapter ${id}`).toBeDefined();
      if (!chapter || active.has(id)) throw new Error(`Invalid graph at ${id}`);
      active.add(id);
      expect.soft(chapter.choices.length, id).toBeLessThanOrEqual(5);
      const children = chapter.choices.map((choice) => visit(choice.next));
      const result = children.length
        ? {
            min: 1 + Math.min(...children.map((child) => child.min)),
            max: 1 + Math.max(...children.map((child) => child.max)),
          }
        : { min: 1, max: 1 };
      active.delete(id);
      lengths.set(id, result);
      return result;
    }
    const result = visit(expandedChapters[0].id);
    expect(lengths.size).toBe(expandedChapters.length);
    expect(result.min).toBeGreaterThanOrEqual(12);
    expect(result.max).toBeLessThanOrEqual(24);
    expect(
      expandedChapters.filter((chapter) => !chapter.choices.length).length,
    ).toBeGreaterThan(1);
  });
});
