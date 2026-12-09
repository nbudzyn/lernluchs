import { adventures } from "./adventures";
export const adventureRequirements = Object.freeze(
  adventures.flatMap((adventure) =>
    adventure.versions[adventure.currentVersion]!.flatMap((chapter) =>
      chapter.choices.map((choice) =>
        Object.freeze({ adventureId: adventure.id, ...choice.requirement }),
      ),
    ),
  ),
);
