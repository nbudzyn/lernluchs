/// @vitest-environment node
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  contentBlock,
  contentBlocks,
} from "../../../src/verticals/architecture-adventure/contentBlocks";
import {
  currentEdition,
  editionFor,
  publishedEditions,
  stepsOf,
} from "../../../src/verticals/architecture-adventure/editions";
import type {
  Chapter,
  Story,
} from "../../../src/verticals/architecture-adventure/contracts";
import { adventures } from "../../../src/verticals/architecture-adventure/adventures";

const fixturePath = new URL("./publishedContentDigests.json", import.meta.url);

const normalizeSteps = (steps: readonly Chapter[]): unknown[] =>
  steps.map((step) => ({
    id: step.id,
    level: step.level,
    title: step.title,
    paragraphs: [...step.paragraphs],
    choices: step.choices.map((choice) => ({
      id: choice.id,
      title: choice.title,
      consequence: choice.consequence,
      requirement: {
        topicId: choice.requirement.topicId,
        subtopicId: choice.requirement.subtopicId,
      },
      next: choice.next,
    })),
    continuation: step.continuation
      ? { id: step.continuation.id, next: step.continuation.next }
      : null,
  }));

const digest = (value: unknown): string =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

const blockKey = (id: string, revision: number): string => `${id}@${revision}`;

const computedBlocks = Object.fromEntries(
  contentBlocks.map((block) => [
    blockKey(block.id, block.revision),
    digest(
      block.kind === "steps"
        ? normalizeSteps(block.steps)
        : block.branches.map((branch) => ({ ...branch })),
    ),
  ]),
);

const computedEditions = Object.fromEntries(
  publishedEditions.map((edition) => [
    `${edition.adventureId}@${edition.version}`,
    digest(normalizeSteps(stepsOf(edition))),
  ]),
);

const digestDifferences = (
  computed: Record<string, string>,
  recorded: Record<string, string>,
): string[] =>
  [...new Set([...Object.keys(computed), ...Object.keys(recorded)])]
    .filter((key) => computed[key] !== recorded[key])
    .sort()
    .map(
      (key) =>
        `${key}: erwartet ${recorded[key] ?? "fehlt"}, berechnet ${computed[key] ?? "fehlt"}`,
    );

describe("published adventure editions", () => {
  it("registers every content block once per revision with material", () => {
    const keys = contentBlocks.map((block) =>
      blockKey(block.id, block.revision),
    );
    expect(new Set(keys).size).toBe(keys.length);
    for (const block of contentBlocks) {
      expect.soft(contentBlock(block.id, block.revision)).toBe(block);
      expect
        .soft(
          block.kind === "steps" ? block.steps.length : block.branches.length,
        )
        .toBeGreaterThan(0);
    }
  });

  it("publishes each edition as a contiguous set of existing block revisions", () => {
    for (const adventure of adventures) {
      const editions = publishedEditions.filter(
        (edition) => edition.adventureId === adventure.id,
      );
      expect(editions.map((edition) => edition.version)).toEqual(
        editions.map((_, index) => index + 1),
      );
      expect(currentEdition(adventure.id)).toBe(editions.at(-1));
    }
    for (const edition of publishedEditions) {
      for (const reference of [...edition.steps, ...edition.branches]) {
        expect
          .soft(
            contentBlock(reference.block, reference.revision),
            `${edition.adventureId}@${edition.version} -> ${blockKey(reference.block, reference.revision)}`,
          )
          .toBeTruthy();
      }
    }
  });

  it("shares unchanged blocks and gives changed material its own revision", () => {
    const opening = contentBlocks.find(
      (block) => block.kind === "steps" && block.id.endsWith("-opening"),
    );
    expect(opening).toBeTruthy();
    const supporters = publishedEditions.filter(
      (edition) =>
        edition.adventureId === "support" &&
        edition.steps.some(
          (step) =>
            step.block === opening!.id && step.revision === opening!.revision,
        ),
    );
    expect(supporters.map((edition) => edition.version)).toEqual([1, 2, 3]);
    const sharedSteps = contentBlocks.filter(
      (block) =>
        block.kind === "steps" &&
        publishedEditions.filter(
          (edition) =>
            edition.adventureId === "support" &&
            edition.steps.some(
              (step) =>
                step.block === block.id && step.revision === block.revision,
            ),
        ).length > 1,
    );
    expect(sharedSteps.length).toBeGreaterThan(0);
    const openingOf = (version: NonNullable<Story["contentVersion"]>) =>
      editionFor("support", version)!.steps.filter(
        (step) => step.block === opening!.id,
      );
    expect(openingOf(2)).toEqual([
      { ...openingOf(1)[0]!, continuesPastEndedSteps: true },
    ]);
  });

  it("resolves every published edition to a complete branching tree", () => {
    for (const edition of publishedEditions) {
      const steps = stepsOf(edition);
      const label = `${edition.adventureId}@${edition.version}`;
      const ids = steps.map((step) => step.id);
      expect(new Set(ids).size, label).toBe(ids.length);
      const byId = new Map(steps.map((step) => [step.id, step]));
      const targets = steps.flatMap((step) => [
        ...step.choices.map((choice) => choice.next),
        ...(step.continuation ? [step.continuation.next] : []),
      ]);
      const missing = [...new Set(targets)].filter((id) => !byId.has(id));
      expect(missing, `${label}: fehlende Übergangsziele`).toEqual([]);
      const reachable = new Set<string>();
      const pending = [steps[0]!.id];
      while (pending.length) {
        const id = pending.pop()!;
        if (reachable.has(id)) continue;
        reachable.add(id);
        const step = byId.get(id)!;
        for (const next of [
          ...step.choices.map((choice) => choice.next),
          ...(step.continuation ? [step.continuation.next] : []),
        ])
          pending.push(next);
      }
      expect(
        ids.filter((id) => !reachable.has(id)),
        `${label}: nicht erreichbare Schritte`,
      ).toEqual([]);
      expect(
        steps.filter((step) => !step.choices.length && !step.continuation)
          .length,
        label,
      ).toBeGreaterThan(1);
      const choiceIds = steps.flatMap((step) =>
        step.choices.map((choice) => choice.id),
      );
      expect(new Set(choiceIds).size, label).toBe(choiceIds.length);
    }
  });

  it("keeps every published block and edition frozen against the recorded digests", () => {
    expect(
      existsSync(fileURLToPath(fixturePath)),
      `Prüfvorlage fehlt: ${JSON.stringify({ blocks: computedBlocks, editions: computedEditions })}`,
    ).toBe(true);
    const recorded = JSON.parse(
      readFileSync(fileURLToPath(fixturePath), "utf8"),
    ) as {
      blocks: Record<string, string>;
      editions: Record<string, string>;
    };
    const blockDifferences = digestDifferences(computedBlocks, recorded.blocks);
    expect(
      blockDifferences,
      `Unveröffentlicht geänderte Bausteinfassung; neue Inhalte brauchen eine eigene Revision. Berechnete Werte in publishedContentDigests.json übernehmen:\n${blockDifferences.join("\n")}`,
    ).toEqual([]);
    const editionDifferences = digestDifferences(
      computedEditions,
      recorded.editions,
    );
    expect(
      editionDifferences,
      `Veröffentlichte Abenteuerfassung geändert; bestehende Fassungen bleiben unverändert:\n${editionDifferences.join("\n")}`,
    ).toEqual([]);
  });
});
