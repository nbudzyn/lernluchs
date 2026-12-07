import { readLocalProgress, removeLocalProgress } from "./localProgressStorage";
import { useCallback, useEffect, useState } from "react";

const storageKey = "lernluchs.source-completion.v1";

type SourceSnapshot =
  | { status: "ready"; completedSourceUrls: string[]; notice: string | null }
  | {
      status: "damaged" | "unavailable";
      completedSourceUrls: [];
      notice: string | null;
    };

function readSourceProgress(): SourceSnapshot {
  const result = readLocalProgress<string[]>(storageKey, [], (parsed) => {
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "version" in parsed &&
      parsed.version === 1 &&
      "completedSourceUrls" in parsed &&
      Array.isArray(parsed.completedSourceUrls) &&
      parsed.completedSourceUrls.every(
        (url: unknown) => typeof url === "string" && url.length > 0,
      ) &&
      new Set(parsed.completedSourceUrls).size ===
        parsed.completedSourceUrls.length
    )
      return parsed.completedSourceUrls;
    return null;
  });
  if (result.status === "ready")
    return { status: "ready", completedSourceUrls: result.value, notice: null };
  if (result.status === "unavailable")
    return {
      status: "unavailable",
      completedSourceUrls: [],
      notice: "Die Quellenmarkierungen konnten nicht geladen werden.",
    };
  return { status: "damaged", completedSourceUrls: [], notice: null };
}

function resetDamagedSourceProgress(): SourceSnapshot {
  if (removeLocalProgress(storageKey)) {
    return {
      status: "ready",
      completedSourceUrls: [],
      notice:
        "Die gespeicherten Quellenmarkierungen waren beschädigt und wurden zurückgesetzt.",
    };
  } else {
    return {
      status: "damaged",
      completedSourceUrls: [],
      notice:
        "Die Quellenmarkierungen sind beschädigt und konnten nicht zurückgesetzt werden.",
    };
  }
}

export function useSourceCompletion(): {
  completedSourceUrls: string[];
  notice: string | null;
  setSourceCompleted: (url: string, completed: boolean) => boolean;
} {
  const [snapshot, setSnapshot] = useState(readSourceProgress);
  useEffect(() => {
    if (readSourceProgress().status === "damaged")
      setSnapshot(resetDamagedSourceProgress());
  }, []);

  const setSourceCompleted = useCallback(
    (url: string, completed: boolean): boolean => {
      const stored = readSourceProgress();
      const current =
        stored.status === "damaged" ? resetDamagedSourceProgress() : stored;
      if (current.status !== "ready") {
        setSnapshot((previous) =>
          current.status === "unavailable"
            ? { ...previous, notice: current.notice }
            : current,
        );
        return false;
      }
      const completedSourceUrls = completed
        ? [...new Set([...current.completedSourceUrls, url])]
        : current.completedSourceUrls.filter((entry) => entry !== url);
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify({ version: 1, completedSourceUrls }),
        );
        setSnapshot({ status: "ready", completedSourceUrls, notice: null });
        return true;
      } catch {
        setSnapshot({
          ...current,
          notice:
            "Die Quellenmarkierung wurde nicht gespeichert. Bitte erneut versuchen.",
        });
        return false;
      }
    },
    [],
  );

  return {
    completedSourceUrls: snapshot.completedSourceUrls,
    notice: snapshot.notice,
    setSourceCompleted,
  };
}
