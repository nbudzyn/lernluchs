import { revisedChapters } from "./revisedChapters";
export const adventureRequirements = Object.freeze(
  revisedChapters.flatMap((chapter) =>
    chapter.choices.map((choice) => Object.freeze({ ...choice.requirement })),
  ),
);
