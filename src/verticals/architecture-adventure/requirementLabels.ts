import type {
  Requirement,
  RequirementLabel,
  TopicReference,
} from "./contracts";

export const requirementKey = (requirement: Requirement): string =>
  `${requirement.topicId}/${requirement.subtopicId}`;

// Bezeichnungen entfallener Voraussetzungen. Einmal eingetragen, bleiben sie
// unverändert; beim Entfernen eines Themas oder Praxisziels werden die damaligen
// Bezeichnungen ergänzt, damit gespeicherte Abenteuerfassungen lesbar bleiben.
// Eine Prüfung unter tests/app verlangt für jede referenzierte Voraussetzung
// entweder den lebenden Themenkatalog oder einen Eintrag hier.
export const retiredRequirementLabels: Readonly<
  Record<string, RequirementLabel>
> = Object.freeze({});

export type ResolvedRequirement = RequirementLabel & {
  readonly published: boolean;
};

export function isPublished(
  requirement: Requirement,
  topicReferences: readonly TopicReference[],
): boolean {
  return topicReferences.some(
    (topic) =>
      topic.id === requirement.topicId &&
      topic.subtopics.some(
        (subtopic) => subtopic.id === requirement.subtopicId,
      ),
  );
}

export function resolveRequirement(
  requirement: Requirement,
  topicReferences: readonly TopicReference[],
  labels: Readonly<Record<string, RequirementLabel>> = retiredRequirementLabels,
): ResolvedRequirement | null {
  const topic = topicReferences.find((item) => item.id === requirement.topicId);
  const subtopic = topic?.subtopics.find(
    (item) => item.id === requirement.subtopicId,
  );
  if (topic && subtopic)
    return {
      topicTitle: topic.title,
      subtopicTitle: subtopic.title,
      practiceGoal: subtopic.practiceGoal,
      published: true,
    };
  const retired = labels[requirementKey(requirement)];
  return retired ? { ...retired, published: false } : null;
}
