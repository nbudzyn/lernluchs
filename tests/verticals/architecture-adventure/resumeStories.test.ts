import { describe, expect, it } from "vitest";
import {
  chaptersForStory,
  choiceAvailability,
  continueStory,
  decide,
  retiredRequirementKeys,
  visitedChapters,
} from "../../../src/verticals/architecture-adventure/adventure";
import type { Learning } from "../../../src/verticals/architecture-adventure/adventure";
import {
  currentEdition,
  editionFor,
  editionForStory,
  stepsOf,
} from "../../../src/verticals/architecture-adventure/editions";
import {
  isPublished,
  resolveRequirement,
} from "../../../src/verticals/architecture-adventure/requirementLabels";
import type {
  AdventureId,
  Chapter,
  Story,
  TopicReference,
} from "../../../src/verticals/architecture-adventure/contracts";

const noRetired: ReadonlySet<string> = new Set();
const noLearning: Learning = {
  learnedTopicIds: [],
  completedPracticeGoals: [],
};

// Der Themenkatalog tritt hier als nachgebauter Datensatz auf, damit die
// Vertikale keinen fremden Katalog anfasst und Entfälle gezielt geprüft werden.
const catalogOf = (steps: readonly Chapter[]): TopicReference[] => {
  const byTopic = new Map<string, Set<string>>();
  for (const chapter of steps)
    for (const choice of chapter.choices) {
      const goals = byTopic.get(choice.requirement.topicId) ?? new Set();
      goals.add(choice.requirement.subtopicId);
      byTopic.set(choice.requirement.topicId, goals);
    }
  return [...byTopic].map(([topicId, goals]) => ({
    id: topicId,
    title: `Thema ${topicId}`,
    subtopics: [...goals].map((subtopicId) => ({
      id: subtopicId,
      title: `Teilthema ${subtopicId}`,
      practiceGoal: `Praxisziel ${subtopicId}`,
    })),
  }));
};

// Lernender mit jedem in dieser Fassung abhakbaren Praxisziel. Ein entfallenes
// Praxisziel kann er nicht mehr abhaken, sein Thema auch nicht mehr lernen.
const learningOf = (catalog: readonly TopicReference[]): Learning => ({
  learnedTopicIds: [],
  completedPracticeGoals: catalog.flatMap((topic) =>
    topic.subtopics.map((subtopic) => ({
      topicId: topic.id,
      subtopicId: subtopic.id,
    })),
  ),
});

function walkToEnd(
  story: Story,
  learning: Learning,
  retired: ReadonlySet<string>,
) {
  const endings: { story: Story; chapter: Chapter }[] = [];
  const blocked: string[] = [];
  function walk(current: Story) {
    const chapter = visitedChapters(current).at(-1)!;
    if (chapter.continuation) {
      const next = continueStory(current, chapter.id);
      expect(next, `fehlende Fortsetzung in ${chapter.id}`).not.toBeNull();
      walk(next!);
      return;
    }
    if (!chapter.choices.length) {
      endings.push({ story: current, chapter });
      return;
    }
    for (const choice of chapter.choices) {
      const next = decide(current, chapter.id, choice.id, learning, retired);
      if (next) walk(next);
      else blocked.push(choice.id);
    }
  }
  walk(story);
  return { endings, blocked };
}

const published = (
  adventureId: AdventureId,
  version: NonNullable<Story["contentVersion"]>,
) => {
  const edition = editionFor(adventureId, version)!;
  const steps = stepsOf(edition);
  const catalog = catalogOf(steps);
  const story: Story = {
    id: "resume",
    name: "Wiedervorlage",
    decisions: [],
    adventureId,
    contentVersion: version,
  };
  const allEndings = walkToEnd(story, learningOf(catalog), noRetired);
  const longest = allEndings.endings
    .map((ending) => ending.story)
    .reduce((longest, other) =>
      visitedChapters(other).length > visitedChapters(longest).length
        ? other
        : longest,
    );
  return { adventureId, version, steps, catalog, story, allEndings, longest };
};

const storedEditions = [
  published("support", 1),
  published("support", 2),
  published("support", 3),
  published("warehouse", 1),
  published("steampunk", 1),
  published("steampunk", 2),
  published("support", 4),
  published("warehouse", 2),
  published("steampunk", 3),
];
const editionName = (stored: (typeof storedEditions)[number]) =>
  `${stored.adventureId}@${stored.version}`;

