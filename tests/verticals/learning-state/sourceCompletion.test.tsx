import { act, cleanup, renderHook } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useSourceCompletion } from "../../../src/verticals/learning-state";

const key = "lernluchs.source-completion.v1";
const learnedKey = "lernluchs.learning-progress.v1";
const url = "https://example.test/source";

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("stores and restores explicit source marks independently of learned topics, including removed sources", () => {
  const learned = JSON.stringify({ version: 1, learnedTopicIds: ["topic-a"] });
  localStorage.setItem(learnedKey, learned);
  localStorage.setItem(
    key,
    JSON.stringify({
      version: 1,
      completedSourceUrls: ["https://example.test/removed"],
    }),
  );
  const hook = renderHook(() => useSourceCompletion());
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, true)).toBe(true),
  );
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, true)).toBe(true),
  );
  expect(hook.result.current.completedSourceUrls).toEqual([
    "https://example.test/removed",
    url,
  ]);
  hook.unmount();
  const restored = renderHook(() => useSourceCompletion());
  expect(restored.result.current.completedSourceUrls).toContain(url);
  act(() =>
    expect(restored.result.current.setSourceCompleted(url, false)).toBe(true),
  );
  expect(JSON.parse(localStorage.getItem(key)!)).toEqual({
    version: 1,
    completedSourceUrls: ["https://example.test/removed"],
  });
  expect(localStorage.getItem(learnedKey)).toBe(learned);
});

it("preserves the saved state on failed mark and reset writes and allows a successful retry", () => {
  const hook = renderHook(() => useSourceCompletion());
  const write = vi.spyOn(Storage.prototype, "setItem");
  for (const completed of [true, false]) {
    const before = localStorage.getItem(key);
    write.mockImplementationOnce(() => {
      throw new Error("blocked");
    });
    act(() =>
      expect(hook.result.current.setSourceCompleted(url, completed)).toBe(
        false,
      ),
    );
    expect(hook.result.current.completedSourceUrls.includes(url)).toBe(
      !completed,
    );
    expect(localStorage.getItem(key)).toBe(before);
    expect(hook.result.current.notice).toContain("nicht gespeichert");
    act(() =>
      expect(hook.result.current.setSourceCompleted(url, completed)).toBe(true),
    );
    expect(hook.result.current.completedSourceUrls.includes(url)).toBe(
      completed,
    );
    expect(hook.result.current.notice).toBeNull();
  }
});

it("resets only its own malformed data and reports reset failures", () => {
  for (const value of [
    "not json",
    "null",
    JSON.stringify({ version: 2, completedSourceUrls: [] }),
    JSON.stringify({ version: 1 }),
    JSON.stringify({ version: 1, completedSourceUrls: [42] }),
    JSON.stringify({ version: 1, completedSourceUrls: [""] }),
    JSON.stringify({ version: 1, completedSourceUrls: [url, url] }),
  ]) {
    localStorage.setItem(key, value);
    localStorage.setItem(learnedKey, "unchanged");
    const hook = renderHook(() => useSourceCompletion());
    expect.soft(hook.result.current.completedSourceUrls, value).toEqual([]);
    expect.soft(hook.result.current.notice, value).toContain("beschädigt");
    expect.soft(localStorage.getItem(key), value).toBeNull();
    expect.soft(localStorage.getItem(learnedKey), value).toBe("unchanged");
    hook.unmount();
  }
  localStorage.setItem(key, "invalid");
  vi.spyOn(Storage.prototype, "removeItem").mockImplementationOnce(() => {
    throw new Error("blocked");
  });
  const hook = renderHook(() => useSourceCompletion());
  expect(hook.result.current.notice).toContain("nicht zurückgesetzt");
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, true)).toBe(true),
  );
  expect(hook.result.current.completedSourceUrls).toEqual([url]);
});

it("preserves unreadable data and recovers without overwriting other marks", () => {
  localStorage.setItem(
    key,
    JSON.stringify({
      version: 1,
      completedSourceUrls: ["https://example.test/other"],
    }),
  );
  const read = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  const write = vi.spyOn(Storage.prototype, "setItem");
  const remove = vi.spyOn(Storage.prototype, "removeItem");
  const hook = renderHook(() => useSourceCompletion(), { wrapper: StrictMode });
  expect(hook.result.current.notice).toContain("nicht geladen");
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, true)).toBe(false),
  );
  expect(write).not.toHaveBeenCalled();
  expect(remove).not.toHaveBeenCalled();
  read.mockRestore();
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, true)).toBe(true),
  );
  expect(hook.result.current.completedSourceUrls).toEqual([
    "https://example.test/other",
    url,
  ]);
});

it("keeps displayed marks when storage becomes unreadable during a reset, then allows retry", () => {
  const hook = renderHook(() => useSourceCompletion());
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, true)).toBe(true),
  );
  act(() =>
    expect(
      hook.result.current.setSourceCompleted(
        "https://example.test/other",
        true,
      ),
    ).toBe(true),
  );
  const read = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, false)).toBe(false),
  );
  expect(hook.result.current.completedSourceUrls).toEqual([
    url,
    "https://example.test/other",
  ]);
  expect(hook.result.current.notice).toContain("nicht geladen");
  read.mockRestore();
  act(() =>
    expect(hook.result.current.setSourceCompleted(url, false)).toBe(true),
  );
  expect(hook.result.current.completedSourceUrls).toEqual([
    "https://example.test/other",
  ]);
  expect(hook.result.current.notice).toBeNull();
});
