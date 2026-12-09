import { useLayoutEffect, useState } from "react";
import { browserHistoryEntryKey } from "../../shared/browserHistory";

const entryKey = "lernluchsAdventure";
type Navigation = {
  mode: "topics" | "adventure";
  storyId: string | null;
  page: number;
  returnToStory: boolean;
};
const initial: Navigation = {
  mode: "topics",
  storyId: null,
  page: 0,
  returnToStory: false,
};

function readNavigation(state: unknown): Navigation | null {
  if (typeof state !== "object" || state === null || !(entryKey in state))
    return null;
  const value = state[entryKey];
  if (
    typeof value !== "object" ||
    value === null ||
    !("mode" in value) ||
    (value.mode !== "topics" && value.mode !== "adventure") ||
    !("storyId" in value) ||
    (value.storyId !== null && typeof value.storyId !== "string") ||
    !("page" in value) ||
    typeof value.page !== "number" ||
    !Number.isInteger(value.page) ||
    value.page < 0 ||
    !("returnToStory" in value) ||
    typeof value.returnToStory !== "boolean"
  )
    return null;
  return value as Navigation;
}

export function useAdventureNavigation(
  onOwnershipChange?: (owned: boolean) => void,
) {
  const [navigation, setNavigation] = useState(
    () => readNavigation(window.history.state) ?? initial,
  );
  useLayoutEffect(() => {
    if (!readNavigation(window.history.state)) {
      window.history.replaceState(
        { ...window.history.state, [entryKey]: initial },
        "",
      );
    }
    function restore(event: PopStateEvent) {
      const restored = readNavigation(event.state);
      if (restored) setNavigation(restored);
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  useLayoutEffect(() => {
    onOwnershipChange?.(
      navigation.mode === "adventure" || navigation.returnToStory,
    );
  }, [navigation.mode, navigation.returnToStory, onOwnershipChange]);

  function navigate(change: Partial<Navigation>) {
    const next = { ...navigation, ...change };
    if (
      next.mode === navigation.mode &&
      next.storyId === navigation.storyId &&
      next.page === navigation.page &&
      next.returnToStory === navigation.returnToStory
    )
      return;
    window.history.pushState(
      {
        ...window.history.state,
        [browserHistoryEntryKey]: crypto.randomUUID(),
        [entryKey]: next,
      },
      "",
    );
    setNavigation(next);
  }
  return { ...navigation, navigate };
}
