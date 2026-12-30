import { useCallback, useState } from "react";
import { PracticeGoalFocus } from "../../shared/goalFilter";

const focuses = Object.values(PracticeGoalFocus);
const labels: Record<PracticeGoalFocus, string> = {
  DevelopWithAI: "Mit KI entwickeln",
  BuildAIApplications: "KI-Anwendungen entwickeln",
  OperateAndGovernAI: "KI auswählen, betreiben und verantworten",
};
const key = "lernluchs.practice-focus-filter.v1";
function readSelection() {
  try {
    const values: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(values)
      ? focuses.filter((focus) => values.includes(focus))
      : [];
  } catch {
    return [];
  }
}
export function useFocusFilter(temporary: boolean) {
  const [selection, setSelection] = useState(readSelection);
  const [notSaved, setNotSaved] = useState(false);
  const change = useCallback(
    (next: PracticeGoalFocus[]) => {
      setSelection(next);
      if (temporary) return;
      try {
        localStorage.setItem(key, JSON.stringify(next));
        setNotSaved(false);
      } catch {
        setNotSaved(true);
      }
    },
    [temporary],
  );
  return {
    selection,
    change,
    notSaved,
    active: selection.length > 0 && selection.length < focuses.length,
    description: selection.map((value) => labels[value]).join(", "),
  };
}
export function FocusChoices({
  selection,
  change,
}: Pick<ReturnType<typeof useFocusFilter>, "selection" | "change">) {
  return (
    <>
      <div className="learning-path-picker-heading">
        <h3>Schwerpunkte</h3>
        <button
          type="button"
          aria-label="Schwerpunkte zurücksetzen"
          onClick={() => change([])}
        >
          Zurücksetzen
        </button>
      </div>
      <p className="focus-count" aria-live="polite">
        {selection.length} / {focuses.length} Schwerpunkte
      </p>
      <fieldset aria-label="Schwerpunkte auswählen">
        {focuses.map((focus) => {
          const checked = selection.includes(focus);
          return (
            <label key={focus}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() =>
                  change(
                    checked
                      ? selection.filter((value) => value !== focus)
                      : [...selection, focus],
                  )
                }
              />
              {labels[focus]}
            </label>
          );
        })}
      </fieldset>
    </>
  );
}
