import { readLocalProgress, removeLocalProgress } from "./localProgressStorage";
import { useCallback, useEffect, useState } from "react";

const storageKey = "lernluchs.practice-goal-completion.v1";
type PracticeGoalMark = { topicId: string; subtopicId: string };
type Snapshot = {
  status: "ready" | "damaged" | "unavailable";
  completedPracticeGoals: PracticeGoalMark[];
  notice: string | null;
};

function isMark(value: unknown): value is PracticeGoalMark {
  return (
    typeof value === "object" &&
    value !== null &&
    "topicId" in value &&
    typeof value.topicId === "string" &&
    value.topicId.trim().length > 0 &&
    "subtopicId" in value &&
    typeof value.subtopicId === "string" &&
    value.subtopicId.trim().length > 0
  );
}
function read(): Snapshot {
  const result = readLocalProgress<PracticeGoalMark[]>(
    storageKey,
    [],
    (parsed) => {
      if (
        typeof parsed === "object" &&
        parsed !== null &&
        "version" in parsed &&
        parsed.version === 1 &&
        "completedPracticeGoals" in parsed &&
        Array.isArray(parsed.completedPracticeGoals) &&
        parsed.completedPracticeGoals.every(isMark) &&
        new Set(
          parsed.completedPracticeGoals.map((mark) =>
            JSON.stringify([mark.topicId, mark.subtopicId]),
          ),
        ).size === parsed.completedPracticeGoals.length
      )
        return parsed.completedPracticeGoals;
      return null;
    },
  );
  if (result.status === "ready")
    return {
      status: "ready",
      completedPracticeGoals: result.value,
      notice: null,
    };
  if (result.status === "unavailable")
    return {
      status: "unavailable",
      completedPracticeGoals: [],
      notice: "Die Praxisziele konnten nicht geladen werden.",
    };
  return { status: "damaged", completedPracticeGoals: [], notice: null };
}

function reset(): Snapshot {
  if (removeLocalProgress(storageKey)) {
    return {
      status: "ready",
      completedPracticeGoals: [],
      notice:
        "Die gespeicherten Praxisziele waren beschädigt und wurden zurückgesetzt.",
    };
  } else {
    return {
      status: "damaged",
      completedPracticeGoals: [],
      notice:
        "Die Praxisziele sind beschädigt und konnten nicht zurückgesetzt werden.",
    };
  }
}
export function usePracticeGoalCompletion() {
  const [snapshot, setSnapshot] = useState(read);
  useEffect(() => {
    if (read().status === "damaged") setSnapshot(reset());
  }, []);
  const setPracticeGoalCompleted = useCallback(
    (topicId: string, subtopicId: string, completed: boolean): boolean => {
      const stored = read();
      const current = stored.status === "damaged" ? reset() : stored;
      if (current.status !== "ready") {
        setSnapshot((previous) =>
          current.status === "unavailable"
            ? { ...previous, notice: current.notice }
            : current,
        );
        return false;
      }
      const remaining = current.completedPracticeGoals.filter(
        (mark) => mark.topicId !== topicId || mark.subtopicId !== subtopicId,
      );
      const completedPracticeGoals = completed
        ? remaining.length === current.completedPracticeGoals.length
          ? [...remaining, { topicId, subtopicId }]
          : current.completedPracticeGoals
        : remaining;
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify({ version: 1, completedPracticeGoals }),
        );
        setSnapshot({ status: "ready", completedPracticeGoals, notice: null });
        return true;
      } catch {
        setSnapshot({
          ...current,
          notice:
            "Das Praxisziel wurde nicht gespeichert. Bitte erneut versuchen.",
        });
        return false;
      }
    },
    [],
  );
  return {
    completedPracticeGoals: snapshot.completedPracticeGoals,
    notice: snapshot.notice,
    setPracticeGoalCompleted,
  };
}
