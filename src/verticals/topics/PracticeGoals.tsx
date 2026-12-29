import { useId } from "react";
import { FocusLegend, FocusIcon } from "./PracticeFocus";
import type { Subtopic } from "./topicContract";
import "./PracticeGoals.css";

type PracticeGoalMark = { topicId: string; subtopicId: string };
export type PracticeGoalCompletion = {
  completedPracticeGoals?: readonly PracticeGoalMark[];
  onPracticeGoalCompletedChange?: (
    topicId: string,
    subtopicId: string,
    completed: boolean,
  ) => void;
};
function isCompleted(
  marks: readonly PracticeGoalMark[],
  topicId: string,
  subtopicId: string,
) {
  return marks.some(
    (mark) => mark.topicId === topicId && mark.subtopicId === subtopicId,
  );
}
export function PracticeGoals({
  topicId,
  subtopics,
  completedPracticeGoals = [],
  onPracticeGoalCompletedChange,
}: PracticeGoalCompletion & {
  topicId: string;
  subtopics: readonly Subtopic[];
}) {
  const legendId = useId();
  return (
    <section>
      <h3>Praxisziele</h3>
      <p className="practice-goals-hint">Häkchen für im Projekt angewendet</p>
      <FocusLegend id={legendId} />
      <ul className="practice-goals" role="list">
        {subtopics.map((part) => (
          <li key={part.id}>
            <label>
              <input
                type="checkbox"
                id={"practice-" + part.id}
                aria-label={part.practiceGoal}
                aria-describedby={legendId + part.focus}
                checked={isCompleted(completedPracticeGoals, topicId, part.id)}
                disabled={!onPracticeGoalCompletedChange}
                onChange={(event) =>
                  onPracticeGoalCompletedChange?.(
                    topicId,
                    part.id,
                    event.currentTarget.checked,
                  )
                }
              />
              <FocusIcon focus={part.focus} />
              <em>{part.practiceGoal}</em>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function PracticeGoalIndicator({
  topicId,
  subtopics,
  completedPracticeGoals = [],
}: Pick<PracticeGoalCompletion, "completedPracticeGoals"> & {
  topicId: string;
  subtopics: readonly Subtopic[];
}) {
  const completed = subtopics.filter((part) =>
    isCompleted(completedPracticeGoals, topicId, part.id),
  ).length;
  if (completed === 0) return null;
  const full = completed === subtopics.length;
  const label = full
    ? `Praxisziele: alle ${subtopics.length} erreicht`
    : `Praxisziele: ${completed} von ${subtopics.length} erreicht`;
  const angle = (2 * Math.PI * completed) / subtopics.length;
  const x = 12 + 9 * Math.sin(angle);
  const y = 12 - 9 * Math.cos(angle);
  return (
    <svg
      className="practice-goal-indicator"
      viewBox="0 0 24 24"
      role="img"
      aria-label={label}
    >
      <title>{label}</title>
      <circle className="practice-goal-outline" cx="12" cy="12" r="9" />
      {full ? (
        <>
          <circle className="practice-goal-fill" cx="12" cy="12" r="9" />
          <path className="practice-goal-check" d="m7 12 3.2 3.2L17 8.5" />
        </>
      ) : (
        <path
          className="practice-goal-fill"
          d={`M12 12 L12 3 A9 9 0 ${angle > Math.PI ? 1 : 0} 1 ${x} ${y} Z`}
        />
      )}
    </svg>
  );
}
