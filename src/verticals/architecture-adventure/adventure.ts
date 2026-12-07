import type { Choice, Learning, Story, Chapter } from "./contracts";
export type { Choice, Learning, Story, Chapter } from "./contracts";
export { chapters } from "./chapters";
import { chapters } from "./chapters";

export function visitedChapters(story: Story): readonly Chapter[] {
  const visited = [chapters[0]];
  for (const id of story.decisions) {
    const choice = visited.at(-1)!.choices.find((item) => item.id === id);
    const next = choice && chapters.find((item) => item.id === choice.next);
    if (!next) return [];
    visited.push(next);
  }
  return visited;
}
export function isAvailable(choice: Choice, learning: Learning): boolean {
  return (
    learning.learnedTopicIds.includes(choice.requirement.topicId) ||
    learning.completedPracticeGoals.some(
      (mark) =>
        mark.topicId === choice.requirement.topicId &&
        mark.subtopicId === choice.requirement.subtopicId,
    )
  );
}
export function decide(
  story: Story,
  chapterId: string,
  choiceId: string,
  learning: Learning,
): Story | null {
  const current = visitedChapters(story).at(-1);
  if (!current || current.id !== chapterId) return null;
  const choice = current.choices.find((item) => item.id === choiceId);
  if (!choice || !isAvailable(choice, learning)) return null;
  return { ...story, decisions: [...story.decisions, choice.id] };
}
