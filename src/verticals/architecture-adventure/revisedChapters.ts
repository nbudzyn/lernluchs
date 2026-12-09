import type { Chapter } from "./contracts";
import { chapters } from "./chapters";
import { revisedFoundationArcs } from "./revisedFoundations";
import { revisedOperationArcs } from "./revisedOperations";

// Die gespeicherten Fassungen 1 und 2 bleiben eigenständig lesbar.
// Neue Geschichten verzweigen in getrennte Wege; Ereignisse sind keine Wahlen.
export const revisedChapters: readonly Chapter[] = [
  ...chapters.filter((chapter) => chapter.choices.length > 0),
  ...revisedFoundationArcs.flat(),
  ...revisedOperationArcs.flat(),
];
