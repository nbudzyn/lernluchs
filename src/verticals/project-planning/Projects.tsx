import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { browserHistoryEntryKey } from "../../shared/browserHistory";
import { GoalList } from "./GoalList";
import type { Goal, Ref, Project, GoalSearch } from "./planning";
import { implementedIn, key, summary } from "./planning";
import { loadProjects, saveProjects } from "./storage";
import "./Projects.css";

function today() {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
function Editor({
  project,
  onSave,
  cancel,
}: {
  project?: Project;
  onSave: (project: Project) => void;
  cancel?: () => void;
}) {
  const [name, setName] = useState(project?.name ?? "");
  const [start, setStart] = useState(project?.start ?? today);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim() && start)
          onSave({
            id: project?.id ?? crypto.randomUUID(),
            name: name.trim(),
            start,
            assignments: project?.assignments ?? [],
          });
      }}
    >
      <h3>{project ? "Projekt bearbeiten" : "Projekt anlegen"}</h3>
      <label>
        Name
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        Startdatum
        <input
          type="date"
          required
          max="9999-12-31"
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />
      </label>
      <button className="primary" disabled={!name.trim() || !start}>
        {project ? "Speichern" : "Projekt anlegen"}
      </button>
      {cancel && (
        <button type="button" onClick={cancel}>
          Abbrechen
        </button>
      )}
    </form>
  );
}
type Props = {
  goals: readonly Goal[];
  manual: readonly Ref[];
  createSearch: GoalSearch;
  exit: ReactNode;
  renderTopic: (request: {
    id: string;
    subtopicId: string;
    request: number;
  }) => ReactNode;
};
export function Projects({
  goals,
  manual,
  createSearch,
  renderTopic,
  exit,
}: Props) {
  const [stored, setStored] = useState(loadProjects);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<string>();
  const [editing, setEditing] = useState<string>();
  const [topic, setTopic] = useState<{
    id: string;
    subtopicId: string;
    request: number;
  }>();
  const origin = useRef<{ scroll: number; button: HTMLElement | null }>({
    scroll: 0,
    button: null,
  });
  useLayoutEffect(() => {
    if (!topic) return;
    function restore() {
      setTopic(undefined);
      requestAnimationFrame(() => {
        window.scrollTo(0, origin.current.scroll);
        origin.current.button?.focus({ preventScroll: true });
      });
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [topic]);
  if (!stored)
    return (
      <>
        {exit}
        <p role="alert">
          Projekte konnten nicht gelesen werden. Die gespeicherten Daten bleiben
          unverändert. Bitte prüfe den Browserspeicher und lade die Seite neu.
        </p>
      </>
    );
  const { projects, raw } = stored;
  const current = projects.find((p) => p.id === selected);
  const experience = implementedIn(projects);
  const used = new Set([...experience.keys(), ...manual.map(key)]);
  function open(goal: Goal) {
    origin.current = {
      scroll: window.scrollY,
      button:
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null,
    };
    history.pushState(
      { ...history.state, [browserHistoryEntryKey]: crypto.randomUUID() },
      "",
    );
    setTopic({ id: goal.topicId, subtopicId: goal.subtopicId, request: 0 });
  }
  function commit(next: Project[], action: string) {
    try {
      setStored(saveProjects(next, raw));
      setError("");
      return true;
    } catch {
      setError(
        action +
          " konnte nicht gespeichert werden. Der bisherige Stand bleibt erhalten. Prüfe den Speicherplatz oder lade nach Änderungen in einem anderen Tab neu.",
      );
      return false;
    }
  }
  function save(project: Project) {
    const next = projects.filter((p) => p.id !== project.id);
    if (commit([...next, project], "Die Änderung an „" + project.name + "“")) {
      if (next.length === projects.length) setSelected(project.id);
      setEditing(undefined);
    }
  }
  return (
    <div className="projects">
      {topic && (
        <>
          <button className="return-project" onClick={() => history.back()}>
            ← Zurück zum Projekt
          </button>
          {renderTopic(topic)}
        </>
      )}
      <div className="project-content" hidden={!!topic}>
        {exit}
        {error && (
          <div className="project-error" role="alert">
            {error}
          </div>
        )}
        {current ? (
          <GoalList
            {...{ goals, used, experience, save, open, createSearch }}
            project={current}
            back={() => {
              setSelected(undefined);
              setError("");
              window.scrollTo(0, 0);
            }}
          />
        ) : (
          <section className="project-index">
            <h2>Projekte</h2>
            {!projects.length || editing !== undefined ? (
              <Editor
                key={editing ?? "new"}
                project={projects.find((p) => p.id === editing)}
                onSave={save}
                cancel={
                  projects.length
                    ? () => {
                        setEditing(undefined);
                        setError("");
                      }
                    : undefined
                }
              />
            ) : (
              <button className="primary" onClick={() => setEditing("")}>
                Neues Projekt
              </button>
            )}
            {projects.map((p) => (
              <article key={p.id}>
                <button
                  className="project-name"
                  onClick={() => {
                    setEditing(undefined);
                    setSelected(p.id);
                    setError("");
                    window.scrollTo(0, 0);
                  }}
                >
                  {p.name}
                </button>
                <time dateTime={p.start}>
                  {p.start.split("-").reverse().join(".")}
                </time>
                <span>{summary(p, goals)}</span>
                <button
                  aria-label={"Bearbeiten: " + p.name}
                  onClick={() => {
                    setEditing(p.id);
                    window.scrollTo(0, 0);
                  }}
                >
                  Bearbeiten
                </button>
                <button
                  aria-label={"Löschen: " + p.name}
                  onClick={() => {
                    if (
                      window.confirm(
                        "Projekt „" +
                          p.name +
                          "“ löschen? Alle Zuordnungen dieses Projekts gehen verloren.",
                      ) &&
                      commit(
                        projects.filter((item) => item !== p),
                        "Das Löschen von „" + p.name + "“",
                      )
                    )
                      setEditing(undefined);
                  }}
                >
                  Löschen
                </button>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
