import { PracticeGoalFocus } from "../../shared/goalFilter";

export const focuses = Object.values(PracticeGoalFocus);

export const focusLabels: Record<PracticeGoalFocus, string> = {
  DevelopWithAI: "Mit KI entwickeln",
  BuildAIApplications: "KI-Anwendungen entwickeln",
  OperateAndGovernAI: "KI auswählen, betreiben und verantworten",
};

const storageKey = "lernluchs.practice-focus-filter.v1";

export function readFocus(): PracticeGoalFocus[] {
  try {
    const values: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "[]",
    );
    return Array.isArray(values)
      ? focuses.filter((focus) => values.includes(focus))
      : [];
  } catch {
    return [];
  }
}

export function saveFocus(selection: readonly PracticeGoalFocus[]): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...selection]));
    return true;
  } catch {
    return false;
  }
}
