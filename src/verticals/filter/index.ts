// für App: Wirkungsbereich der Filterkriterien anlegen
export { createGoalFilterStore } from "./goalFilterStore";
// als Props-Wert für eine Vertikale, von App gereicht
export { useGoalFilter } from "./useGoalFilter";
// als Bausteine für eine Vertikale: eigene Filterbedienung, Treffer je Einzelziel
export { GoalFilterControls } from "./GoalFilterControls";
export type { GoalFilterCriterion } from "./GoalFilterControls";
export { matchingGoals } from "./matchingGoals";
