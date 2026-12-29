import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { assignment, key, orderedGoals, summary } from "./planning";
import type { Goal, GoalSearch, Project, ProjectLink } from "./planning";

function useMatches(createSearch: GoalSearch, query: string) {
  const [client] = useState(() => createSearch());
  const [result, setResult] = useState<{
    query: string;
    goals: readonly Goal[];
    failed: boolean;
  }>();
  useEffect(() => () => client.dispose(), [client]);
  useEffect(() => {
    if (!query) {
      setResult(undefined);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      client
        .search(query, controller.signal)
        .then((goals) => {
          if (!controller.signal.aborted)
            setResult({ query, goals, failed: false });
        })
        .catch(() => {
          if (!controller.signal.aborted)
            setResult({ query, goals: [], failed: true });
        });
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [client, query]);
  if (!query) return null;
  const current = result?.query === query ? result : null;
  const goals = [
    ...new Set([...client.literal(query), ...(current?.goals ?? [])]),
  ];
  return {
    goals,
    status: !current
      ? "Lokale KI sucht …"
      : current.failed
        ? "Lokale KI nicht verfügbar. Nur Texttreffer."
        : "Lokale KI",
  };
}

type Props = {
  project: Project;
  goals: readonly Goal[];
  used: ReadonlySet<string>;
  forGoal: (goal: Goal) => readonly ProjectLink[];
  save: (project: Project) => void;
  back: () => void;
  open: (goal: Goal) => void;
  createSearch: GoalSearch;
};
export function GoalList(props: Props) {
  const { project, goals } = props;
  const [selecting, setSelecting] = useState(
    () => !goals.some((g) => assignment(project, g)),
  );
  return (
    <ListSession
      key={String(selecting)}
      {...props}
      selecting={selecting}
      switchView={() => {
        setSelecting(!selecting);
        window.scrollTo(0, 0);
      }}
    />
  );
}
function ListSession({
  project,
  goals,
  forGoal,
  used,
  createSearch,
  save,
  open,
  back,
  selecting,
  switchView,
}: Props & { selecting: boolean; switchView: () => void }) {
  const [detail, setDetail] = useState<Goal>();
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  // Freeze membership and order until the user deliberately changes the view.
  const [initial] = useState(() => {
    const excluded = new Set(
      goals
        .filter((g) => used.has(key(g)) || assignment(project, g))
        .map((g) => g.rank),
    );
    const plan = goals
      .filter((g) => assignment(project, g))
      .sort(
        (a, b) =>
          Number(assignment(project, a)?.implemented) -
          Number(assignment(project, b)?.implemented),
      );
    return {
      plan,
      order: orderedGoals(goals, excluded),
      count: Math.min(6, goals.length - excluded.size),
    };
  });
  const [filterSnapshot, setFilterSnapshot] = useState(used);
  const matches = useMatches(createSearch, query.trim());
  const visible = (matches?.goals ?? initial.order).filter(
    (g) =>
      filter === "all" || filterSnapshot.has(key(g)) === (filter === "used"),
  );
  const split = !matches && filter === "all" ? initial.count : 0;
  function close() {
    setDetail(undefined);
    trigger.current?.focus({ preventScroll: true });
  }
  function toggle(goal: Goal, field: "planned" | "implemented") {
    const { topicId, subtopicId } = goal;
    const a = assignment(project, goal) ?? {
      topicId,
      subtopicId,
      planned: false,
      implemented: false,
    };
    const next = { ...a, [field]: !a[field] };
    const assignments = project.assignments.filter((item) => item !== a);
    if (next.planned || next.implemented) assignments.push(next);
    save({ ...project, assignments });
  }
  function group(title: string, items: readonly Goal[], first = false) {
    if (!items.length) return null;
    return (
      <div key={title}>
        <div className={first ? "group first" : "group"}>
          {title} · {items.length}
        </div>
        {items.map((g) => {
          return (
            <GoalRow
              key={key(g)}
              goal={g}
              active={detail === g}
              project={project}
              projects={filter === "used" ? forGoal(g) : undefined}
              toggle={toggle}
              showInfo={(button) => {
                trigger.current = button;
                setDetail(detail === g ? undefined : g);
              }}
            />
          );
        })}
      </div>
    );
  }
  return (
    <section
      className="layout"
      onKeyDown={(e) => {
        if (e.key === "Escape" && detail) close();
      }}
    >
      <aside>
        <button className="back" aria-label="Projekte anzeigen" onClick={back}>
          ← Projekte
        </button>
        <h2>{project.name}</h2>
        <span className="counts">{summary(project, goals)}</span>
        <button className="plan" onClick={switchView}>
          {selecting ? "Meine Planung" : "Praxisziele auswählen"}
        </button>
        {detail && <GoalDetails detail={detail} close={close} open={open} />}
      </aside>
      <div className="goals">
        {selecting && (
          <div className="tools">
            <div className="search">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="7" />
                <path d="M15 15l6 6" />
              </svg>
              <input
                aria-label="Mit lokaler KI suchen"
                placeholder="Mit lokaler KI suchen"
                maxLength={2000}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDetail(undefined);
                }}
              />
              {query && (
                <button
                  className="clear"
                  aria-label="Suche löschen"
                  onClick={() => {
                    setQuery("");
                    setDetail(undefined);
                  }}
                >
                  ×
                </button>
              )}
            </div>
            <select
              aria-label="Anwendung"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setFilterSnapshot(used);
                setDetail(undefined);
              }}
            >
              <option value="all">Alle Praxisziele ({goals.length})</option>
              <option value="new">Noch nie angewendet</option>
              <option value="used">Bereits angewendet</option>
            </select>
          </div>
        )}
        {matches && <small role="status">{matches.status}</small>}
        {selecting &&
          !matches &&
          filter === "all" &&
          !split &&
          (goals.every((g) => used.has(key(g))) ? (
            <p>
              Glückwunsch! Du hast alle Praxisziele angewendet.{" "}
              <button
                className="topic"
                onClick={() => {
                  setFilterSnapshot(used);
                  setFilter("used");
                }}
              >
                Bereits angewendet
              </button>
            </p>
          ) : (
            <p>
              Alle übrigen Ziele sind eingeplant.{" "}
              <button className="topic" onClick={switchView}>
                Zur Planung
              </button>
            </p>
          ))}
        <div className="head">
          <span className="title">Praxisziel</span>
          <span />
          <span className="p">Vorgesehen</span>
          <span className="u">Umgesetzt</span>
        </div>
        {selecting ? (
          <>
            {group("Für dich vorgeschlagen", visible.slice(0, split), true)}
            {group(
              matches
                ? "Treffer"
                : split
                  ? "Weitere Praxisziele"
                  : "Praxisziele",
              visible.slice(split),
              !split,
            )}
            {!visible.length && <p>Keine passenden Praxisziele.</p>}
          </>
        ) : (
          group("Meine Planung", initial.plan, true)
        )}
      </div>
    </section>
  );
}

