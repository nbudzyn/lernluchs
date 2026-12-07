import { chapters } from "./chapters";
export const adventureRequirements = Object.freeze(
  chapters.flatMap((chapter) =>
    chapter.choices.map((choice) => Object.freeze({ ...choice.requirement })),
  ),
);
