import type { Chapter } from "./contracts";
import { chapters } from "./chapters";
import { foundationArcs } from "./supportFoundations";
import { operationArcs } from "./supportOperations";

// V1 bleibt unverändert. V2 ersetzt nur seine Endpunkte durch eigene Fortsetzungen.
// Jeder Zweig führt in einen eigenständigen, zyklenfreien Projektverlauf.
export const expandedChapters: readonly Chapter[] = [
  ...chapters.filter((chapter) => chapter.choices.length > 0),
  ...foundationArcs.flat(),
  ...operationArcs.flat(),
];
