import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { assignment, goalView, key, orderedGoals, summary } from "./planning";
import type { Goal, Project, ProjectLink } from "./planning";
import type {
  GoalFilterControls,
  GoalFilterCriterion,
  GoalFilterStore,
  MatchingGoals,
} from "../../shared/goalFilter";
import type { ReactNode } from "react";

const applications = [
  { value: "all", label: "Alle Praxisziele" },
  { value: "new", label: "Noch nie angewendet" },
  { value: "used", label: "Bereits angewendet" },
];

type Props = {
  project: Project;
  goals: readonly Goal[];
  used: ReadonlySet<string>;
  forGoal: (goal: Goal) => readonly ProjectLink[];
  save: (project: Project) => void;
  back: () => void;
  open: (goal: Goal) => void;
  /** Wirkungsbereich der Projekte; getrennt vom Wirkungsbereich der Themen. */
  goalFilter: GoalFilterStore;
  goalFilterControls: GoalFilterControls;
  matchingGoals: MatchingGoals;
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
  used,
  forGoal,
  goalFilter,
  goalFilterControls,
  matchingGoals,
  save,
  open,
  back,
  selecting,
  switchView,
}: Props & { selecting: boolean; switchView: () => void }) {
  const Controls = goalFilterControls;
  const instance = useId();
  const state = useSyncExternalStore(
    goalFilter.subscribe,
    goalFilter.getSnapshot,
  );
  // Projekte hinterlassen keine gemeinsame Spur: nur die Besuch-Aktionen.
  const actions = goalFilter.visit;
  const [application, setApplication] = useState("all");
  const [applicationSnapshot, setApplicationSnapshot] = useState(used);
  const [applicationOpen, setApplicationOpen] = useState(false);
  const applicationId = instance + "application";
  const applicationArea = useRef<HTMLDivElement | null>(null);
  const applicationTrigger = useRef<HTMLButtonElement | null>(null);
  // Kurzinfo hängt an einer Zielkennung und an der Treffermenge, die sie öffnet.
  const [detail, setDetail] = useState<{ goal: string; criteria: string }>();
  const trigger = useRef<HTMLButtonElement | null>(null);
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
  useEffect(() => {
    if (!applicationOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !applicationArea.current?.contains(event.target)
      )
        setApplicationOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [applicationOpen]);
  const criteria = [
    state.quickFilter,
    state.focus.join(","),
    state.search.query,
    state.search.status === "ready"
      ? state.search.ids.join(",")
      : state.search.status,
    application,
  ].join("|");
  const criteriaActive =
    !!state.quickFilter ||
    !!state.focus.length ||
    !!state.search.query ||
    application !== "all";
  const candidates = initial.order.filter(
    (g) =>
      application === "all" ||
      applicationSnapshot.has(key(g)) === (application === "used"),
  );
  const byKey = new Map(candidates.map((g) => [key(g), g]));
  const matched = matchingGoals(candidates.map(goalView), {
    selection: state.focus,
    quickFilter: state.quickFilter,
    aiState: state.search,
  }).flatMap((view) => byKey.get(view.id) ?? []);
  const matchedKeys = new Set(matched.map(key));
  const forced = criteriaActive
    ? initial.order.filter(
        (g) => assignment(project, g) && !matchedKeys.has(key(g)),
      )
    : [];
  const shown = detail?.criteria === criteria ? detail.goal : undefined;
  const split = !criteriaActive ? initial.count : 0;
  function close() {
    setDetail(undefined);
    trigger.current?.focus({ preventScroll: true });
  }
  function chooseApplication(value: string) {
    setApplication(value);
    setApplicationSnapshot(used);
    setApplicationOpen(false);
    setDetail(undefined);
    applicationTrigger.current?.focus({ preventScroll: true });
  }
  function clearAll() {
    actions.reset();
    chooseApplication("all");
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
  function showInfo(goal: Goal, button: HTMLButtonElement) {
    trigger.current = button;
    setDetail(shown === key(goal) ? undefined : { goal: key(goal), criteria });
  }
  function group(title: string, items: readonly Goal[], first = false) {
    if (!items.length) return null;
    return (
      <div key={title}>
        <div className={first ? "group first" : "group"}>
          {title} · {items.length}
        </div>
        {items.map((g) => (
          <GoalCard
            key={key(g)}
            goal={g}
            project={project}
            active={shown === key(g)}
            projects={forGoal(g)}
            toggle={toggle}
            showInfo={showInfo}
            detail={
              shown === key(g) ? (
                <GoalDetails detail={g} close={close} open={open} />
              ) : undefined
            }
          />
        ))}
      </div>
    );
  }
  const applicationChip: GoalFilterCriterion[] =
    application === "all"
      ? []
      : [
          {
            label: "Anwendung: " + applicationLabel(application),
            clear: () => chooseApplication("all"),
          },
        ];
  return (
    <section
      className="project-goals"
      onKeyDown={(e) => {
        if (e.key === "Escape" && shown) close();
      }}
    >
      <header className="project-head">
        <button
          className="back"
          aria-label="Projekte anzeigen"
          onClick={back}
          type="button"
        >
          ← Projekte
        </button>
        <h2>{project.name}</h2>
        <time dateTime={project.start}>
          {project.start.split("-").reverse().join(".")}
        </time>
        <span className="counts">{summary(project, goals)}</span>
        <button className="plan" onClick={switchView} type="button">
          {selecting ? "Meine Planung" : "Praxisziele auswählen"}
        </button>
      </header>
      {selecting && (
        <Controls
          store={goalFilter}
          temporary
          counter={
            criteriaActive
              ? `${matched.length} von ${goals.length} Praxiszielen passen`
              : `${goals.length} Praxisziele`
          }
          itemWord="Praxisziele"
          usable="Schwerpunkte"
          extra={applicationChip}
          reset={clearAll}
          buttons={
            <div className="goal-filter-area" ref={applicationArea}>
              <button
                type="button"
                className="goal-filter-button"
                data-goalfilter="application-trigger"
                ref={applicationTrigger}
                aria-expanded={applicationOpen}
                aria-controls={applicationId}
                onClick={() => setApplicationOpen(!applicationOpen)}
              >
                Anwendung{" "}
                <span aria-hidden="true">{applicationOpen ? "▴" : "▾"}</span>
              </button>
              {applicationOpen && (
                <section
                  className="learning-path-picker"
                  data-goalfilter="application-picker"
                  id={applicationId}
                  onKeyDown={(e) => {
                    if (e.key !== "Escape") return;
                    e.preventDefault();
                    e.stopPropagation();
                    setApplicationOpen(false);
                  }}
                >
                  <div className="learning-path-picker-heading">
                    <h3>Anwendung</h3>
                  </div>
                  <fieldset aria-label="Anwendung auswählen">
                    {applications.map((option) => (
                      <label key={option.value}>
                        <input
                          type="radio"
                          name={applicationId}
                          checked={application === option.value}
                          onChange={() => chooseApplication(option.value)}
                        />
                        {option.label}
                      </label>
                    ))}
                  </fieldset>
                </section>
              )}
            </div>
          }
        />
      )}
      {!selecting && group("Meine Planung", initial.plan, true)}
      {!selecting &&
        !initial.plan.length &&
        "Kein Praxisziel ist diesem Projekt zugeordnet."}
      {selecting && criteriaActive && (
        <>
          {group("Für dieses Projekt vorgesehen", forced, true)}
          {group("Treffer", matched, !forced.length)}
        </>
      )}
      {selecting && !criteriaActive && (
        <>
          {group("Für dich vorgeschlagen", matched.slice(0, split), true)}
          {group(
            split ? "Weitere Praxisziele" : "Praxisziele",
            matched.slice(split),
          )}
        </>
      )}
      {selecting && !matched.length && !forced.length && (
        <div className="goal-empty">
          <p>Keine passenden Praxisziele.</p>
          <button type="button" onClick={clearAll}>
            Alle Filter aufheben
          </button>
        </div>
      )}
      {selecting &&
        !criteriaActive &&
        !split &&
        (goals.every((g) => used.has(key(g))) ? (
          <p>
            Glückwunsch! Du hast alle Praxisziele angewendet.{" "}
            <button className="topic" onClick={() => chooseApplication("used")}>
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
    </section>
  );
}

function applicationLabel(value: string) {
  return applications.find((option) => option.value === value)?.label ?? value;
}

function GoalCard({
  goal: g,
  project,
  active,
  projects,
  toggle,
  showInfo,
  detail,
}: {
  goal: Goal;
  project: Project;
  active: boolean;
  projects: readonly ProjectLink[];
  toggle: (g: Goal, field: "planned" | "implemented") => void;
  showInfo: (g: Goal, button: HTMLButtonElement) => void;
  detail?: ReactNode;
}) {
  const a = assignment(project, g);
  return (
    <article className={active ? "goal-card active" : "goal-card"}>
      <div className="goal-card-body">
        <p className="goal-text">{g.text}</p>
        <p className="goal-topic">{g.topic}</p>
        {!!projects.length && (
          <p className="goal-used">
            Umgesetzt in {projects.map((p) => p.name).join(", ")}
          </p>
        )}
      </div>
      <div className="goal-card-actions">
        {!!a && (
          <span className="goal-state">
            {a.implemented ? "umgesetzt" : "vorgesehen"}
          </span>
        )}
        <label className="goal-switch">
          <input
            type="checkbox"
            aria-label={"Vorgesehen: " + g.text}
            checked={a?.planned ?? false}
            onChange={() => toggle(g, "planned")}
          />
          <span>Vorgesehen</span>
        </label>
        <label className="goal-switch">
          <input
            type="checkbox"
            aria-label={"Umgesetzt: " + g.text}
            checked={a?.implemented ?? false}
            onChange={() => toggle(g, "implemented")}
          />
          <span>Umgesetzt</span>
        </label>
        <button
          type="button"
          className="info"
          aria-expanded={active}
          aria-label={"Info: " + g.text}
          onClick={(e) => showInfo(g, e.currentTarget)}
        >
          Kurzinfo
        </button>
      </div>
      {detail}
    </article>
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
