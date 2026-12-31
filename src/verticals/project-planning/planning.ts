import type { PracticeGoalFocus } from "../../shared/goalFilter";
export type Ref = { readonly topicId: string; readonly subtopicId: string };
export type Goal = Ref & {
  readonly rank: number;
  readonly text: string;
  readonly topic: string;
  readonly anchor: string;
  readonly overview: string;
  readonly focus: PracticeGoalFocus;
};
export type Assignment = Ref & { planned: boolean; implemented: boolean };
export type Project = {
  id: string;
  name: string;
  start: string;
  assignments: Assignment[];
};
export const key = (g: Ref) => JSON.stringify([g.topicId, g.subtopicId]);
/** Sicht auf ein Ziel für die Filterung: Kennung, Schwerpunkt und Durchsuchbares. */
export const goalView = (g: Goal) => ({
  id: key(g),
  focus: g.focus,
  fields: [g.text, g.anchor, g.topic, g.overview],
});
export function assignment(project: Project, goal: Ref) {
  return project.assignments.find(
    (a) => a.topicId === goal.topicId && a.subtopicId === goal.subtopicId,
  );
}
export function summary(project: Project, goals: readonly Goal[]) {
  let open = 0,
    done = 0;
  for (const goal of goals) {
    const a = assignment(project, goal);
    if (a?.implemented) done++;
    else if (a?.planned) open++;
  }
  return open + " offen · " + done + " umgesetzt";
}
export type ProjectLink = Pick<Project, "id" | "name">;
export function implementedIn(projects: readonly Project[]) {
  const links = new Map<string, ProjectLink[]>();
  const implementedGoals: Ref[] = [];
  for (const { id, name, assignments } of projects) {
    for (const goal of assignments) {
      if (!goal.implemented) continue;
      const existing = links.get(key(goal));
      if (existing) existing.push({ id, name });
      else {
        links.set(key(goal), [{ id, name }]);
        implementedGoals.push({
          topicId: goal.topicId,
          subtopicId: goal.subtopicId,
        });
      }
    }
  }
  return {
    implementedGoals,
    forGoal: (goal: Ref): readonly ProjectLink[] => links.get(key(goal)) ?? [],
  };
}
export function orderedGoals<T extends { rank: number; topicId: string }>(
  goals: readonly T[],
  excluded: ReadonlySet<number>,
) {
  const result: T[] = [];
  const remaining = goals
    .filter((g) => !excluded.has(g.rank))
    .sort((a, b) => a.rank - b.rank);
  for (const max of [6, 42, 92, 116]) {
    while (remaining.length && remaining[0].rank <= max) {
      const count = 6 - (result.length % 6);
      const candidates = remaining.filter((g) => g.rank <= max);
      const seen = new Set<string>();
      const distinct = candidates.filter((g) => {
        if (max === 6) return true;
        if (seen.has(g.topicId)) return false;
        seen.add(g.topicId);
        return true;
      });
      for (const g of [...new Set([...distinct, ...candidates])].slice(
        0,
        count,
      )) {
        result.push(g);
        remaining.splice(remaining.indexOf(g), 1);
      }
    }
  }
  return [
    ...result,
    ...remaining,
    ...goals.filter((g) => excluded.has(g.rank)),
  ];
}
