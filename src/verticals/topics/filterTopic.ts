import type { Topic } from "./topicContract";
import type { FilterTopic } from "../../shared/goalFilter";
import { concepts } from "./concepts";

export const sections = [
  "problem",
  "coreConcept",
  "javaWebUse",
  "boundary",
] as const;

export function filterTopic(topic: Topic): FilterTopic {
  const goals = topic.subtopics.map((part) => ({
    id: JSON.stringify([topic.id, part.id]),
    focus: part.focus,
    fields: [topic.title, topic.everydayAnchor, part.title, part.practiceGoal],
  }));
  for (const section of sections) {
    const text = topic.content[section];
    const passages = concepts[topic.id]?.[section];
    if (!passages) {
      for (const goal of goals) goal.fields.push(text);
      continue;
    }
    let start = 0;
    for (const [index, [, ...owners]] of passages.entries()) {
      const next = passages[index + 1];
      const end = next ? text.indexOf(next[0], start + 1) : text.length;
      const passage = text.slice(start, end).trimEnd();
      topic.subtopics.forEach((part, i) => {
        if (owners.includes(part.id)) goals[i].fields.push(passage);
      });
      start = end;
    }
  }
  return { id: topic.id, goals };
}