function GoalRow({
  goal: g,
  active,
  project,
  projects,
  toggle,
  showInfo,
}: {
  goal: Goal;
  active: boolean;
  project: Project;
  projects?: readonly ProjectLink[];
  toggle: (g: Goal, field: "planned" | "implemented") => void;
  showInfo: (button: HTMLButtonElement) => void;
}) {
  const a = assignment(project, g);

  const checked = (field: "planned" | "implemented", label: string) => (
    <label className={field === "planned" ? "p" : "u"}>
      <input
        type="checkbox"
        aria-label={label + ": " + g.text}
        checked={a?.[field] ?? false}
        onChange={() => toggle(g, field)}
      />
    </label>
  );
  return (
    <div className={active ? "row active" : "row"}>
      <span className="title">
        {g.text}
        {!!projects?.length && (
          <small>Umgesetzt in {projects.map((p) => p.name).join(", ")}</small>
        )}
      </span>
      <button
        className="info"
        aria-expanded={active}
        aria-label={"Info: " + g.text}
        onClick={(e) => showInfo(e.currentTarget)}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="8.5" />
          <path d="M10 9v5M10 5.5v1.7" strokeWidth="2" />
        </svg>
      </button>
      {checked("planned", "Vorgesehen")}
      {checked("implemented", "Umgesetzt")}
    </div>
  );
}
function GoalDetails({
  detail,
  open,
  close,
}: {
  detail: Goal;
  open: Props["open"];
  close: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollTo(0, 0);
  }, [detail]);
  return (
    <div
      className="detail"
      ref={ref}
      tabIndex={-1}
      role="region"
      aria-label="Kurzinfo"
    >
      <button className="close" aria-label="Kurzinfo schließen" onClick={close}>
        ×
      </button>
      <h3>{detail.topic}</h3>
      <blockquote>„{detail.anchor}“</blockquote>
      <p>{detail.overview}</p>
      <button className="topic" onClick={() => open(detail)}>
        Zum Thema →
      </button>
    </div>
  );
}
