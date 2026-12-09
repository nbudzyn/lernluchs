import { visitedChapters } from "./adventure";
import type { Story } from "./adventure";
import { adventures } from "./adventures";
const storageKey = "lernluchs.architecture-adventure.v1";
export type StoriesSnapshot =
  | { status: "ready"; stories: Story[] }
  | { status: "damaged" | "unavailable"; stories: [] };

function isStory(value: unknown): value is Story {
  if (
    typeof value !== "object" ||
    value === null ||
    !("id" in value) ||
    typeof value.id !== "string" ||
    !value.id.trim() ||
    !("name" in value) ||
    typeof value.name !== "string" ||
    !value.name.trim() ||
    value.name.length > 80 ||
    ("adventureId" in value &&
      !adventures.some((adventure) => adventure.id === value.adventureId)) ||
    ("contentVersion" in value &&
      value.contentVersion !== 1 &&
      value.contentVersion !== 2 &&
      value.contentVersion !== 3) ||
    !("decisions" in value) ||
    !Array.isArray(value.decisions) ||
    !value.decisions.every((id) => typeof id === "string")
  )
    return false;
  return visitedChapters(value as Story).length === value.decisions.length + 1;
}
function validStories(value: unknown): value is Story[] {
  return (
    Array.isArray(value) &&
    value.every(isStory) &&
    new Set(value.map((story) => story.id)).size === value.length
  );
}
export function readStories(): StoriesSnapshot {
  let raw: string | null;
  try {
    raw = localStorage.getItem(storageKey);
  } catch {
    return { status: "unavailable", stories: [] };
  }
  if (raw === null) return { status: "ready", stories: [] };
  try {
    const data: unknown = JSON.parse(raw);
    if (
      typeof data === "object" &&
      data !== null &&
      "version" in data &&
      data.version === 1 &&
      "treeVersion" in data &&
      data.treeVersion === 1 &&
      "stories" in data &&
      validStories(data.stories)
    )
      return { status: "ready", stories: data.stories };
  } catch {
    /* Beschädigte Daten nur nach ausdrücklicher Nutzeraktion entfernen. */
  }
  return { status: "damaged", stories: [] };
}
export function saveStories(stories: Story[]): boolean {
  if (readStories().status !== "ready" || !validStories(stories)) return false;
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({ version: 1, treeVersion: 1, stories }),
    );
    return true;
  } catch {
    return false;
  }
}
export function resetStories(): boolean {
  try {
    localStorage.removeItem(storageKey);
    return true;
  } catch {
    return false;
  }
}
