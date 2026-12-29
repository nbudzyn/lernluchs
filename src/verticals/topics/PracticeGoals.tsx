import { Fragment, useId, useState } from "react";
import type { ReactNode } from "react";
import { FocusLegend, FocusIcon } from "./PracticeFocus";
import type { Subtopic } from "./topicContract";
import "./PracticeGoals.css";

type PracticeGoalMark = { topicId: string; subtopicId: string };
type ProjectLink = { readonly id: string; readonly name: string };
export type PracticeGoalCompletion = {
  projectLinks?: {
    forGoal: (goal: PracticeGoalMark) => readonly ProjectLink[];
    open: (id: string) => void;
  };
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
function MoreProjects({
  count,
  children,
}: {
  count: number;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      {" und "}
      <button
        className="practice-more"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {count} weiteren
      </button>
      {expanded && <div>{children}</div>}
    </>
  );
}
function Implementations({
  projects,
  open,
}: {
  projects: readonly ProjectLink[];
  open: (id: string) => void;
}) {
  const extra = projects.length - 2;
  function links(items: readonly ProjectLink[]) {
    return items.map(({ id, name }, i) => (
      <Fragment key={id}>
        {i > 0 && (projects.length === 2 ? " und " : ", ")}
        <button onClick={() => open(id)}>{name}</button>
      </Fragment>
    ));
  }
  return (
    <div className="practice-projects">
      <svg
        role="img"
        aria-label="Durch Projektumsetzung gesperrt"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <rect x="3" y="7" width="10" height="7" rx="1" />
        <path d="M5 7V5a3 3 0 0 1 6 0v2M8 10v1" />
      </svg>
      Umgesetzt in {links(projects.slice(0, 2))}
      {extra > 0 && (
        <MoreProjects count={extra}>{links(projects.slice(2))}</MoreProjects>
      )}
    </div>
  );
}
export function PracticeGoals({
  idPrefix,
  topicId,
  subtopics,
  completedPracticeGoals = [],
  projectLinks,
  onPracticeGoalCompletedChange,
}: PracticeGoalCompletion & {
  idPrefix: string;
  topicId: string;
  subtopics: readonly Subtopic[];
}) {
  const legendId = useId();
  const rows = subtopics.map((part) => ({
    part,
    projects: projectLinks?.forGoal({ topicId, subtopicId: part.id }) ?? [],
  }));
  return (
    <section>
      <h3>Praxisziele</h3>
      <p className="practice-goals-hint">Häkchen für im Projekt umgesetzt</p>
      <FocusLegend id={legendId} />
      <ul className="practice-goals" role="list">
        {rows.map(({ part, projects }) => (
          <li key={part.id}>
            <label>
              <input
                type="checkbox"
                id={idPrefix + part.id}
                aria-label={part.practiceGoal}
                aria-describedby={legendId + part.focus}
                checked={isCompleted(completedPracticeGoals, topicId, part.id)}
                disabled={projects.length > 0 || !onPracticeGoalCompletedChange}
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
            {projectLinks && projects.length > 0 && (
              <Implementations projects={projects} open={projectLinks.open} />
            )}
          </li>
        ))}
      </ul>
      {rows.some((row) => row.projects.length > 0) && (
        <p className="practice-goals-hint">
          Du kannst die Umsetzung im jeweiligen Projekt zurücknehmen.
        </p>
      )}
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
