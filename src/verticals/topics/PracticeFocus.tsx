import { useCallback, useState } from "react";
import { PracticeGoalFocus } from "./topicContract";

const focuses = Object.values(PracticeGoalFocus);
const labels: Record<PracticeGoalFocus, string> = {
  DevelopWithAI: "Mit KI entwickeln",
  BuildAIApplications: "KI-Anwendungen entwickeln",
  OperateAndGovernAI: "KI auswählen, betreiben und verantworten",
};
const symbols = {
  DevelopWithAI: (
    <path d="M3 21l1-5L16 4l4 4L8 20zM13 7l4 4M6 2v8M2 6h8m9 8v7m-3.5-3.5h7" />
  ),
  BuildAIApplications: (
    <path d="M5 8l-4 4 4 4m14-8 4 4-4 4M7 6h10v12H7zM10 3v3m4-3v3m-4 12v3m4-3v3M10 10h4v4h-4z" />
  ),
  OperateAndGovernAI: (
    <>
      <path d="M10 18H8l-.6-2-2-.9-2 .6-1.6-3 1.6-1.5V9L2 7.5l1.6-3 2 .6 2-.9L8 2h3l.7 2.2 2 .9 2-.6 1.6 3M10 13a3 3 0 1 1 2-5" />
      <path d="M17 10l5 2v4q0 4-5 7-5-3-5-7v-4z" />
    </>
  ),
};
export function FocusIcon({
  focus,
  decorative = false,
}: {
  focus: PracticeGoalFocus;
  decorative?: boolean;
}) {
  return (
    <svg
      className="practice-focus-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      role="img"
      aria-hidden={decorative}
      aria-label={decorative ? undefined : labels[focus]}
    >
      {symbols[focus]}
    </svg>
  );
}
function focusLabel(focus: PracticeGoalFocus) {
  return (
    <>
      <FocusIcon focus={focus} decorative />
      <span>{labels[focus]}</span>
    </>
  );
}
export function FocusLegend({ id }: { id: string }) {
  return (
    <details className="practice-focus-legend">
      <summary>Symbole der Schwerpunkte</summary>
      {focuses.map((focus) => (
        <div key={focus} id={id + focus}>
          {focusLabel(focus)}
        </div>
      ))}
    </details>
  );
}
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
              {focusLabel(focus)}
            </label>
          );
        })}
      </fieldset>
    </>
  );
}
