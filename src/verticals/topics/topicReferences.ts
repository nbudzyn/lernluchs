import { topics } from "./topics";

// Öffentlicher, schmaler Katalog für die Verbindung zu Lernchecks und Inhaltsprüfung.
export const topicReferences: readonly {
  readonly id: string;
  readonly title: string;
  readonly sources: readonly { readonly url: string }[];
  readonly subtopics: readonly {
    readonly id: string;
    readonly title: string;
    readonly practiceGoal: string;
  }[];
}[] = Object.freeze(
  topics.items.map(({ id, title, sources, subtopics }) =>
    Object.freeze({
      id,
      title,
      sources: Object.freeze(sources.map(({ url }) => Object.freeze({ url }))),
      subtopics: Object.freeze(
        subtopics.map(
          ({ id: subtopicId, title: subtopicTitle, practiceGoal }) =>
            Object.freeze({
              id: subtopicId,
              title: subtopicTitle,
              practiceGoal,
            }),
        ),
      ),
    }),
  ),
);
