import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useSemanticFilter } from "../../../src/verticals/filter/useSemanticFilter";
it("ignores late results after reset or replacement and keeps errors retryable", async () => {
  const pending: ((ids: string[]) => void)[] = [];
  const search = vi.fn(
    () => new Promise<string[]>((resolve) => pending.push(resolve)),
  );
  const client = { search, dispose: vi.fn() };
  const { result } = renderHook(() => useSemanticFilter(() => client));
  act(() => result.current.apply("erste Frage"));
  expect(result.current.state.status).toBe("loading");
  act(() => result.current.clear());
  await act(async () => pending[0](["late-result"]));
  expect(result.current.state.status).toBe("idle");
  act(() => result.current.apply("zweite Frage"));
  act(() => result.current.apply("dritte Frage"));
  await act(async () => pending[1](["obsolete"]));
  expect(result.current.state.status).toBe("loading");
  await act(async () => pending[2](["current"]));
  expect(result.current.state).toEqual({
    status: "ready",
    query: "dritte Frage",
    ids: ["current"],
  });
  search.mockRejectedValueOnce(new Error("synthetic unavailable model"));
  await act(async () => result.current.apply("Fehlerfall"));
  expect(result.current.state).toEqual({
    status: "error",
    query: "Fehlerfall",
    details: "Error: synthetic unavailable model",
  });
  expect(client.dispose).toHaveBeenCalled();
});
