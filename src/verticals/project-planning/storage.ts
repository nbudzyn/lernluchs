import { key } from "./planning";
import type { Project, Assignment } from "./planning";
const store = "lernluchs.projects.v1";
function validAssignment(a: Assignment) {
  return (
    a &&
    typeof a.topicId === "string" &&
    typeof a.subtopicId === "string" &&
    typeof a.planned === "boolean" &&
    typeof a.implemented === "boolean" &&
    (a.planned || a.implemented)
  );
}
function validProject(p: Project) {
  return (
    p &&
    typeof p.id === "string" &&
    p.id &&
    typeof p.name === "string" &&
    p.name.trim() &&
    typeof p.start === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(p.start) &&
    new Date(p.start).toISOString().startsWith(p.start) &&
    Array.isArray(p.assignments) &&
    p.assignments.every(validAssignment) &&
    new Set(p.assignments.map(key)).size === p.assignments.length
  );
}
export function sorted(projects: Project[]) {
  return [...projects].sort(
    (a, b) =>
      b.start.localeCompare(a.start) || a.name.localeCompare(b.name, "de"),
  );
}
export function loadProjects() {
  try {
    const raw = localStorage.getItem(store);
    if (raw === null) return { projects: [] as Project[], raw };
    const projects: Project[] = JSON.parse(raw);
    if (
      Array.isArray(projects) &&
      projects.every(validProject) &&
      new Set(projects.map((p) => p.id)).size === projects.length
    )
      return { projects: sorted(projects), raw };
  } catch {
    /* Keep the original data intact. */
  }
  return null;
}
export function saveProjects(projects: Project[], previous: string | null) {
  if (localStorage.getItem(store) !== previous) throw Error("Changed projects");
  const raw = JSON.stringify(projects);
  localStorage.setItem(store, raw);
  return { projects: sorted(projects), raw };
}