// Entscheidungen, die genau bis zum Schritt `steps` führen. Eingefügte und
// fortgesetzte Schritte einer späteren Fassung verschieben hier nichts.
const prefixToStep = (story: Story, steps: number): Story => {
  const path = visitedChapters(story).slice(0, steps);
  const decisions: string[] = [];
  path.slice(1).forEach((next, index) => {
    const from = path[index]!;
    const transition =
      from.continuation?.next === next.id
        ? from.continuation
        : from.choices.find((choice) => choice.next === next.id);
    expect(transition, `${from.id} -> ${next.id}`).toBeDefined();
    decisions.push(transition!.id);
  });
  return { ...story, decisions };
};

describe("reading and resuming stored adventure editions", () => {
  it("keeps the frozen edition of a stored story while newer editions add steps", () => {
    const legacy: Story = { id: "legacy", name: "Früher Weg", decisions: [] };
    expect(currentEdition("support").version).toBe(4);
    expect(editionForStory(legacy)).toBe(editionFor("support", 1));
    expect(chaptersForStory(legacy)).toBe(stepsOf(editionFor("support", 1)!));
    expect(stepsOf(currentEdition("support")).length).toBeGreaterThan(
      chaptersForStory(legacy).length,
    );
  });

  it.each(storedEditions)(
    "re-reads a finished $adventureId story at $version with decisions, consequences and ending",
    (stored) => {
      const finished = stored.allEndings.endings[0]!.story;
      const path = visitedChapters(finished);
      expect(path).toHaveLength(finished.decisions.length + 1);
      finished.decisions.forEach((decision, index) => {
        const from = path[index]!;
        const continuation =
          from.continuation?.id === decision ? from.continuation : undefined;
        const choice = continuation
          ? undefined
          : from.choices.find((item) => item.id === decision);
        const transition = choice ?? continuation;
        expect.soft(transition, decision).toBeDefined();
        if (choice)
          expect.soft(choice.consequence.trim(), decision).toBeTruthy();
        expect.soft(path[index + 1]?.id, decision).toBe(transition?.next);
      });
      const ending = path.at(-1)!;
      expect(ending.choices).toHaveLength(0);
      expect(ending.continuation).toBeUndefined();
      expect(chaptersForStory(finished)).toBe(stored.steps);
      const reread = walkToEnd(finished, learningOf(stored.catalog), noRetired);
      expect(reread.blocked).toEqual([]);
      expect(reread.endings.map((end) => end.chapter.id)).toEqual([ending.id]);
    },
  );

  for (const stored of storedEditions) {
    // Die früheste support-Fassung endet nach vier Schritten; sie erreicht
    // Schritt 5 nicht, alle anderen Fassungen schon.
    const resumableSteps = [4, 5].filter(
      (step) => step <= visitedChapters(stored.longest).length,
    );
    it.each(resumableSteps)(
      `resumes ${editionName(stored)} at step %i on its own edition`,
      (step) => {
        // Wie aus dem Browserspeicher gelesen, nicht als lebendes Objekt.
        const halfway: Story = JSON.parse(
          JSON.stringify(prefixToStep(stored.longest, step)),
        );
        expect(halfway.decisions).toEqual(
          stored.longest.decisions.slice(0, step - 1),
        );
        const path = visitedChapters(halfway);
        expect(path).toHaveLength(step);
        expect(path.map((chapter) => chapter.id)).toEqual(
          visitedChapters(stored.longest)
            .slice(0, step)
            .map((chapter) => chapter.id),
        );
        const resumed = walkToEnd(
          halfway,
          learningOf(stored.catalog),
          noRetired,
        );
        expect(resumed.blocked).toEqual([]);
        const endings = resumed.endings.map((end) => end.chapter.id);
        expect(endings.length).toBeGreaterThan(0);
        expect(new Set(endings).size).toBe(endings.length);
        for (const ending of resumed.endings)
          expect(ending.chapter.choices).toHaveLength(0);
        expect(
          stored.allEndings.endings
            .map((end) => end.chapter.id)
            .filter((id) => endings.includes(id)).length,
        ).toBe(endings.length);
      },
    );
  }

  it("plays every old path to its end after one practice goal was removed", () => {
    const stored = storedEditions[0]!;
    const removedGoal = stored.steps[0]!.choices[1]!.requirement;
    const reduced = stored.catalog.map((topic) =>
      topic.id === removedGoal.topicId
        ? {
            ...topic,
            subtopics: topic.subtopics.filter(
              (subtopic) => subtopic.id !== removedGoal.subtopicId,
            ),
          }
        : topic,
    );
    const learning = learningOf(reduced);
    const retired = retiredRequirementKeys(stored.steps, reduced);
    expect([...retired]).toEqual([
      `${removedGoal.topicId}/${removedGoal.subtopicId}`,
    ]);
    const playable = walkToEnd(stored.story, learning, retired);
    expect(playable.blocked).toEqual([]);
    expect(playable.endings.map((end) => end.chapter.id)).toEqual(
      stored.allEndings.endings.map((end) => end.chapter.id),
    );
    expect(walkToEnd(stored.story, learning, noRetired).blocked).toEqual([
      stored.steps[0]!.choices[1]!.id,
    ]);
  });

  it("plays every old path to its end after a whole topic was removed", () => {
    const stored = storedEditions[0]!;
    const removed = stored.steps[0]!.choices[1]!;
    const reduced = stored.catalog.filter(
      (topic) => topic.id !== removed.requirement.topicId,
    );
    const learning = learningOf(reduced);
    const retired = retiredRequirementKeys(stored.steps, reduced);
    expect(retired.size).toBeGreaterThan(0);
    const playable = walkToEnd(stored.story, learning, retired);
    expect(playable.blocked).toEqual([]);
    expect(playable.endings.map((end) => end.chapter.id)).toEqual(
      stored.allEndings.endings.map((end) => end.chapter.id),
    );
    expect(walkToEnd(stored.story, learning, noRetired).blocked).toContain(
      removed.id,
    );
  });
});

