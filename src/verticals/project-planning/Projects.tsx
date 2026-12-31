import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { browserHistoryEntryKey } from "../../shared/browserHistory";
import type {
  GoalFilterControls,
  GoalFilterStore,
  MatchingGoals,
} from "../../shared/goalFilter";
import { GoalList } from "./GoalList";
import type { Goal, Ref, Project } from "./planning";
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
      <h2>{project ? "Projekt bearbeiten" : "Projekt anlegen"}</h2>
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
type ViewProps = {
  goals: readonly Goal[];
  manual: readonly Ref[];
  /** Wirkungsbereich der Projekte, von App angelegt und besuchsbegrenzt. */
  goalFilter: GoalFilterStore;
  goalFilterControls: GoalFilterControls;
  matchingGoals: MatchingGoals;
  renderTopic: (
    request: {
      id: string;
      subtopicId: string;
      request: number;
    },
    openProject: (id: string) => void,
  ) => ReactNode;
};
type Props = ViewProps & {
  closeVisit: () => void;
  from?: "topic";
};

function pushView() {
  const scroll = window.scrollY;
  const trigger = document.activeElement;
  history.pushState(
    { ...history.state, [browserHistoryEntryKey]: crypto.randomUUID() },
    "",
  );
  return () =>
    requestAnimationFrame(() => {
      window.scrollTo(0, scroll);
      if (trigger instanceof HTMLElement)
        trigger.focus({ preventScroll: true });
    });
}

export function useProjects() {
  const [stored, setStored] = useState(loadProjects);
  const overview = useMemo(
    () => implementedIn(stored?.projects ?? []),
    [stored],
  );
  const [view, setView] = useState<{
    id?: string;
    entry?: string;
    restore: () => void;
    from?: "topic";
  }>();
  useLayoutEffect(() => {
    if (!view) return;
    function back(event: PopStateEvent) {
      if (event.state?.[browserHistoryEntryKey] !== view?.entry) return;
      setView(undefined);
      view?.restore();
    }
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [view]);
  function open(id?: string, from?: "topic") {
    const entry = history.state?.[browserHistoryEntryKey];
    setView({ id, entry, restore: pushView(), from });
    window.scrollTo(0, 0);
  }
  function close() {
    // Ein offener Besuch sitzt immer auf einem neueren Eintrag als dem, zu dem
    // er zurückkehrt. Erreicht der Rückweg seinen Zieleintrag, ist der Besuch
    // bereits geschlossen; ein weiteres history.back() würde die App verlassen.
    if (view && history.state?.[browserHistoryEntryKey] !== view.entry)
      history.back();
  }
  return {
    ...overview,
    open,
    isOpen: !!view,
    close,
    renderProjects: (props: ViewProps) =>
      view && (
        <Projects
          {...props}
          {...overview}
          stored={stored}
          setStored={setStored}
          initialId={view.id}
          from={view.from}
          closeVisit={close}
        />
      ),
  };
}
function Projects({
  initialId,
  stored,
  setStored,
  implementedGoals,
  forGoal,
  goals,
  manual,
  goalFilter,
  goalFilterControls,
  matchingGoals,
  renderTopic,
  from,
  closeVisit,
}: Props &
  ReturnType<typeof implementedIn> & {
    initialId?: string;
    stored: ReturnType<typeof loadProjects>;
    setStored: (stored: ReturnType<typeof saveProjects>) => void;
  }) {
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(initialId);
  const [editing, setEditing] = useState<string>();
  const [topic, setTopic] = useState<{
    id: string;
    subtopicId: string;
    request: number;
  }>();
  const origin = useRef<() => void>(() => {});
  const visitEntry = useRef<string | undefined>(undefined);
  const topicReturn = from === "topic" && (
    <button
      className="return-project return-entry"
      onClick={closeVisit}
      type="button"
    >
      ← Zurück zum Thema
    </button>
  );
  // Der Eintrag des Themenbesuchs entsteht in `open` über `pushView` und trägt
  // deshalb immer ein Kennzeichen; ohne Besuch ist er unbestimmt.
  function backTo(entry: string | undefined) {
    if (history.state?.[browserHistoryEntryKey] !== entry) history.back();
  }
  useLayoutEffect(() => {
    if (!topic) return;
    function restore(event: PopStateEvent) {
      if (event.state?.[browserHistoryEntryKey] !== visitEntry.current) return;
      setTopic(undefined);
      origin.current();
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [topic]);
  if (!stored)
    return (
      <>
        {topicReturn}
        <p role="alert">
          Projekte konnten nicht gelesen werden. Die gespeicherten Daten bleiben
          unverändert. Bitte prüfe den Browserspeicher und lade die Seite neu.
        </p>
      </>
    );
  const { projects, raw } = stored;
  const current = projects.find((p) => p.id === selected);
  const used = new Set([...implementedGoals, ...manual].map(key));
  function open(goal: Goal) {
    visitEntry.current = history.state?.[browserHistoryEntryKey];
    origin.current = pushView();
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
          <button
            className="return-project"
            onClick={() => backTo(visitEntry.current)}
            type="button"
          >
            ← Zurück zum Projekt
          </button>
          {renderTopic(topic, (id) => {
            if (id !== selected) {
              origin.current = () =>
                requestAnimationFrame(() => window.scrollTo(0, 0));
              setSelected(id);
              setError("");
            }
            backTo(visitEntry.current);
          })}
        </>
      )}
      <div className="project-content" hidden={!!topic}>
        {topicReturn}
        {error && (
          <div className="project-error" role="alert">
            {error}
          </div>
        )}
        {current ? (
          <GoalList
            key={current.id}
            {...{
              goals,
              used,
              forGoal,
              save,
              open,
              goalFilter,
              goalFilterControls,
              matchingGoals,
            }}
            project={current}
            back={() => {
              setSelected(undefined);
              setError("");
              window.scrollTo(0, 0);
            }}
          />
        ) : (
          <section
            className="project-index"
            role="region"
            aria-label="Projekte"
          >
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
