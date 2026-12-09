export type Requirement = { topicId: string; subtopicId: string };
export type Choice = {
  id: string;
  title: string;
  consequence: string;
  requirement: Requirement;
  next: string;
};
type ChapterContent = {
  id: string;
  level: number;
  title: string;
  paragraphs: readonly string[];
};
export type Chapter = ChapterContent &
  (
    | { choices: readonly Choice[]; continuation?: undefined }
    | { choices: readonly []; continuation: { id: string; next: string } }
  );
export type AdventureId = "support" | "warehouse" | "steampunk";
export type Story = {
  id: string;
  name: string;
  decisions: string[];
  contentVersion?: 1 | 2 | 3;
  adventureId?: AdventureId;
};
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
