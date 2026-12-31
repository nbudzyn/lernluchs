import { matchingTopics } from "./matchingTopics";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { pathsForFilter } from "./pathFilter";
import { AiSearchPicker } from "./AiSearchPicker";
import { FocusChoices } from "./FocusChoices";
import { createGoalFilterStore } from "./goalFilterStore";
import { focusLabels, focuses } from "./focusFilter";
import type { GoalFilterStore, UseGoalFilter } from "../../shared/goalFilter";
import "./GoalFilter.css";

export const useGoalFilter: UseGoalFilter = ({
  items,
  paths,
  store,
  temporaryFilters = false,
  createClient,
  onSelectPath,
  onClear,
}) => {
  const instance = useId();
  const [ownStore] = useState(() =>
    createGoalFilterStore({ paths, createClient, persistence: "stored" }),
  );
  // Ohne Vorgabe gehört der Wirkungsbereich dieser Ansicht, sonst dem Erzeuger.
  const scope: GoalFilterStore = store ?? ownStore;
  const state = useSyncExternalStore(scope.subscribe, scope.getSnapshot);
  const actions = temporaryFilters ? scope.visit : scope.stored;
  const selection = state.paths;
  const description = state.focus.map((value) => focusLabels[value]).join(", ");
  const focusActive =
    state.focus.length > 0 && state.focus.length < focuses.length;
  const aiTrigger = useRef<HTMLButtonElement>(null);
  const aiPickerId = instance + "ai-picker";
  const pathPickerId = instance + "path-picker";
  const [aiPickerOpen, setAiPickerOpen] = useState(false);
  const [aiDraft, setAiDraft] = useState("");
  function applyAiSearch(query: string, restoreFocus = true) {
    setAiPickerOpen(false);
    if (query.trim() !== state.search.query || state.search.status === "error")
      actions.applySearch(query);
    if (restoreFocus) aiTrigger.current?.focus({ preventScroll: true });
  }
  const [pathPickerOpen, setPathPickerOpen] = useState(false);
  const filterControlsRef = useRef<HTMLDivElement>(null);
  const pathPickerTriggerRef = useRef<HTMLButtonElement>(null);
  const pathPickerRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!pathPickerOpen) return;
    const fitPicker = () => {
      const picker = pathPickerRef.current;
      if (!picker) return;
      const available =
        window.innerHeight - picker.getBoundingClientRect().top - 12;
      picker.style.maxHeight = `${Math.max(96, Math.min(544, available))}px`;
    };
    fitPicker();
    window.addEventListener("resize", fitPicker);
    window.addEventListener("scroll", fitPicker, { passive: true });
    return () => {
      window.removeEventListener("resize", fitPicker);
      window.removeEventListener("scroll", fitPicker);
    };
  }, [pathPickerOpen, selection, state.quickFilter]);
  const closePathPicker = useCallback((restoreFocus: boolean) => {
    setPathPickerOpen(false);
    if (restoreFocus) {
      pathPickerTriggerRef.current?.focus({ preventScroll: true });
    }
  }, []);
  useEffect(() => {
    if (!pathPickerOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !filterControlsRef.current?.contains(event.target)
      ) {
        closePathPicker(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [pathPickerOpen, closePathPicker]);
  // Lexikografisch nach der vollständigen Themenfolge; kürzere Präfixe zuerst.
  // Einmal pro Katalogbestand, gemeinsam für Auswahl und Zusammenfassung.
  const orderedPaths = useMemo(() => {
    const itemIndex = new Map(items.map((item, index) => [item.id, index]));
    return [...paths].sort((first, second) => {
      for (
        let index = 0;
        index < Math.min(first.topicIds.length, second.topicIds.length);
        index += 1
      ) {
        const a = itemIndex.get(first.topicIds[index]) ?? Infinity;
        const b = itemIndex.get(second.topicIds[index]) ?? Infinity;
        if (a !== b) return a - b;
      }
      return first.topicIds.length - second.topicIds.length;
    });
  }, [items, paths]);
  const activePaths = pathsForFilter(selection, paths);
  const pathFilterActive =
    activePaths.length > 0 &&
    !(selection?.kind === "paths" && activePaths.length === paths.length);
  const sortedPaths = pathFilterActive
    ? orderedPaths.filter((path) => activePaths.includes(path))
    : [];
  const visibleItems = matchingTopics(items, {
    paths: sortedPaths,
    selection: focusActive ? state.focus : [],
    quickFilter: state.quickFilter,
    aiState: state.search,
  });
  const toggleTopic = useCallback(
    (id: string) => {
      actions.setPaths(
        selection?.kind === "topic" && selection.id === id
          ? null
          : { kind: "topic", id },
      );
    },
    [actions, selection],
  );

  function selectPath(index: number) {
    if (selection?.kind === "path" && selection.index === index) return;
    onSelectPath();
    actions.setPaths({ kind: "path", index });
  }

  function toggleSelectedPath(index: number) {
    const indices = activePaths.map((path) => paths.indexOf(path));
    const next = indices.includes(index)
      ? indices.filter((current) => current !== index)
      : [...indices, index];

    actions.setPaths(next.length ? { kind: "paths", indices: next } : null);
  }

  function resetPathFilter() {
    actions.setPaths(null);
  }

  const reset = useCallback(() => {
    actions.reset();
    setPathPickerOpen(false);
    setAiPickerOpen(false);
  }, [actions]);
  function clearFilter() {
    onClear(visibleItems[0]?.id);
    reset();
  }
  const controls = (
    <>
      {state.focusNotSaved && (
        <p role="status">
          Die Schwerpunktwahl konnte nicht gespeichert werden und gilt nur für
          diesen Besuch.
        </p>
      )}
      {state.pathsNotSaved && (
        <p role="status">
          Diese Lernpfadauswahl gilt für diesen Besuch. Dein Browser konnte die
          Lernpfadauswahl nicht speichern.
        </p>
      )}
      <div
        className="topic-quick-filter"
        ref={filterControlsRef}
        onKeyDown={(event) => {
          if (event.key === "Escape" && pathPickerOpen) {
            event.preventDefault();
            closePathPicker(true);
          }
        }}
      >
        <div className="topic-filter-labels">
          <label htmlFor={instance + "quick-filter"}>Schnellfilter</label>
          <div className="topic-filter-links">
            <button
              type="button"
              className="learning-path-picker-trigger"
              data-goalfilter="ai-search-trigger"
              ref={aiTrigger}
              aria-expanded={aiPickerOpen}
              aria-controls={aiPickerId}
              onClick={() => {
                if (aiPickerOpen) applyAiSearch(aiDraft);
                else {
                  closePathPicker(false);
                  setAiDraft(state.search.query);
                  setAiPickerOpen(true);
                }
              }}
            >
              Suche mit KI{" "}
              <span aria-hidden="true">{aiPickerOpen ? "▴" : "▾"}</span>
            </button>
            {paths.length > 0 && (
              <button
                type="button"
                className="learning-path-picker-trigger"
                data-goalfilter="learning-path-trigger"
                ref={pathPickerTriggerRef}
                title={description || undefined}
                aria-description={description || undefined}
                aria-expanded={pathPickerOpen}
                aria-controls={pathPickerId}
                onClick={() => {
                  if (aiPickerOpen) applyAiSearch(aiDraft, false);
                  if (pathPickerOpen) closePathPicker(true);
                  else setPathPickerOpen(true);
                }}
              >
                Filter{" "}
                {state.focus.length > 0 && (
                  <strong className="focus-badge" aria-hidden="true">
                    {state.focus.length}
                  </strong>
                )}
                <span aria-hidden="true">{pathPickerOpen ? "▴" : "▾"}</span>
              </button>
            )}
          </div>
        </div>
        <input
          id={instance + "quick-filter"}
          type="text"
          value={state.quickFilter}
          onChange={(event) => actions.setQuickFilter(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Escape" &&
              state.quickFilter &&
              !pathPickerOpen
            ) {
              event.preventDefault();
              actions.setQuickFilter("");
            }
          }}
        />
        {!state.quickFilter &&
          state.focus.length > 0 &&
          !pathFilterActive &&
          !state.search.query && (
            <button
              className="focus-clear"
              type="button"
              aria-label="Filter aufheben"
              title="Filter aufheben"
              onClick={clearFilter}
            >
              ×
            </button>
          )}
        {state.quickFilter && !pathFilterActive && !state.search.query && (
          <button type="button" onClick={clearFilter}>
            Filter aufheben
          </button>
        )}
        {aiPickerOpen && (
          <AiSearchPicker
            id={aiPickerId}
            draft={aiDraft}
            onDraftChange={setAiDraft}
            trigger={aiTrigger}
            onApply={applyAiSearch}
          />
        )}
        {pathPickerOpen && (
          <section
            className="learning-path-picker"
            data-goalfilter="learning-path-picker"
            id={pathPickerId}
            ref={pathPickerRef}
          >
            <FocusChoices selection={state.focus} change={actions.setFocus} />
            <div className="learning-path-picker-header">
              <div className="learning-path-picker-heading">
                <h3>Lernpfade</h3>
                <div className="learning-path-picker-actions">
                  <button
                    type="button"
                    aria-label="Lernpfade zurücksetzen"
                    onClick={resetPathFilter}
                  >
                    Zurücksetzen
                  </button>
                  <button type="button" onClick={() => closePathPicker(true)}>
                    Schließen
                  </button>
                </div>
              </div>
              <p className="learning-path-picker-count" aria-live="polite">
                {activePaths.length} / {paths.length} Lernpfade (
                {visibleItems.length === items.length
                  ? "alle Themen"
                  : `${visibleItems.length} / ${items.length} Themen`}
                )
              </p>
            </div>
            <fieldset aria-label="Lernpfade auswählen">
              {orderedPaths.map((path) => (
                <label key={paths.indexOf(path)}>
                  <input
                    type="checkbox"
                    checked={activePaths.includes(path)}
                    onChange={() => toggleSelectedPath(paths.indexOf(path))}
                  />
                  <span>{path.name}</span>
                </label>
              ))}
            </fieldset>
          </section>
        )}
      </div>
      {(pathFilterActive || state.search.query) && (
        <section
          className="path-filter-summary"
          aria-label={pathFilterActive ? "Aktive Lernpfade" : "KI-Filter"}
        >
          <div className="path-filter-heading">
            <div>
              <p className="path-filter-label">Gefiltert nach</p>
              <p className="path-filter-count">
                {visibleItems.length} / {items.length} Themen
              </p>
            </div>
            <button type="button" onClick={clearFilter}>
              Filter aufheben
            </button>
          </div>
          {focusActive && <p>{description}</p>}
          {state.search.query && (
            <p className="ai-filter-query">{state.search.query}</p>
          )}
          {state.search.status === "loading" && (
            <div className="ai-search-status" role="status">
              <span className="ai-search-spinner" aria-hidden="true" />
              <span>
                {state.search.phase === "loading"
                  ? "Lokale KI wird geladen. Beim ersten Mal kann das länger dauern."
                  : "KI sucht passende Themen …"}
              </span>
              <button type="button" onClick={actions.clearSearch}>
                Abbrechen
              </button>
            </div>
          )}
          {state.search.status === "error" && (
            <div className="ai-search-status" role="alert">
              <span>
                Die lokale KI-Suche ist auf diesem Gerät gerade nicht verfügbar
                oder hat zu lange gedauert. Schnellfilter und Lernpfade bleiben
                nutzbar.
              </span>
              <button
                type="button"
                onClick={() => actions.applySearch(state.search.query)}
              >
                Erneut versuchen
              </button>
              <p className="ai-search-error-details">
                <strong>Fehlerdetails:</strong> {state.search.details}
              </p>
            </div>
          )}
          <div className="path-filter-options">
            {sortedPaths.map((path) => (
              <button
                key={paths.indexOf(path)}
                aria-pressed={
                  selection?.kind === "path" && paths[selection.index] === path
                }
                className="path-name-button"
                onClick={() => selectPath(paths.indexOf(path))}
                type="button"
              >
                {path.name}
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
  return {
    controls,
    visibleIds: new Set(visibleItems.map((item) => item.id)),
    loading: state.search.status === "loading",
    active: Boolean(state.quickFilter || focusActive || state.search.query),
    pathFilterActive,
    pathSelection: selection,
    selectedTopic: selection?.kind === "topic" ? selection.id : undefined,
    toggleTopic,
    reset,
  };
};
