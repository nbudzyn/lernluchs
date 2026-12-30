import { matchingTopics } from "./matchingTopics";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  pathsForFilter,
  readPathFilter,
  savePathFilter,
  type PathFilter,
} from "./pathFilter";
import { AiSearchPicker } from "./AiSearchPicker";
import { useSemanticFilter } from "./useSemanticFilter";
import { FocusChoices, useFocusFilter } from "./FocusChoices";
import type { UseGoalFilter } from "../../shared/goalFilter";
import "./GoalFilter.css";

export const useGoalFilter: UseGoalFilter = ({
  items,
  paths,
  temporaryFilters,
  createClient,
  onSelectPath,
  onClear,
}) => {
  const instance = useId();
  const {
    selection,
    change: changeFocus,
    active: focusActive,
    description,
    notSaved: focusNotSaved,
  } = useFocusFilter(temporaryFilters);
  const [filter, setFilter] = useState<PathFilter>(() => readPathFilter(paths));
  const [pathFilterNotSaved, setPathFilterNotSaved] = useState(false);
  const changePathFilter = useCallback(
    (next: PathFilter) => {
      setFilter(next);
      if (temporaryFilters) return;
      setPathFilterNotSaved(!savePathFilter(next, paths));
    },
    [temporaryFilters, paths],
  );
  const [quickFilter, setQuickFilter] = useState("");
  const aiFilter = useSemanticFilter(createClient);
  const [aiPickerOpen, setAiPickerOpen] = useState(false);
  const [aiDraft, setAiDraft] = useState("");
  const aiTrigger = useRef<HTMLButtonElement>(null);
  function applyAiSearch(query: string, restoreFocus = true) {
    setAiPickerOpen(false);
    if (
      query.trim() !== aiFilter.state.query ||
      aiFilter.state.status === "error"
    )
      aiFilter.apply(query);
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
  }, [pathPickerOpen, filter, quickFilter]);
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
  const activePaths = pathsForFilter(filter, paths);
  const pathFilterActive =
    activePaths.length > 0 &&
    !(filter?.kind === "paths" && activePaths.length === paths.length);
  const sortedPaths = pathFilterActive
    ? orderedPaths.filter((path) => activePaths.includes(path))
    : [];
  const visibleItems = matchingTopics(items, {
    paths: sortedPaths,
    selection: focusActive ? selection : [],
    quickFilter,
    aiState: aiFilter.state,
  });
  function toggleTopic(id: string) {
    const nextFilter: PathFilter =
      filter?.kind === "topic" && filter.id === id
        ? null
        : { kind: "topic", id };
    changePathFilter(nextFilter);
  }

  function selectPath(index: number) {
    if (filter?.kind === "path" && filter.index === index) return;
    onSelectPath();
    changePathFilter({ kind: "path", index });
  }

  function toggleSelectedPath(index: number) {
    const indices = activePaths.map((path) => paths.indexOf(path));
    const next = indices.includes(index)
      ? indices.filter((current) => current !== index)
      : [...indices, index];

    changePathFilter(next.length ? { kind: "paths", indices: next } : null);
  }

  function resetPathFilter() {
    changePathFilter(null);
  }

  function reset() {
    changePathFilter(null);
    changeFocus([]);
    setQuickFilter("");
    aiFilter.clear();
    setAiPickerOpen(false);
    setPathPickerOpen(false);
  }
  function clearFilter() {
    onClear(visibleItems[0]?.id);
    reset();
  }
  const controls = (
    <>
      {focusNotSaved && (
        <p role="status">
          Die Schwerpunktwahl konnte nicht gespeichert werden und gilt nur für
          diesen Besuch.
        </p>
      )}
      {pathFilterNotSaved && (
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
              ref={aiTrigger}
              aria-expanded={aiPickerOpen}
              aria-controls="ai-search-picker"
              onClick={() => {
                if (aiPickerOpen) applyAiSearch(aiDraft);
                else {
                  closePathPicker(false);
                  setAiDraft(aiFilter.state.query);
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
                ref={pathPickerTriggerRef}
                title={description || undefined}
                aria-description={description || undefined}
                aria-expanded={pathPickerOpen}
                aria-controls="learning-path-picker"
                onClick={() => {
                  if (aiPickerOpen) applyAiSearch(aiDraft, false);
                  if (pathPickerOpen) closePathPicker(true);
                  else setPathPickerOpen(true);
                }}
              >
                Filter{" "}
                {selection.length > 0 && (
                  <strong className="focus-badge" aria-hidden="true">
                    {selection.length}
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
          value={quickFilter}
          onChange={(event) => setQuickFilter(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && quickFilter && !pathPickerOpen) {
              event.preventDefault();
              setQuickFilter("");
            }
          }}
        />
        {!quickFilter &&
          selection.length > 0 &&
          !pathFilterActive &&
          !aiFilter.state.query && (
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
        {quickFilter && !pathFilterActive && !aiFilter.state.query && (
          <button type="button" onClick={clearFilter}>
            Filter aufheben
          </button>
        )}
        {aiPickerOpen && (
          <AiSearchPicker
            draft={aiDraft}
            onDraftChange={setAiDraft}
            trigger={aiTrigger}
            onApply={applyAiSearch}
          />
        )}
        {pathPickerOpen && (
          <section
            className="learning-path-picker"
            id="learning-path-picker"
            ref={pathPickerRef}
          >
            <FocusChoices selection={selection} change={changeFocus} />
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
      {(pathFilterActive || aiFilter.state.query) && (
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
          {aiFilter.state.query && (
            <p className="ai-filter-query">{aiFilter.state.query}</p>
          )}
          {aiFilter.state.status === "loading" && (
            <div className="ai-search-status" role="status">
              <span className="ai-search-spinner" aria-hidden="true" />
              <span>
                {aiFilter.state.phase === "loading"
                  ? "Lokale KI wird geladen. Beim ersten Mal kann das länger dauern."
                  : "KI sucht passende Themen …"}
              </span>
              <button type="button" onClick={aiFilter.clear}>
                Abbrechen
              </button>
            </div>
          )}
          {aiFilter.state.status === "error" && (
            <div className="ai-search-status" role="alert">
              <span>
                Die lokale KI-Suche ist auf diesem Gerät gerade nicht verfügbar
                oder hat zu lange gedauert. Schnellfilter und Lernpfade bleiben
                nutzbar.
              </span>
              <button
                type="button"
                onClick={() => aiFilter.apply(aiFilter.state.query)}
              >
                Erneut versuchen
              </button>
              <p className="ai-search-error-details">
                <strong>Fehlerdetails:</strong> {aiFilter.state.details}
              </p>
            </div>
          )}
          <div className="path-filter-options">
            {sortedPaths.map((path) => (
              <button
                key={paths.indexOf(path)}
                aria-pressed={
                  filter?.kind === "path" && paths[filter.index] === path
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
    loading: aiFilter.state.status === "loading",
    active: Boolean(quickFilter || focusActive || aiFilter.state.query),
    pathFilterActive,
    pathSelection: filter,
    selectedTopic: filter?.kind === "topic" ? filter.id : undefined,
    toggleTopic,
    reset,
  };
};
