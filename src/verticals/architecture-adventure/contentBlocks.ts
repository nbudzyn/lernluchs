import type { AdditionalBranch } from "./contentUpdates";
import type { Chapter } from "./contracts";
import { chapters } from "./chapters";
import { foundationArcs } from "./supportFoundations";
import { operationArcs } from "./supportOperations";
import { revisedFoundationArcs } from "./revisedFoundations";
import { revisedOperationArcs } from "./revisedOperations";
import {
  steampunkContentUpdates,
  supportContentUpdates,
  warehouseContentUpdates,
} from "./contentUpdates";
import { steampunkFoundationArcs } from "./steampunkFoundations";
import {
  revisedSteampunkFoundationArcs,
  revisedSteampunkOperationArcs,
} from "./steampunkGlossarRevision";
import { steampunkOperationArcs } from "./steampunkOperations";
import { steampunkOpeningChapters } from "./steampunkOpening";
import { warehouseFoundationArcs } from "./warehouseFoundations";
import { warehouseOperationArcs } from "./warehouseOperations";
import { warehouseOpeningChapters } from "./warehouseOpening";

// Gemeinsame, stabile Bausteine der Abenteuer. Eine unveränderte Schrittfolge
// bleibt mit ihrer Revisionsnummer in mehreren Fassungen; nur tatsächlich
// geänderte Bausteine erhalten eine eigene neue Revision.
export type ContentBlock = {
  readonly id: string;
  readonly revision: number;
} & (
  | { readonly kind: "steps"; readonly steps: readonly Chapter[] }
  | {
      readonly kind: "branches";
      readonly branches: readonly AdditionalBranch[];
    }
);

const stepBlock = (
  id: string,
  revision: number,
  steps: readonly Chapter[],
): ContentBlock =>
  Object.freeze({
    kind: "steps",
    id,
    revision,
    steps: Object.freeze([...steps]),
  });

const branchBlock = (
  id: string,
  revision: number,
  branches: readonly AdditionalBranch[],
): ContentBlock =>
  Object.freeze({
    kind: "branches",
    id,
    revision,
    branches: Object.freeze([...branches]),
  });

export const contentBlocks: readonly ContentBlock[] = Object.freeze([
  stepBlock("support-opening", 1, chapters),
  stepBlock("support-foundations", 2, foundationArcs.flat()),
  stepBlock("support-operations", 2, operationArcs.flat()),
  stepBlock("support-foundations", 3, revisedFoundationArcs.flat()),
  stepBlock("support-operations", 3, revisedOperationArcs.flat()),
  branchBlock("support-new-goals", 3, supportContentUpdates),
  stepBlock("warehouse-opening", 1, warehouseOpeningChapters),
  stepBlock("warehouse-foundations", 1, warehouseFoundationArcs.flat()),
  stepBlock("warehouse-operations", 1, warehouseOperationArcs.flat()),
  branchBlock("warehouse-new-goals", 1, warehouseContentUpdates),
  stepBlock("steampunk-opening", 1, steampunkOpeningChapters),
  stepBlock("steampunk-foundations", 1, steampunkFoundationArcs.flat()),
  stepBlock("steampunk-foundations", 2, revisedSteampunkFoundationArcs.flat()),
  stepBlock("steampunk-operations", 1, steampunkOperationArcs.flat()),
  stepBlock("steampunk-operations", 2, revisedSteampunkOperationArcs.flat()),
  branchBlock("steampunk-new-goals", 1, steampunkContentUpdates),
]);

const blocksByKey = new Map(
  contentBlocks.map((block) => [contentBlockKey(block), block]),
);

export function contentBlockKey(block: {
  id: string;
  revision: number;
}): string {
  return `${block.id}@${block.revision}`;
}

export function contentBlock(
  id: string,
  revision: number,
): ContentBlock | undefined {
  return blocksByKey.get(`${id}@${revision}`);
}
