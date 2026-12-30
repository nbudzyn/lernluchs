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
export type UseGoalFilter = (input: {
  items: FilterTopic[];
  paths: LearningPath[];
  temporaryFilters: boolean;
  createClient: () => GoalSearchClient;
  onSelectPath: () => void;
  onClear: (id?: string) => void;
}) => {
  controls: ReactNode;
  visibleIds: ReadonlySet<string>;
  loading: boolean;
  active: boolean;
  pathFilterActive: boolean;
  pathSelection: object | null;
  selectedTopic?: string;
  toggleTopic: (id: string) => void;
  reset: () => void;
};
