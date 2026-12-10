import { visitedChapters } from "./adventure";
import type { Story } from "./adventure";
import { adventures } from "./adventures";
import { editionForStory } from "./editions";
export const adventureStorageKey = "lernluchs.architecture-adventure.v1";
export type UnassignedReason =
  | "malformed"
  | "unknown-adventure"
  | "unknown-edition"
  | "unresolved-path"
  | "duplicate-id";
// Rohdaten eines Eintrags, den keine Abenteuerfassung mehr aufnimmt. Sie werden
// unverändert zurückgeschrieben, damit ein Ausreißer keine Geschichte sperrt.
export type UnassignedStory = {
  readonly reason: UnassignedReason;
  readonly data: unknown;
};
export type StoriesSnapshot =
  | { status: "ready"; stories: Story[]; unassigned: UnassignedStory[] }
  | { status: "damaged" | "unavailable"; stories: []; unassigned: [] };

function isWellFormed(value: unknown): value is Story {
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
    ("adventureId" in value && typeof value.adventureId !== "string") ||
    ("contentVersion" in value && typeof value.contentVersion !== "number") ||
    !("decisions" in value) ||
    !Array.isArray(value.decisions) ||
    !value.decisions.every((id) => typeof id === "string")
  )
    return false;
  return true;
}

function classify(entry: unknown, seen: Set<string>): Story | UnassignedStory {
  if (!isWellFormed(entry)) return { reason: "malformed", data: entry };
  if (seen.has(entry.id)) return { reason: "duplicate-id", data: entry };
  seen.add(entry.id);
  if (
    entry.adventureId !== undefined &&
    !adventures.some((adventure) => adventure.id === entry.adventureId)
  )
    return { reason: "unknown-adventure", data: entry };
  if (!editionForStory(entry))
    return { reason: "unknown-edition", data: entry };
  if (visitedChapters(entry).length !== entry.decisions.length + 1)
    return { reason: "unresolved-path", data: entry };
  return entry;
}

function classifyEntries(entries: readonly unknown[]) {
  const seen = new Set<string>();
  const stories: Story[] = [];
  const unassigned: UnassignedStory[] = [];
  for (const entry of entries) {
    let result: Story | UnassignedStory;
    try {
      result = classify(entry, seen);
    } catch {
      // Ein Baustein, der nach Veröffentlichung aus dem Quellcode verschwand,
      // ordnet nur diesen Eintrag nicht zu, nicht die ganze Ablage.
      result = { reason: "unknown-edition", data: entry };
    }
    if ("reason" in result) unassigned.push(result);
    else stories.push(result);
  }
  return { stories, unassigned };
}

export function readStories(): StoriesSnapshot {
  let raw: string | null;
  try {
    raw = localStorage.getItem(adventureStorageKey);
  } catch {
    return { status: "unavailable", stories: [], unassigned: [] };
  }
  if (raw === null) return { status: "ready", stories: [], unassigned: [] };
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
      Array.isArray(data.stories)
    ) {
      const { stories, unassigned } = classifyEntries(data.stories);
      return { status: "ready", stories, unassigned };
    }
  } catch {
    /* Beschädigte Daten nur nach ausdrücklicher Nutzeraktion entfernen. */
  }
  return { status: "damaged", stories: [], unassigned: [] };
}
export function saveStories(stories: Story[]): boolean {
  const current = readStories();
  if (current.status !== "ready") return false;
  const next = classifyEntries(stories);
  if (next.unassigned.length > 0) return false;
  try {
    localStorage.setItem(
      adventureStorageKey,
      JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          ...next.stories,
          ...current.unassigned.map((entry) => entry.data),
        ],
      }),
    );
    return true;
  } catch {
    return false;
  }
}
export function resetStories(): boolean {
  try {
    localStorage.removeItem(adventureStorageKey);
    return true;
  } catch {
    return false;
  }
}
