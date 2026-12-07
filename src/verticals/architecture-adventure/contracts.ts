export type Requirement = { topicId: string; subtopicId: string };
export type Choice = {
  id: string;
  title: string;
  consequence: string;
  requirement: Requirement;
  next: string;
};
export type Chapter = {
  id: string;
  level: number;
  title: string;
  paragraphs: readonly string[];
  choices: readonly Choice[];
};
export type Story = { id: string; name: string; decisions: string[] };
export type Learning = {
  learnedTopicIds: readonly string[];
  completedPracticeGoals: readonly Requirement[];
};
export type TopicReference = {
  readonly id: string;
  readonly title: string;
  readonly subtopics: readonly {
    readonly id: string;
    readonly title: string;
    readonly practiceGoal: string;
  }[];
};
