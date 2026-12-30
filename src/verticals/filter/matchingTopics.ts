import type {
  FilterTopic,
  LearningPath,
  PracticeGoalFocus,
} from "../../shared/goalFilter";
import type { useSemanticFilter } from "./useSemanticFilter";

export function matchingTopics(
  items: FilterTopic[],
  {
    paths,
    selection,
    quickFilter,
    aiState,
  }: {
    paths: LearningPath[];
    selection: PracticeGoalFocus[];
    quickFilter: string;
    aiState: ReturnType<typeof useSemanticFilter>["state"];
  },
) {
  const activeIds = new Set(paths.flatMap((path) => path.topicIds));
  const pathItems = items.filter(
    (item) => !paths.length || activeIds.has(item.id),
  );

  const matches = aiState.status === "ready" ? new Set(aiState.ids) : null;
  const needle = quickFilter.toLowerCase();
  return pathItems.filter((item) =>
    item.goals.some(
      (goal) =>
        (!selection.length || selection.includes(goal.focus)) &&
        (!matches || matches.has(goal.id)) &&
        (!needle ||
          goal.fields.some((text) => text.toLowerCase().includes(needle))),
    ),
  );
}
