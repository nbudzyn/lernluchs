import {
  useCallback,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AiSearchPicker } from "./AiSearchPicker";
import { FocusChoices } from "./FocusChoices";
import { focusLabels } from "./focusFilter";
import type {
  GoalFilterControlsProps,
  SearchState,
} from "../../shared/goalFilter";
import "./GoalFilter.css";

/** Gemeinsame Statuszeile der KI-Suche; die Suche selbst liegt im Wirkungsbereich. */
export function GoalFilterSearchStatus({
  search,
  itemWord,
  usable,
  abort,
  retry,
}: {
  search: SearchState;
  /** Worauf die Suche sucht, zum Beispiel „Themen“ oder „Praxisziele“. */
  itemWord: string;
  /** Was trotz Fehler bedienbar bleibt, zum Beispiel „Lernpfade“. */
  usable: string;
  abort: () => void;
  retry: () => void;
}) {
  if (search.status === "loading")
    return (
      <div className="ai-search-status" role="status">
        <span className="ai-search-spinner" aria-hidden="true" />
        <span>
          {search.phase === "loading"
            ? "Lokale KI wird geladen. Beim ersten Mal kann das länger dauern."
            : `KI sucht passende ${itemWord} …`}
        </span>
        <button type="button" onClick={abort}>
          Abbrechen
        </button>
      </div>
    );
  if (search.status !== "error") return null;
  return (
    <div className="ai-search-status" role="alert">
      <span>
        Die lokale KI-Suche ist auf diesem Gerät gerade nicht verfügbar oder hat
        zu lange gedauert. Schnellfilter und {usable} bleiben nutzbar.
      </span>
      <button type="button" onClick={retry}>
        Erneut versuchen
      </button>
      <p className="ai-search-error-details">
        <strong>Fehlerdetails:</strong> {search.details}
      </p>
    </div>
  );
}

/** Kriterium eines Aufrufers als entfernbarer Chip. */
export type GoalFilterCriterion = { label: string; clear: () => void };

/**
 * Filterbedienung mit Chip-Leiste: ein Kriterium pro Chip, jeder Chip einzeln
 * abschaltbar. Die Treffer berechnet der Aufrufer selbst.
 */
export function GoalFilterControls({
  store,
  temporary = false,
  counter,
  itemWord,
  usable,
  buttons,
  extra = [],
  reset,
}: GoalFilterControlsProps) {
  const instance = useId();
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const actions = temporary ? store.visit : store.stored;
  const aiTrigger = useRef<HTMLButtonElement>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [focusOpen, setFocusOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const aiId = instance + "ai";
  const focusId = instance + "focus";
  const quickFilterId = instance + "quick";
  const closeAi = useCallback(
    (query: string, restoreFocus = true) => {
      setAiOpen(false);
      if (
        query.trim() !== state.search.query ||
        state.search.status === "error"
      )
        actions.applySearch(query);
      if (restoreFocus) aiTrigger.current?.focus({ preventScroll: true });
    },
    [actions, state.search],
  );
  const chips: GoalFilterCriterion[] = [
    ...(state.quickFilter
      ? [
          {
            label: "Schnellfilter: " + state.quickFilter,
            clear: () => actions.setQuickFilter(""),
          },
        ]
      : []),
    ...state.focus.map((focus) => ({
      label: "Schwerpunkt: " + focusLabels[focus],
      clear: () =>
        actions.setFocus(state.focus.filter((value) => value !== focus)),
    })),
    ...(state.search.query
      ? [
          {
            label: "Suche mit KI: " + state.search.query,
            clear: actions.clearSearch,
          },
        ]
      : []),
    ...extra,
  ];
  return (
    <div
      className="goal-filter"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (aiOpen || focusOpen) event.preventDefault();
        if (focusOpen) setFocusOpen(false);
        if (aiOpen) closeAi(draft);
      }}
    >
      <div className="goal-filter-row">
        <div className="goal-filter-field">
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
            id={quickFilterId}
            type="text"
            aria-label="Schnellfilter"
            placeholder="Schnellfilter"
            autoComplete="off"
            value={state.quickFilter}
            onChange={(event) => actions.setQuickFilter(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && state.quickFilter) {
                event.preventDefault();
                event.stopPropagation();
                actions.setQuickFilter("");
              }
            }}
          />
          {!!state.quickFilter && (
            <button
              type="button"
              className="goal-filter-clear"
              aria-label="Schnellfilter löschen"
              onClick={() => actions.setQuickFilter("")}
            >
              ×
            </button>
          )}
        </div>
        <button
          type="button"
          className="goal-filter-button"
          data-goalfilter="focus-trigger"
          aria-expanded={focusOpen}
          aria-controls={focusId}
          onClick={() => {
            if (aiOpen) closeAi(draft, false);
            setFocusOpen(!focusOpen);
          }}
        >
          Schwerpunkte
          {!!state.focus.length && (
            <strong className="focus-badge" aria-hidden="true">
              {state.focus.length}
            </strong>
          )}
          <span aria-hidden="true">{focusOpen ? "▴" : "▾"}</span>
        </button>
        <button
          type="button"
          className="goal-filter-button"
          data-goalfilter="ai-search-trigger"
          ref={aiTrigger}
          aria-expanded={aiOpen}
          aria-controls={aiId}
          onClick={() => {
            if (aiOpen) closeAi(draft);
            else {
              setFocusOpen(false);
              setDraft(state.search.query);
              setAiOpen(true);
            }
          }}
        >
          Suche mit KI <span aria-hidden="true">{aiOpen ? "▴" : "▾"}</span>
        </button>
        {buttons}
      </div>
      <div className="goal-filter-chips">
        <p className="goal-filter-count" aria-live="polite">
          {counter}
        </p>
        {chips.map((chip) => (
          <span className="goal-filter-chip" key={chip.label}>
            {chip.label}
            <button
              type="button"
              aria-label={chip.label + " entfernen"}
              onClick={chip.clear}
            >
              ×
            </button>
          </span>
        ))}
        {!!chips.length && (
          <button type="button" onClick={reset ?? actions.reset}>
            Alle Filter aufheben
          </button>
        )}
      </div>
      {focusOpen && (
        <section
          className="learning-path-picker"
          data-goalfilter="focus-picker"
          id={focusId}
        >
          <FocusChoices selection={state.focus} change={actions.setFocus} />
        </section>
      )}
      {aiOpen && (
        <AiSearchPicker
          id={aiId}
          draft={draft}
          onDraftChange={setDraft}
          trigger={aiTrigger}
          onApply={closeAi}
        />
      )}
      <GoalFilterSearchStatus
        search={state.search}
        itemWord={itemWord}
        usable={usable}
        abort={actions.clearSearch}
        retry={() => actions.applySearch(state.search.query)}
      />
      {state.focusNotSaved && (
        <p role="status">
          Die Schwerpunktwahl konnte nicht gespeichert werden und gilt nur für
          diesen Besuch.
        </p>
      )}
    </div>
  );
}
