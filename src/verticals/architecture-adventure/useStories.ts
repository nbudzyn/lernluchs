import { useEffect, useState } from "react";
import type { Story } from "./adventure";
import { readStories, resetStories, saveStories } from "./storyStorage";

export function useStories() {
  const [snapshot, setSnapshot] = useState(readStories);
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => {
    const refresh = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === "lernluchs.architecture-adventure.v1"
      )
        setSnapshot(readStories());
    };
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  function update(transform: (stories: Story[]) => Story[] | null): boolean {
    const current = readStories();
    const next = current.status === "ready" ? transform(current.stories) : null;
    if (!next || !saveStories(next)) {
      setSnapshot(current);
      setNotice(
        "Die Änderung wurde nicht gespeichert. Deine bisherigen Geschichten bleiben erhalten. Bitte prüfe den Speicherzugriff und versuche es erneut.",
      );
      return false;
    }
    setSnapshot({ status: "ready", stories: next });
    setNotice(null);
    return true;
  }
  function reset() {
    if (resetStories()) {
      setSnapshot(readStories());
      setNotice(null);
    } else setNotice("Die Geschichten konnten nicht zurückgesetzt werden.");
  }
  return { ...snapshot, notice, update, reset };
}
