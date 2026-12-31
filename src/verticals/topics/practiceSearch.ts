import { topics } from "./topics";
import { createSemanticSearchClient } from "./semanticSearchClient";
export const practiceReferences = Object.freeze(
  topics.items
    .flatMap((topic) =>
      topic.subtopics.map((part) =>
        Object.freeze({
          topicId: topic.id,
          subtopicId: part.id,
          topic: topic.title,
          anchor: topic.everydayAnchor,
          overview: topic.content.coreConcept.split(/(?<=\.) /)[0],
          text: part.practiceGoal,
          focus: part.focus,
          rank: part.rank,
        }),
      ),
    )
    .sort((a, b) => a.rank - b.rank),
);
/** Der Filter sucht nach einzelnen Praxiszielen; beide Wirkungsbereiche nutzen diesen Client. */
export const createGoalFilterClient = () =>
  createSemanticSearchClient(undefined, true);
export function createGoalSearch() {
  const client = createGoalFilterClient();
  return {
    dispose: client.dispose,
    async search(query: string, signal: AbortSignal) {
      const ids = await client.search(query, () => {}, signal);
      return ids.flatMap((id) =>
        practiceReferences.filter(
          (g) => JSON.stringify([g.topicId, g.subtopicId]) === id,
        ),
      );
    },
    literal(query: string) {
      const needle = query.trim().toLocaleLowerCase("de");
      return practiceReferences.filter((g) => {
        const topic = topics.items.find((t) => t.id === g.topicId)!;
        return [
          g.text,
          g.anchor,
          g.topic,
          topic.subtopics.find((s) => s.id === g.subtopicId)!.title,
          ...Object.values(topic.content),
        ].some((text) => text.toLocaleLowerCase("de").includes(needle));
      });
    },
  };
}
