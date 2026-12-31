import { beforeEach, expect, it, vi } from "vitest";
import { createGoalFilterStore } from "../../../src/verticals/filter/goalFilterStore";
import type { GoalFilterScope } from "../../../src/verticals/filter/goalFilterStore";
import { PracticeGoalFocus } from "../../../src/shared/goalFilter";

const focusKey = "lernluchs.practice-focus-filter.v1";
const pathKey = "lernluchs.learning-path-filter.v1";

function scope(overrides: Partial<GoalFilterScope> = {}) {
  return {
    paths: [],
    createClient: () => ({
      search: async () => [],
      dispose: () => {},
    }),
    persistence: "visit",
    ...overrides,
  } satisfies GoalFilterScope;
}

beforeEach(() => localStorage.clear());

/** Ein Makroaufgaben-Schritt lässt alle nachlaufenden Zusagen abarbeiten. */
async function settle() {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

it("ignores late results after reset or replacement and keeps errors retryable", async () => {
  const pending: ((ids: string[]) => void)[] = [];
  const search = vi.fn(
    () => new Promise<string[]>((resolve) => pending.push(resolve)),
  );
  const client = { search, dispose: vi.fn() };
  const store = createGoalFilterStore(
    scope({ createClient: () => client, persistence: "stored" }),
  );
  store.stored.applySearch("erste Frage");
  expect(store.getSnapshot().search.status).toBe("loading");
  store.stored.reset();
  pending[0](["late-result"]);
  await settle();
  expect(store.getSnapshot().search).toEqual({ status: "idle", query: "" });
  store.stored.applySearch("zweite Frage");
  store.stored.applySearch("dritte Frage");
  pending[1](["obsolete"]);
  await settle();
  expect(store.getSnapshot().search.status).toBe("loading");
  pending[2](["current"]);
  await settle();
  expect(store.getSnapshot().search).toEqual({
    status: "ready",
    query: "dritte Frage",
    ids: ["current"],
  });
  search.mockRejectedValueOnce(new Error("synthetic unavailable model"));
  store.stored.applySearch("Fehlerfall");
  await settle();
  expect(store.getSnapshot().search).toEqual({
    status: "error",
    query: "Fehlerfall",
    details: "Error: synthetic unavailable model",
  });
  expect(client.dispose).toHaveBeenCalled();
});

it("notifies every reader of one scope and no reader of another", () => {
  const store = createGoalFilterStore(scope({ persistence: "stored" }));
  const other = createGoalFilterStore(scope({ persistence: "visit" }));
  const first = vi.fn();
  const second = vi.fn();
  const unrelated = vi.fn();
  store.subscribe(first);
  store.subscribe(second);
  other.subscribe(unrelated);
  store.stored.setQuickFilter("Auftrag");
  expect(first).toHaveBeenCalled();
  expect(second).toHaveBeenCalled();
  expect(unrelated).not.toHaveBeenCalled();
  expect(other.getSnapshot().quickFilter).toBe("");
});

it("keeps the snapshot referentially stable until a criterion changes", () => {
  const store = createGoalFilterStore(scope({ persistence: "stored" }));
  const before = store.getSnapshot();
  store.subscribe(() => {})();
  expect(store.getSnapshot()).toBe(before);
  store.stored.setQuickFilter("a");
  expect(store.getSnapshot()).not.toBe(before);
});

it("reads stored criteria only for a persisted scope", () => {
  localStorage.setItem(
    focusKey,
    JSON.stringify([PracticeGoalFocus.BuildAIApplications]),
  );
  localStorage.setItem(
    pathKey,
    JSON.stringify({ version: 1, pathNames: ["Grundlagen"] }),
  );
  const paths = [{ name: "Grundlagen", topicIds: ["t1"] }];
  const stored = createGoalFilterStore(scope({ paths, persistence: "stored" }));
  const visit = createGoalFilterStore(scope({ paths, persistence: "visit" }));
  expect(stored.getSnapshot().focus).toEqual([
    PracticeGoalFocus.BuildAIApplications,
  ]);
  expect(stored.getSnapshot().paths).toEqual({ kind: "paths", indices: [0] });
  expect(visit.getSnapshot().focus).toEqual([]);
  expect(visit.getSnapshot().paths).toBeNull();
});

it("writes only through the stored actions of its own scope", () => {
  const store = createGoalFilterStore(scope({ persistence: "stored" }));
  store.visit.setQuickFilter("Schnellfilter ohne Wirkung");
  store.visit.setFocus([PracticeGoalFocus.DevelopWithAI]);
  store.visit.setPaths({ kind: "topic", id: "t1" });
  expect(localStorage.getItem(focusKey)).toBeNull();
  const limited = createGoalFilterStore(scope({ persistence: "visit" }));
  limited.stored.setFocus([PracticeGoalFocus.OperateAndGovernAI]);
  limited.stored.reset();
  expect(localStorage.getItem(focusKey)).toBeNull();
  expect(localStorage.getItem(pathKey)).toBeNull();
  store.stored.setFocus([PracticeGoalFocus.DevelopWithAI]);
  expect(localStorage.getItem(focusKey)).toBe(
    JSON.stringify([PracticeGoalFocus.DevelopWithAI]),
  );
  store.stored.reset();
  expect(localStorage.getItem(focusKey)).toBe(JSON.stringify([]));
  expect(JSON.parse(localStorage.getItem(pathKey) ?? "null").pathNames).toEqual(
    [],
  );
});

it("reports a failed write without losing the selection", () => {
  const store = createGoalFilterStore(scope({ persistence: "stored" }));
  const failing = vi
    .spyOn(Storage.prototype, "setItem")
    .mockImplementation(() => {
      throw new Error("quota");
    });
  store.stored.setFocus([PracticeGoalFocus.BuildAIApplications]);
  expect(store.getSnapshot().focus).toEqual([
    PracticeGoalFocus.BuildAIApplications,
  ]);
  expect(store.getSnapshot().focusNotSaved).toBe(true);
  failing.mockRestore();
  store.stored.setFocus([
    PracticeGoalFocus.BuildAIApplications,
    PracticeGoalFocus.OperateAndGovernAI,
  ]);
  expect(store.getSnapshot().focusNotSaved).toBe(false);
});

it("releases the search client when the scope is disposed", () => {
  const dispose = vi.fn();
  const store = createGoalFilterStore(
    scope({
      persistence: "stored",
      createClient: () => ({ search: async () => [], dispose }),
    }),
  );
  store.stored.applySearch("Frage");
  store.dispose();
  expect(dispose).toHaveBeenCalled();
});
