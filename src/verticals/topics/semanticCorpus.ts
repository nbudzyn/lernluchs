import { topics } from "./topics";
import { searchDescriptions } from "./searchDescriptions";

export const goalCorpus = topics.items.flatMap((topic) =>
  topic.subtopics.map((part) => ({
    id: JSON.stringify([topic.id, part.id]),
    text:
      "passage: " +
      [
        part.practiceGoal,
        part.title,
        topic.title,
        topic.everydayAnchor,
        topic.content.coreConcept.slice(0, 320),
      ].join(" "),
  })),
);
// One neutral paragraph per topic, using the same format as the wording trial.
export const semanticCorpus = topics.items.map((topic) => {
  const description = searchDescriptions[topic.id];
  if (!description) throw new Error(`Missing semantic passage: ${topic.id}`);
  return { id: topic.id, title: topic.title, text: `passage: ${description}` };
});
