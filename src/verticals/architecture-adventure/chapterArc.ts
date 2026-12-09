import type { Chapter, Requirement } from "./contracts";

type Scene = { title: string; text: string };
type Decision = {
  id: string;
  events: readonly [Scene, Scene];
  title: string;
  text: string;
  options: readonly {
    goal: Requirement;
    action: string;
    consequence: string;
    target: string;
  }[];
};
type Ending = { id: string; title: string; paragraphs: readonly string[] };

export const goal = (topicId: string, subtopicId: string): Requirement => ({
  topicId,
  subtopicId,
});

// Die stabile Kennung jedes Ereignisses gehört zum gespeicherten Leseweg.
export function chapterArc(
  entryId: string,
  introduction: readonly [Scene, Scene],
  decisions: readonly Decision[],
  endings: readonly Ending[],
  choiceId: (
    entryId: string,
    requirement: Requirement,
    decisionId: string,
    index: number,
  ) => string = (entryId, _requirement, decisionId, index) =>
    `${entryId}-${decisionId}-choose-${index + 1}`,
): Chapter[] {
  const sceneId = (id: string, index: number) =>
    `${entryId}-${id}-scene-${index + 1}`;
  const decisionId = (id: string) => `${entryId}-${id}`;
  const targetId = (target: string) =>
    decisions.some((decision) => decision.id === target)
      ? sceneId(target, 0)
      : `${entryId}-${target}`;
  function event(id: string, scene: Scene, next: string): Chapter {
    return {
      id,
      level: 3,
      title: scene.title,
      paragraphs: [scene.text],
      choices: [],
      continuation: { id: `${id}-read`, next },
    };
  }
  return [
    event(entryId, introduction[0], `${entryId}-arrival`),
    event(`${entryId}-arrival`, introduction[1], sceneId(decisions[0].id, 0)),
    ...decisions.flatMap((decision) => [
      event(
        sceneId(decision.id, 0),
        decision.events[0],
        sceneId(decision.id, 1),
      ),
      event(
        sceneId(decision.id, 1),
        decision.events[1],
        decisionId(decision.id),
      ),
      {
        id: decisionId(decision.id),
        level: 3,
        title: decision.title,
        paragraphs: [decision.text],
        choices: decision.options.map((option, index) => ({
          id: choiceId(entryId, option.goal, decision.id, index),
          title: option.action,
          consequence: option.consequence,
          requirement: option.goal,
          next: targetId(option.target),
        })),
      },
    ]),
    ...endings.map((ending) => ({
      id: `${entryId}-${ending.id}`,
      level: 3,
      title: ending.title,
      paragraphs: ending.paragraphs,
      choices: [],
    })),
  ];
}
