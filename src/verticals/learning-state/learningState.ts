import { readLocalProgress, removeLocalProgress } from "./localProgressStorage";
import { useCallback, useEffect, useState } from "react";

// Bestehender Speichervertrag: Der neue Vertikalenname verändert gespeicherten Lernstand nicht.
const storageKey = "lernluchs.learning-progress.v1";

export type Snapshot =
  | {
      status: "ready";
      learnedTopicIds: string[];
      notice:
        | null
        | "Der gespeicherte Lernstand war beschädigt und wurde zurückgesetzt.";
    }
  | {
      status: "unavailable";
      learnedTopicIds: [];
      notice: "Der Lernstand konnte nicht geladen werden.";
    }
  | {
      status: "damaged";
      learnedTopicIds: [];
      notice:
        | null
        | "Der gespeicherte Lernstand ist beschädigt und konnte nicht zurückgesetzt werden.";
    };

function readLearningState(): Snapshot {
  const result = readLocalProgress<string[]>(storageKey, [], (parsed) => {
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "version" in parsed &&
      parsed.version === 1 &&
      "learnedTopicIds" in parsed &&
      Array.isArray(parsed.learnedTopicIds) &&
      parsed.learnedTopicIds.every(
        (id: unknown) => typeof id === "string" && id.length > 0,
      ) &&
      new Set(parsed.learnedTopicIds).size === parsed.learnedTopicIds.length
    )
      return parsed.learnedTopicIds;
    return null;
  });
  if (result.status === "ready")
    return { status: "ready", learnedTopicIds: result.value, notice: null };
  if (result.status === "unavailable")
    return {
      status: "unavailable",
      learnedTopicIds: [],
      notice: "Der Lernstand konnte nicht geladen werden.",
    };
  return { status: "damaged", learnedTopicIds: [], notice: null };
}

function resetDamagedLearningState(): Snapshot {
  if (removeLocalProgress(storageKey)) {
    return {
      learnedTopicIds: [],
      notice:
        "Der gespeicherte Lernstand war beschädigt und wurde zurückgesetzt.",
      status: "ready",
    };
  } else {
    return {
      learnedTopicIds: [],
      notice:
        "Der gespeicherte Lernstand ist beschädigt und konnte nicht zurückgesetzt werden.",
      status: "damaged",
    };
  }
}

export function useLearningState() {
  const [snapshot, setSnapshot] = useState(readLearningState);

  useEffect(() => {
    if (readLearningState().status === "damaged") {
      setSnapshot(resetDamagedLearningState());
    }
  }, []);

  const markLearned = useCallback((topicId: string): boolean => {
    const stored = readLearningState();
    const current =
      stored.status === "damaged" ? resetDamagedLearningState() : stored;
    if (current.status !== "ready") {
      setSnapshot(current);
      return false;
    }
    const learnedTopicIds = current.learnedTopicIds.includes(topicId)
      ? current.learnedTopicIds
      : [...current.learnedTopicIds, topicId];
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ version: 1, learnedTopicIds }),
      );
      setSnapshot({ ...current, learnedTopicIds });
      return true;
    } catch {
      setSnapshot(current);
      return false;
    }
  }, []);

  return {
    learnedTopicIds: snapshot.learnedTopicIds,
    notice: snapshot.notice,
    markLearned,
  };
}
