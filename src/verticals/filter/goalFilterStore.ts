import type {
  GoalFilterActions,
  GoalFilterSnapshot,
  GoalFilterStore,
  GoalSearchClient,
  LearningPath,
  PathSelection,
  PracticeGoalFocus,
  SearchState,
} from "../../shared/goalFilter";
import { readFocus, saveFocus } from "./focusFilter";
import { readPathFilter, savePathFilter } from "./pathFilter";

export type GoalFilterScope = {
  /** Reihenfolge wie im Katalog des Aufrufers; nur für Lesen und Speichern der Lernpfade. */
  paths: LearningPath[];
  createClient: () => GoalSearchClient;
  /** `stored` liest und schreibt die gemeinsamen Einträge, `visit` berührt sie nicht. */
  persistence: "stored" | "visit";
};

/**
 * Kriterien eines Wirkungsbereichs, frei von React und Anzeige. Welche Einträge
 * treffen, berechnet jeder Leser selbst; hier liegt nur die gemeinsame Auswahl.
 */
export function createGoalFilterStore(scope: GoalFilterScope): GoalFilterStore {
  // Auch die stored-Rolle eines Aufrufers schreibt nie in einen visit-Bereich.
  const persistent = scope.persistence === "stored";
  let quickFilter = "";
  let focus: PracticeGoalFocus[] = persistent ? readFocus() : [];
  let paths: PathSelection = persistent ? readPathFilter(scope.paths) : null;
  let search: SearchState = { status: "idle", query: "" };
  let focusNotSaved = false;
  let pathsNotSaved = false;
  let snapshot: GoalFilterSnapshot = {
    quickFilter,
    focus,
    paths,
    search,
    focusNotSaved,
    pathsNotSaved,
  };
  const listeners = new Set<() => void>();
  let client: GoalSearchClient | null = null;
  let request: AbortController | null = null;

  function publish() {
    snapshot = {
      quickFilter,
      focus,
      paths,
      search,
      focusNotSaved,
      pathsNotSaved,
    };
    // Kopie: ein Zuhörer kann sich während der Meldung abmelden.
    for (const listener of Array.from(listeners)) listener();
  }

  function setQuickFilter(value: string) {
    if (quickFilter === value) return;
    quickFilter = value;
    publish();
  }

  function setFocus(selection: readonly PracticeGoalFocus[], persist: boolean) {
    focus = [...selection];
    if (persist && persistent) focusNotSaved = !saveFocus(focus);
    publish();
  }

  function setPaths(selection: PathSelection, persist: boolean) {
    paths = selection;
    if (persist && persistent)
      pathsNotSaved = !savePathFilter(selection, scope.paths);
    publish();
  }

  function clearSearch() {
    request?.abort();
    request = null;
    client?.dispose();
    client = null;
    if (search.status === "idle") return;
    search = { status: "idle", query: "" };
    publish();
  }

  function applySearch(value: string) {
    const query = value.trim();
    if (!query) {
      clearSearch();
      return;
    }
    request?.abort();
    const current = new AbortController();
    request = current;
    search = { status: "loading", query, phase: "loading" };
    publish();
    client ??= scope.createClient();
    void client
      .search(
        query,
        (phase) => {
          if (request !== current) return;
          search = { status: "loading", query, phase };
          publish();
        },
        current.signal,
      )
      .then((ids) => {
        if (request !== current) return;
        search = { status: "ready", query, ids };
        publish();
      })
      .catch((error: unknown) => {
        if (request !== current) return;
        search = {
          status: "error",
          query,
          details:
            error instanceof Error
              ? error.name + ": " + error.message
              : String(error),
        };
        publish();
      });
  }

  /** Ein Schritt ohne Zwischenzustände, damit kein Leser eine halbleere Auswahl sieht. */
  function reset(persist: boolean) {
    quickFilter = "";
    request?.abort();
    request = null;
    client?.dispose();
    client = null;
    search = { status: "idle", query: "" };
    focus = [];
    paths = null;
    if (persist && persistent) {
      focusNotSaved = !saveFocus(focus);
      pathsNotSaved = !savePathFilter(paths, scope.paths);
    }
    publish();
  }

  const actions = (persist: boolean): GoalFilterActions => ({
    setQuickFilter,
    setFocus: (selection) => setFocus(selection, persist),
    setPaths: (selection) => setPaths(selection, persist),
    applySearch,
    clearSearch,
    reset: () => reset(persist),
  });

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
    stored: actions(true),
    visit: actions(false),
    dispose() {
      request?.abort();
      request = null;
      client?.dispose();
      client = null;
    },
  };
}
