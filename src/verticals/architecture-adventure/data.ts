import { adventures } from "./adventures";
import { currentEdition, publishedEditions, stepsOf } from "./editions";
import { requirementKey, retiredRequirementLabels } from "./requirementLabels";

export const adventureRequirements = Object.freeze(
  adventures.flatMap((adventure) =>
    stepsOf(currentEdition(adventure.id)).flatMap((chapter) =>
      chapter.choices.map((choice) =>
        Object.freeze({ adventureId: adventure.id, ...choice.requirement }),
      ),
    ),
  ),
);

// Jede veröffentlichte Fassung mit ihren Voraussetzungen. Eine Prüfung unter
// tests/app verlangt zu jeder Voraussetzung entweder den lebenden Themenkatalog
// oder eine eingefrorene Bezeichnung der entfallenen Voraussetzungen.
export const publishedEditionRequirements = Object.freeze(
  publishedEditions.map((edition) =>
    Object.freeze({
      adventureId: edition.adventureId,
      contentVersion: edition.version,
      requirements: Object.freeze([
        ...new Map(
          stepsOf(edition).flatMap((chapter) =>
            chapter.choices.map((choice) => [
              requirementKey(choice.requirement),
              Object.freeze({ ...choice.requirement }),
            ]),
          ),
        ).values(),
      ]),
    }),
  ),
);

export { retiredRequirementLabels };
