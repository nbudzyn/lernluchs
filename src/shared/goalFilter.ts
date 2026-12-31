import type { ReactNode } from "react";
export enum PracticeGoalFocus {
  DevelopWithAI = "DevelopWithAI",
  BuildAIApplications = "BuildAIApplications",
  OperateAndGovernAI = "OperateAndGovernAI",
}

export type LearningPath = { name: string; topicIds: string[] };
export type GoalSearchClient = {
  search: (
    query: string,
    phase: (value: "loading" | "searching") => void,
    signal: AbortSignal,
  ) => Promise<string[]>;
  dispose: () => void;
};
export type FilterTopic = {
  id: string;
  goals: { id: string; focus: PracticeGoalFocus; fields: string[] }[];
};
/** Ein Einzelziel mit den Feldern, die der Schnellfilter durchsucht. */
export type FilterGoal = {
  id: string;
  focus: PracticeGoalFocus;
  fields: string[];
};

/** Auswahl im Lernpfad-Teil; die Zahlen verweisen auf die Reihenfolge des Katalogs. */
export type PathSelection =
  | { kind: "topic"; id: string }
  | { kind: "path"; index: number }
  | { kind: "paths"; indices: number[] }
  | null;

export type SearchState =
  | { status: "idle"; query: "" }
  | { status: "loading"; query: string; phase: "loading" | "searching" }
  | { status: "ready"; query: string; ids: string[] }
  | { status: "error"; query: string; details: string };

/**
 * Kriterien eines Wirkungsbereichs. Der Store hält nur die Kriterien; welche Themen
 * oder Praxisziele treffen, berechnet jeder Leser aus seinen eigenen Einträgen.
 */
export type GoalFilterSnapshot = {
  quickFilter: string;
  focus: readonly PracticeGoalFocus[];
  paths: PathSelection;
  search: SearchState;
  focusNotSaved: boolean;
  pathsNotSaved: boolean;
};

export type GoalFilterActions = {
  setQuickFilter: (value: string) => void;
  setFocus: (focuses: readonly PracticeGoalFocus[]) => void;
  setPaths: (selection: PathSelection) => void;
  applySearch: (query: string) => void;
  clearSearch: () => void;
  reset: () => void;
};

/** Ein Wirkungsbereich, zum Beispiel Themen oder Projekte. */
export type GoalFilterStore = {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => GoalFilterSnapshot;
  /** Aktionen, die im Wirkungsbereich speichern, und welche, die ihn unverändert lassen. */
  stored: GoalFilterActions;
  visit: GoalFilterActions;
  /** Gibt die lokale Suchlaufzeit frei; gehört dem Erzeuger des Wirkungsbereichs. */
  dispose: () => void;
};

export type UseGoalFilter = (input: {
  items: FilterTopic[];
  paths: LearningPath[];
  /** Wirkungsbereich; ohne Vorgabe gehört der Zustand dieser Ansicht. */
  store?: GoalFilterStore;
  temporaryFilters?: boolean;
  /** Fabrik des KI-Suchclients; ohne Wirkungsbereich erzeugt die Ansicht ihn selbst. */
  createClient: () => GoalSearchClient;
  onSelectPath: () => void;
  onClear: (id?: string) => void;
}) => {
  controls: ReactNode;
  visibleIds: ReadonlySet<string>;
  loading: boolean;
  active: boolean;
  pathFilterActive: boolean;
  pathSelection: PathSelection;
  selectedTopic?: string;
  toggleTopic: (id: string) => void;
  reset: () => void;
};

/** Ein Kriterium als entfernbarer Chip; Beschriftung und Rückbau gehören zusammen. */
export type GoalFilterCriterion = { label: string; clear: () => void };

/** Vertrag der kompakten Filterbedienung mit Chip-Leiste. */
export type GoalFilterControlsProps = {
  store: GoalFilterStore;
  /** Besuche ohne eigene Spur: die Aktionen schreiben auch nicht in gemeinsame Einträge. */
  temporary?: boolean;
  /** Trefferzähler des Aufrufers, in seiner Sprache. */
  counter: ReactNode;
  /** Worauf die Suche sucht, zum Beispiel „Themen“ oder „Praxisziele“. */
  itemWord: string;
  /** Was trotz KI-Fehler bedienbar bleibt, zum Beispiel „Schwerpunkte“. */
  usable: string;
  /** Eigene Knöpfe des Aufrufers in derselben Zeile, zum Beispiel ein Bereichsfilter. */
  buttons?: ReactNode;
  /** Kriterien des Aufrufers, die zusätzlich als Chip erscheinen. */
  extra?: readonly GoalFilterCriterion[];
  /** Übernimmt „Alle Filter aufheben“, wenn der Aufrufer weitere Kriterien hält. */
  reset?: () => void;
};
export type GoalFilterControls = (props: GoalFilterControlsProps) => ReactNode;

/** Welche Einzelziele treffen die Kriterien? Die Reihenfolge der Eingabe bleibt. */
export type MatchingGoals = <T extends FilterGoal>(
  goals: readonly T[],
  criteria: {
    selection: readonly PracticeGoalFocus[];
    quickFilter: string;
    aiState: SearchState;
  },
) => T[];