describe("choices without a living requirement", () => {
  const stored = storedEditions[0]!;
  const choice = stored.steps[0]!.choices[1]!;

  it("offers a retired choice instead of locking it, and keeps other locks", () => {
    const reduced = stored.catalog.map((topic) =>
      topic.id === choice.requirement.topicId
        ? {
            ...topic,
            subtopics: topic.subtopics.filter(
              (subtopic) => subtopic.id !== choice.requirement.subtopicId,
            ),
          }
        : topic,
    );
    const learning = learningOf(reduced);
    const retired = retiredRequirementKeys(stored.steps, reduced);
    expect(isPublished(choice.requirement, reduced)).toBe(false);
    expect(isPublished(choice.requirement, stored.catalog)).toBe(true);
    expect(choiceAvailability(choice, learning, retired)).toBe("retired");
    expect(choiceAvailability(choice, learning, noRetired)).toBe("locked");
    const stillLiving = stored.steps[0]!.choices[0]!;
    expect(choiceAvailability(stillLiving, noLearning, retired)).toBe("locked");
    expect(
      decide(
        stored.story,
        stored.steps[0]!.id,
        stillLiving.id,
        noLearning,
        retired,
      ),
    ).toBeNull();
    expect(
      decide(stored.story, stored.steps[0]!.id, choice.id, learning, retired),
    ).not.toBeNull();
  });

  it("prefers the living catalog and falls back to the frozen label", () => {
    const live = stored.catalog[0]!;
    const liveGoal = live.subtopics[0]!;
    const frozen = {
      [`${live.id}/versunken-praxis`]: {
        topicTitle: live.title,
        subtopicTitle: "Früheres Teilthema",
        practiceGoal: "Früheres Praxisziel anwenden",
      },
      "versunkenes-thema/versunken-praxis": {
        topicTitle: "Früheres Thema",
        subtopicTitle: "Früheres Teilthema",
        practiceGoal: "Früheres Praxisziel anwenden",
      },
    };
    expect(
      resolveRequirement(
        { topicId: live.id, subtopicId: liveGoal.id },
        stored.catalog,
        frozen,
      ),
    ).toEqual({
      topicTitle: live.title,
      subtopicTitle: liveGoal.title,
      practiceGoal: liveGoal.practiceGoal,
      published: true,
    });
    expect(
      resolveRequirement(
        { topicId: live.id, subtopicId: "versunken-praxis" },
        stored.catalog,
        frozen,
      ),
    ).toEqual({
      topicTitle: live.title,
      subtopicTitle: "Früheres Teilthema",
      practiceGoal: "Früheres Praxisziel anwenden",
      published: false,
    });
    expect(
      resolveRequirement(
        { topicId: "versunkenes-thema", subtopicId: "versunken-praxis" },
        stored.catalog,
        frozen,
      ),
    ).toEqual({
      topicTitle: "Früheres Thema",
      subtopicTitle: "Früheres Teilthema",
      practiceGoal: "Früheres Praxisziel anwenden",
      published: false,
    });
    expect(
      resolveRequirement(
        { topicId: "unbekannt", subtopicId: "unbekannt-praxis" },
        stored.catalog,
        frozen,
      ),
    ).toBeNull();
    expect(
      resolveRequirement(choice.requirement, stored.catalog, frozen),
    ).toEqual({
      topicTitle: `Thema ${choice.requirement.topicId}`,
      subtopicTitle: `Teilthema ${choice.requirement.subtopicId}`,
      practiceGoal: `Praxisziel ${choice.requirement.subtopicId}`,
      published: true,
    });
  });
});
