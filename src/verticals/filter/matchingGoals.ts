import type {
  FilterGoal,
  PracticeGoalFocus,
  SearchState,
} from "../../shared/goalFilter";

/**
 * Treffer je Einzelziel; die Reihenfolge der Eingabe bleibt erhalten. Eine
 * laufende oder fehlgeschlagene Suche schränkt nicht ein, nur ihr Ergebnis.
 */
export function matchingGoals<T extends FilterGoal>(
  goals: readonly T[],
  {
    selection,
    quickFilter,
    aiState,
  }: {
    selection: readonly PracticeGoalFocus[];
    quickFilter: string;
    aiState: SearchState;
  },
) {
  const activeIds = aiState.status === "ready" ? new Set(aiState.ids) : null;
  const needle = quickFilter.toLowerCase();
  return goals.filter(
    (goal) =>
      (!selection.length || selection.includes(goal.focus)) &&
      (!activeIds || activeIds.has(goal.id)) &&
      (!needle ||
        goal.fields.some((field) => field.toLowerCase().includes(needle))),
  );
}
