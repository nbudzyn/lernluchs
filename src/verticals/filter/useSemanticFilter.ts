import { useCallback, useEffect, useRef, useState } from "react";
import type { GoalSearchClient } from "../../shared/goalFilter";
type SemanticFilterState =
  | { status: "idle"; query: "" }
  | { status: "loading"; query: string; phase: "loading" | "searching" }
  | { status: "ready"; query: string; ids: string[] }
  | { status: "error"; query: string; details: string };

export function useSemanticFilter(createClient: () => GoalSearchClient) {
  const client = useRef<GoalSearchClient | null>(null);
  const request = useRef<AbortController | null>(null);
  const [state, setState] = useState<SemanticFilterState>({
    status: "idle",
    query: "",
  });
  const clear = useCallback(() => {
    request.current?.abort();
    request.current = null;
    client.current?.dispose();
    setState({ status: "idle", query: "" });
  }, []);
  const apply = useCallback(
    (value: string) => {
      const query = value.trim();
      if (!query) {
        clear();
        return;
      }
      request.current?.abort();
      const current = new AbortController();
      request.current = current;
      setState({ status: "loading", query, phase: "loading" });
      client.current ??= createClient();
      void client.current
        .search(
          query,
          (phase) => {
            if (request.current === current)
              setState({ status: "loading", query, phase });
          },
          current.signal,
        )
        .then((ids) => {
          if (request.current === current)
            setState({ status: "ready", query, ids });
        })
        .catch((error: unknown) => {
          if (request.current === current)
            setState({
              status: "error",
              query,
              details:
                error instanceof Error
                  ? error.name + ": " + error.message
                  : String(error),
            });
        });
    },
    [clear, createClient],
  );
  useEffect(
    () => () => {
      request.current?.abort();
      client.current?.dispose();
    },
    [],
  );
  return { state, apply, clear };
}
