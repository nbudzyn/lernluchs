import type {
  Chapter,
  Choice,
  Learning,
  Story,
  TopicReference,
} from "./contracts";
export type { Choice, Learning, Story, Chapter } from "./contracts";
export { chapters } from "./chapters";
import { editionForStory, stepsOf } from "./editions";
import { isPublished, requirementKey } from "./requirementLabels";

export function chaptersForStory(story: Story): readonly Chapter[] {
  const edition = editionForStory(story);
  return edition ? stepsOf(edition) : [];
}

export function visitedChapters(story: Story): readonly Chapter[] {
  const content = chaptersForStory(story);
  if (story.decisions.length >= content.length) return [];
  const visited = [content[0]];
  for (const id of story.decisions) {
    const current = visited.at(-1)!;
    const transition =
      current.continuation?.id === id
        ? current.continuation
        : current.choices.find((item) => item.id === id);
    const next =
      transition && content.find((item) => item.id === transition.next);
    if (!next) return [];
    visited.push(next);
  }
  return visited;
}

export function isEnding(chapter: Chapter | undefined): boolean {
  return !!chapter && !chapter.continuation && chapter.choices.length === 0;
}

export function completedSteps(count: number): string {
  return `${count} ${count === 1 ? "Schritt" : "Schritte"}, abgeschlossen`;
}

export function continueStory(story: Story, chapterId: string): Story | null {
  const current = visitedChapters(story).at(-1);
  if (!current || current.id !== chapterId || !current.continuation)
    return null;
  return { ...story, decisions: [...story.decisions, current.continuation.id] };
}

export function storyLengthRange(story: Story): { min: number; max: number } {
  const content = chaptersForStory(story);
  const visited = visitedChapters(story);
  const current = visited.at(-1);
  if (!current) return { min: 0, max: 0 };
  const byId = new Map(content.map((chapter) => [chapter.id, chapter]));
  const lengths = new Map<string, { min: number; max: number }>();
  function remaining(id: string): { min: number; max: number } {
    const cached = lengths.get(id);
    if (cached) return cached;
    const chapter = byId.get(id)!;
    const next = chapter.continuation
      ? [chapter.continuation.next]
      : chapter.choices.map((choice) => choice.next);
    const children = next.map(remaining);
    const result = children.length
      ? {
          min: 1 + Math.min(...children.map((child) => child.min)),
          max: 1 + Math.max(...children.map((child) => child.max)),
        }
      : { min: 1, max: 1 };
    lengths.set(id, result);
    return result;
  }
  const range = remaining(current.id);
  return {
    min: visited.length - 1 + range.min,
    max: visited.length - 1 + range.max,
  };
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

export type ChoiceAvailability = "available" | "locked" | "retired";

// Keys der Voraussetzungen aus diesem Schrittmaterial, deren Thema oder
// Praxisziel es im lebenden Katalog nicht mehr gibt. Sie sperren gespeicherte
// Fassungen nicht mehr, sonst endete ein alter Weg ohne eigene choice.
export function retiredRequirementKeys(
  content: readonly Chapter[],
  topicReferences: readonly TopicReference[],
): ReadonlySet<string> {
  return new Set(
    content
      .flatMap((chapter) => chapter.choices)
      .filter((choice) => !isPublished(choice.requirement, topicReferences))
      .map((choice) => requirementKey(choice.requirement)),
  );
}

export function choiceAvailability(
  choice: Choice,
  learning: Learning,
  retired: ReadonlySet<string>,
): ChoiceAvailability {
  if (retired.has(requirementKey(choice.requirement))) return "retired";
  return isAvailable(choice, learning) ? "available" : "locked";
}

export function decide(
  story: Story,
  chapterId: string,
  choiceId: string,
  learning: Learning,
  retired: ReadonlySet<string>,
): Story | null {
  const current = visitedChapters(story).at(-1);
  if (!current || current.id !== chapterId) return null;
  const choice = current.choices.find((item) => item.id === choiceId);
  if (!choice || choiceAvailability(choice, learning, retired) === "locked")
    return null;
  return { ...story, decisions: [...story.decisions, choice.id] };
}
