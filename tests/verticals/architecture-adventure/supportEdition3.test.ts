import { expect, it } from "vitest";
import {
  editionFor,
  stepsOf,
} from "../../../src/verticals/architecture-adventure/editions";

const revisedChapters = stepsOf(editionFor("support", 3)!);

it("limits chapters with a single option to at most 20 percent of decision chapters", () => {
  const decisions = revisedChapters.filter(
    (chapter) => chapter.choices.length > 0,
  );
  const singleOptions = decisions.filter(
    (chapter) => chapter.choices.length === 1,
  );
  expect(singleOptions.length / decisions.length).toBeLessThanOrEqual(0.2);
});

it("keeps all chapters reachable with finite 12–24 step paths, distinct endings and at most five alternatives", () => {
  const byId = new Map(revisedChapters.map((chapter) => [chapter.id, chapter]));
  expect(byId.size).toBe(revisedChapters.length);
  const active = new Set<string>();
  const seen = new Set<string>();
  const incoming = new Map<string, number>();
  function walk(id: string): { min: number; max: number; endings: number } {
    expect(active.has(id), `cycle at ${id}`).toBe(false);
    const chapter = byId.get(id);
    expect(chapter, `missing chapter ${id}`).toBeDefined();
    if (!chapter || active.has(id)) throw new Error(`Invalid graph at ${id}`);
    active.add(id);
    seen.add(id);
    expect.soft(chapter.choices.length, id).toBeLessThanOrEqual(5);
    expect
      .soft(chapter.paragraphs.join(" ").trim().length, id)
      .toBeGreaterThan(0);
    if (chapter.continuation) expect.soft(chapter.choices, id).toHaveLength(0);
    const next = chapter.continuation
      ? [chapter.continuation.next]
      : chapter.choices.map((choice) => choice.next);
    const children = next.map((child) => {
      incoming.set(child, (incoming.get(child) ?? 0) + 1);
      return walk(child);
    });
    active.delete(id);
    return children.length
      ? {
          min: 1 + Math.min(...children.map((child) => child.min)),
          max: 1 + Math.max(...children.map((child) => child.max)),
          endings: children.reduce((sum, child) => sum + child.endings, 0),
        }
      : { min: 1, max: 1, endings: 1 };
  }
  const metrics = walk(revisedChapters[0].id);
  expect(seen.size).toBe(revisedChapters.length);
  expect(metrics.min).toBeGreaterThanOrEqual(12);
  expect(metrics.max).toBeLessThanOrEqual(24);
  expect(metrics.endings).toBeGreaterThan(8);
  expect([...incoming.values()].filter((count) => count > 1)).toHaveLength(0);
});
