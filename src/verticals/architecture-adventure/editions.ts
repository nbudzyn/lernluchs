import { contentBlock } from "./contentBlocks";
import { withContentUpdates } from "./contentUpdates";
import type {
  AdventureId,
  AdventureVersion,
  Chapter,
  Story,
} from "./contracts";

export type BlockReference = {
  readonly block: string;
  readonly revision: number;
  // Ältere Kurzenden weichen den Fortsetzungen einer späteren Fassung.
  readonly continuesPastEndedSteps?: true;
};

export type Edition = {
  readonly adventureId: AdventureId;
  readonly version: AdventureVersion;
  readonly steps: readonly BlockReference[];
  readonly branches: readonly BlockReference[];
};

const step = (block: string, revision: number): BlockReference =>
  Object.freeze({ block, revision });

const continuedStep = (block: string, revision: number): BlockReference =>
  Object.freeze({ block, revision, continuesPastEndedSteps: true });

// Append-only: eine veröffentlichte Fassung wird nicht verändert. Neue Inhalte
// erhalten eine neue Bausteinrevision und darüber eine neue Fassung.
export const publishedEditions: readonly Edition[] = Object.freeze([
  Object.freeze({
    adventureId: "support",
    version: 1,
    steps: Object.freeze([step("support-opening", 1)]),
    branches: Object.freeze([]),
  }),
  Object.freeze({
    adventureId: "support",
    version: 2,
    steps: Object.freeze([
      continuedStep("support-opening", 1),
      step("support-foundations", 2),
      step("support-operations", 2),
    ]),
    branches: Object.freeze([]),
  }),
  Object.freeze({
    adventureId: "support",
    version: 3,
    steps: Object.freeze([
      continuedStep("support-opening", 1),
      step("support-foundations", 3),
      step("support-operations", 3),
    ]),
    branches: Object.freeze([step("support-new-goals", 3)]),
  }),
  Object.freeze({
    adventureId: "warehouse",
    version: 1,
    steps: Object.freeze([
      step("warehouse-opening", 1),
      step("warehouse-foundations", 1),
      step("warehouse-operations", 1),
    ]),
    branches: Object.freeze([step("warehouse-new-goals", 1)]),
  }),
  Object.freeze({
    adventureId: "steampunk",
    version: 1,
    steps: Object.freeze([
      step("steampunk-opening", 1),
      step("steampunk-foundations", 1),
      step("steampunk-operations", 1),
    ]),
    branches: Object.freeze([step("steampunk-new-goals", 1)]),
  }),
  Object.freeze({
    adventureId: "steampunk",
    version: 2,
    steps: Object.freeze([
      step("steampunk-opening", 1),
      step("steampunk-foundations", 2),
      step("steampunk-operations", 2),
    ]),
    branches: Object.freeze([step("steampunk-new-goals", 1)]),
  }),
  Object.freeze({
    adventureId: "support",
    version: 4,
    steps: Object.freeze([
      continuedStep("support-opening", 2),
      step("support-foundations", 4),
      step("support-operations", 4),
    ]),
    branches: Object.freeze([step("support-new-goals", 4)]),
  }),
  Object.freeze({
    adventureId: "warehouse",
    version: 2,
    steps: Object.freeze([
      step("warehouse-opening", 2),
      step("warehouse-foundations", 2),
      step("warehouse-operations", 2),
    ]),
    branches: Object.freeze([step("warehouse-new-goals", 2)]),
  }),
  Object.freeze({
    adventureId: "steampunk",
    version: 3,
    steps: Object.freeze([
      step("steampunk-opening", 2),
      step("steampunk-foundations", 3),
      step("steampunk-operations", 3),
    ]),
    branches: Object.freeze([step("steampunk-new-goals", 2)]),
  }),
]);

const resolvedSteps = new Map<string, readonly Chapter[]>();

export function stepsOf(edition: Edition): readonly Chapter[] {
  const key = `${edition.adventureId}@${edition.version}`;
  const cached = resolvedSteps.get(key);
  if (cached) return cached;
  const material = edition.steps.flatMap((reference) => {
    const block = contentBlock(reference.block, reference.revision);
    if (!block || block.kind !== "steps")
      throw new Error(
        `Unbekannter Schrittbaustein: ${reference.block}@${reference.revision}`,
      );
    return reference.continuesPastEndedSteps
      ? block.steps.filter((chapter) => chapter.choices.length > 0)
      : block.steps;
  });
  const branches = edition.branches.flatMap((reference) => {
    const block = contentBlock(reference.block, reference.revision);
    if (!block || block.kind !== "branches")
      throw new Error(
        `Unbekannter Ergänzungsbaustein: ${reference.block}@${reference.revision}`,
      );
    return block.branches;
  });
  const steps = Object.freeze(
    branches.length ? withContentUpdates(material, branches) : material,
  );
  resolvedSteps.set(key, steps);
  return steps;
}

export function editionFor(
  adventureId: AdventureId,
  version: number,
): Edition | undefined {
  return publishedEditions.find(
    (edition) =>
      edition.adventureId === adventureId && edition.version === version,
  );
}

export function currentEdition(adventureId: AdventureId): Edition {
  const editions = publishedEditions.filter(
    (edition) => edition.adventureId === adventureId,
  );
  const latest = editions.at(-1);
  if (!latest) throw new Error(`Keine veröffentlichte Fassung: ${adventureId}`);
  return latest;
}

export function editionForStory(story: Story): Edition | undefined {
  return editionFor(story.adventureId ?? "support", story.contentVersion ?? 1);
}
