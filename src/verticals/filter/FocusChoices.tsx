import { focusLabels, focuses } from "./focusFilter";
import type { PracticeGoalFocus } from "../../shared/goalFilter";

export function FocusChoices({
  selection,
  change,
}: {
  selection: readonly PracticeGoalFocus[];
  change: (focuses: readonly PracticeGoalFocus[]) => void;
}) {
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
              {focusLabels[focus]}
            </label>
          );
        })}
      </fieldset>
    </>
  );
}
