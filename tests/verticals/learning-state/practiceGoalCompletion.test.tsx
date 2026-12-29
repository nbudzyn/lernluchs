import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { usePracticeGoalCompletion } from "../../../src/verticals/learning-state";

const key = "lernluchs.practice-goal-completion.v1";
beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("stores and restores explicit topic-scoped goals without touching sources or check results", () => {
  localStorage.setItem("lernluchs.source-completion.v1", "unchanged");
  const hook = renderHook(() => usePracticeGoalCompletion());
  act(() => {
    hook.result.current.setPracticeGoalCompleted("one", "shared", true);
    hook.result.current.setPracticeGoalCompleted("two", "shared", true);
  });
  act(() =>
    expect(
      hook.result.current.setPracticeGoalCompleted("one", "shared", true),
    ).toBe(true),
  );
  expect(hook.result.current.completedPracticeGoals).toEqual([
    { topicId: "one", subtopicId: "shared" },
    { topicId: "two", subtopicId: "shared" },
  ]);
  hook.unmount();
  const restored = renderHook(() => usePracticeGoalCompletion());
  act(() =>
    expect(
      restored.result.current.setPracticeGoalCompleted("one", "shared", false),
    ).toBe(true),
  );
  expect(restored.result.current.completedPracticeGoals).toEqual([
    { topicId: "two", subtopicId: "shared" },
  ]);
  expect(localStorage.getItem("lernluchs.source-completion.v1")).toBe(
    "unchanged",
  );
});

it("combines manual and implemented goals once without persisting project progress", () => {
  const manual = { topicId: "one", subtopicId: "shared" };
  const project = { topicId: "two", subtopicId: "shared" };
  localStorage.setItem(
    key,
    JSON.stringify({ version: 1, completedPracticeGoals: [manual] }),
  );
  const write = vi.spyOn(Storage.prototype, "setItem");
  const remove = vi.spyOn(Storage.prototype, "removeItem");
  const hook = renderHook((goals) => usePracticeGoalCompletion(goals), {
    initialProps: [manual, project],
  });
  expect(hook.result.current.completedPracticeGoals).toEqual([manual, project]);
  expect(hook.result.current.manualPracticeGoals).toEqual([manual]);
  hook.rerender([]);
  expect(hook.result.current.completedPracticeGoals).toEqual([manual]);
  expect(write).not.toHaveBeenCalled();
  expect(remove).not.toHaveBeenCalled();
});

it("rejects stale changes in either direction until implementation is withdrawn", () => {
  const goal = { topicId: "one", subtopicId: "shared" };
  const hook = renderHook((goals) => usePracticeGoalCompletion(goals), {
    initialProps: [] as (typeof goal)[],
  });
  const change = hook.result.current.setPracticeGoalCompleted;
  const write = vi.spyOn(Storage.prototype, "setItem");
  hook.rerender([goal]);
  act(() => {
    expect.soft(change("one", "shared", true)).toBe(false);
    expect.soft(change("one", "shared", false)).toBe(false);
  });
  expect(write).not.toHaveBeenCalled();
  hook.rerender([]);
  act(() => expect(change("one", "shared", true)).toBe(true));
});

it("keeps successful marks through write and read failures and supports retry", () => {
  const hook = renderHook(() => usePracticeGoalCompletion());
  act(() =>
    expect(
      hook.result.current.setPracticeGoalCompleted("topic", "goal", true),
    ).toBe(true),
  );
  const saved = localStorage.getItem(key);
  const write = vi
    .spyOn(Storage.prototype, "setItem")
    .mockImplementationOnce(() => {
      throw new Error("blocked");
    });
  act(() =>
    expect(
      hook.result.current.setPracticeGoalCompleted("topic", "goal", false),
    ).toBe(false),
  );
  expect(localStorage.getItem(key)).toBe(saved);
  expect(hook.result.current.completedPracticeGoals).toHaveLength(1);
  expect(hook.result.current.notice).toContain("nicht gespeichert");
  write.mockRestore();
  const read = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  act(() =>
    expect(
      hook.result.current.setPracticeGoalCompleted("topic", "goal", false),
    ).toBe(false),
  );
  expect(hook.result.current.completedPracticeGoals).toHaveLength(1);
  expect(hook.result.current.notice).toContain("nicht geladen");
  read.mockRestore();
  act(() =>
    expect(
      hook.result.current.setPracticeGoalCompleted("topic", "goal", false),
    ).toBe(true),
  );
  expect(hook.result.current.completedPracticeGoals).toEqual([]);
});

it("resets only malformed practice data and preserves unknown but well-formed goal IDs", () => {
  for (const data of [
    "bad",
    "null",
    JSON.stringify({ version: 2, completedPracticeGoals: [] }),
    JSON.stringify({
      version: 1,
      completedPracticeGoals: [{ topicId: "a", subtopicId: "" }],
    }),
    JSON.stringify({
      version: 1,
      completedPracticeGoals: [
        { topicId: "a", subtopicId: "b" },
        { topicId: "a", subtopicId: "b" },
      ],
    }),
  ]) {
    localStorage.setItem(key, data);
    localStorage.setItem("other", "keep");
    const hook = renderHook(() => usePracticeGoalCompletion());
    expect.soft(hook.result.current.notice, data).toContain("beschädigt");
    expect.soft(localStorage.getItem(key), data).toBeNull();
    expect.soft(localStorage.getItem("other"), data).toBe("keep");
    hook.unmount();
  }
  const completedPracticeGoals = [{ topicId: "removed", subtopicId: "old" }];
  localStorage.setItem(
    key,
    JSON.stringify({ version: 1, completedPracticeGoals }),
  );
  const hook = renderHook(() => usePracticeGoalCompletion());
  expect(hook.result.current.completedPracticeGoals).toEqual(
    completedPracticeGoals,
  );
});
