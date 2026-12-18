export type EditorialStatus = "active" | "watching" | "archived" | "replaced";

export type SourceType =
  | "official-publication"
  | "official-guide"
  | "reference-site"
  | "conference-paper"
  | "repository"
  | "audio-summary"
  | "learning-video";

export type TopicSource = {
  relevanceId: string;
  title: string;
  url: string;
  type: SourceType;
  mediaType: "text" | "audio" | "video";
  duration?: string;
  readingMinutes?: number;
  learningSegment?: { start: string; end: string };
  origin: "primary" | "secondary";
  language: "de" | "en";
  checkedAt: string;
  publishedAt?: string;
  updatedAt?: string;
  previousCompletionUrl?: string;
};

export type TopicContent = {
  language: "de";
  problem: string;
  coreConcept: string;
  javaWebUse: string;
  boundary: string;
};

export type EditorialMetadata = {
  publishedAt: string;
  reviewedAt: string;
  reviewDueAt: string;
  status: EditorialStatus;
};

export type Topic = {
  id: string;
  title: string;
  everydayAnchor: string;
  content: TopicContent;
  editorial: EditorialMetadata;
  sources: TopicSource[];
  subtopics: Subtopic[];
  subtopicCountReason?: string;
};

export enum PracticeGoalFocus {
  DevelopWithAI = "DevelopWithAI",
  BuildAIApplications = "BuildAIApplications",
  OperateAndGovernAI = "OperateAndGovernAI",
}

export type Subtopic = {
  // Stable within its topic; never derive from title, position or relevance ID.
  id: string;
  title: string;
  practiceGoal: string;
  rank: number;
  focus: PracticeGoalFocus;
  relevanceIds: string[];
};

export type Topics = {
  version: string;
  items: Topic[];
  paths?: LearningPath[];
};

export type LearningPath = {
  name: string;
  topicIds: string[];
};

export type TopicValidation = {
  valid: boolean;
  errors: string[];
};
