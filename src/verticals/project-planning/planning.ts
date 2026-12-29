export type Ref = { readonly topicId: string; readonly subtopicId: string };
export type Goal = Ref & {
  readonly rank: number;
  readonly text: string;
  readonly topic: string;
  readonly anchor: string;
  readonly overview: string;
};
export type GoalSearch = () => {
  dispose: () => void;
  literal: (query: string) => readonly Goal[];
  search: (query: string, signal: AbortSignal) => Promise<readonly Goal[]>;
};
export type Assignment = Ref & { planned: boolean; implemented: boolean };
export type Project = {
  id: string;
  name: string;
  start: string;
  assignments: Assignment[];
};
export const key = (g: Ref) => JSON.stringify([g.topicId, g.subtopicId]);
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
export function implementedIn(
  projects: readonly Project[],
): ReadonlyMap<string, readonly string[]> {
  const result = new Map<string, string[]>();
  for (const project of projects)
    for (const a of project.assignments)
      if (a.implemented)
        result.set(key(a), [...(result.get(key(a)) ?? []), project.name]);
  return result;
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
