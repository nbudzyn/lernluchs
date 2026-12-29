import { it, expect } from "vitest";
it("keeps ranks 1–6, varies topics per round and never repeats a goal", async () => {
  const { orderedGoals } =
    await import("../../../src/verticals/project-planning/planning");
  const goals = Array.from({ length: 116 }, (_, i) => ({
    rank: i + 1,
    topicId: i === 7 ? "7" : String(i + 1),
  }));
  const order = orderedGoals(goals, new Set([1, 3]));
  expect(order.slice(0, 7).map((g) => g.rank)).toEqual([2, 4, 5, 6, 7, 9, 8]);
  expect(new Set(order).size).toBe(116);
  expect(order.slice(-2).map((g) => g.rank)).toEqual([1, 3]);
});
