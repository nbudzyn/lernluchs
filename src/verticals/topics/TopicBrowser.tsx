import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { ReactNode } from "react";
import { topics } from "./topics";
import { useBrowserBack } from "./useBrowserBack";
import {
  pathsForFilter,
  readPathFilter,
  savePathFilter,
  type PathFilter,
} from "./pathFilter";
import type {
  EditorialStatus,
  LearningPath,
  Topic,
  TopicSource,
} from "./topicContract";
import "./TopicBrowser.css";
import { AiSearchPicker } from "./AiSearchPicker";
import { useSemanticFilter } from "./useSemanticFilter";
import { bundledAudioUrl, isBundledAudioPath } from "./bundledAudio";
import { relevanceAssessments } from "./relevance";
import { RelevanceIndicator, RelevanceLegend } from "./RelevanceIndicator";
import { FocusChoices, useFocusFilter } from "./PracticeFocus";
import { PracticeGoals, PracticeGoalIndicator } from "./PracticeGoals";
import type { PracticeGoalCompletion } from "./PracticeGoals";
import { useContextualReturn } from "../../shared/contextualReturn";

type PlayPodcast = (title: string, url: string) => void;

const sourceDateFormat = new Intl.DateTimeFormat("de-DE", {
  month: "short",
  year: "2-digit",
  timeZone: "UTC",
});

const editorialStatusLabels: Record<EditorialStatus, string> = {
  active: "Aktiv",
  watching: "Unter Beobachtung",
  archived: "Archiviert",
  replaced: "Ersetzt",
};

const listViewPreferenceKey = "lernluchs.topic-list-view.v1";

function initialEverydayAnchorView() {
  try {
    return localStorage.getItem(listViewPreferenceKey) !== "topics";
  } catch {
    return true;
  }
}

function matchesQuickFilter(item: Topic, query: string) {
  return [
    item.title,
    item.everydayAnchor,
    item.content.problem,
    item.content.coreConcept,
    item.content.javaWebUse,
    item.content.boundary,
  ].some((text) => text.toLowerCase().includes(query.toLowerCase()));
}

function SourceGroup({
  title,
  sources,
  completedSourceUrls,
  onSourceCompletedChange,
  onPlayPodcast,
}: {
  title: string;
  sources: TopicSource[];
  completedSourceUrls: readonly string[];
  onSourceCompletedChange?: (url: string, completed: boolean) => void;
  onPlayPodcast?: PlayPodcast;
}) {
  if (sources.length === 0) return null;

  return (
    <section>
      <h4>{title}</h4>
      <ul
        className={onSourceCompletedChange ? "source-list" : undefined}
        role="list"
      >
        {sources.map((source) => (
          <SourceRow
            key={source.url}
            source={source}
            completedSourceUrls={completedSourceUrls}
            onSourceCompletedChange={onSourceCompletedChange}
            onPlayPodcast={onPlayPodcast}
          />
        ))}
      </ul>
    </section>
  );
}

function formatReadingTime(minutes: number): string {
  const step = minutes >= 60 ? 30 : minutes > 20 ? 5 : 1;
  const roundedMinutes = Math.round(minutes / step) * step;
  if (roundedMinutes < 60) return `ca. ${roundedMinutes} Min.`;
  const hours = roundedMinutes / 60;
  return `ca. ${hours.toLocaleString("de-DE")} Std.`;
}

function SourceRow({
  source,
  completedSourceUrls,
  onSourceCompletedChange,
  onPlayPodcast,
}: {
  source: TopicSource;
  completedSourceUrls: readonly string[];
  onSourceCompletedChange?: (url: string, completed: boolean) => void;
  onPlayPodcast?: PlayPodcast;
}) {
  const completionUrl = source.previousCompletionUrl ?? source.url;
  const sourceDate = source.updatedAt ?? source.publishedAt;
  const title = source.title + (source.language === "de" ? " [DE]" : "");
  const bundled = isBundledAudioPath(source.url);
  const href = bundled ? bundledAudioUrl(source.url) : source.url;
  const audioIcon = source.mediaType === "audio" && (
    <svg
      aria-label="Audio"
      className="source-audio-icon"
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v7H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 1-2Zm16 0h-3v7h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-1-2Z" />
    </svg>
  );
  return (
    <li>
      {onSourceCompletedChange && (
        <label className="source-completion">
          <input
            type="checkbox"
            title={sourceCompletionLabels[source.mediaType]}
            checked={completedSourceUrls.includes(completionUrl)}
            aria-label={`${sourceCompletionLabels[source.mediaType]}: ${source.title}`}
            onChange={(event) =>
              onSourceCompletedChange(
                completionUrl,
                event.currentTarget.checked,
              )
            }
          />
        </label>
      )}
      <div className="source-description">
        {audioIcon}
        {source.mediaType === "video" && (
          <svg
            aria-label="Video"
            className="source-video-icon"
            role="img"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="3" y="4" width="18" height="16" rx="1" />
            <path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4" />
          </svg>
        )}
        <RelevanceIndicator
          assessment={relevanceAssessments[source.relevanceId]}
        />
        {bundled ? (
          onPlayPodcast && href ? (
            <button
              className="source-play"
              type="button"
              aria-label={`${title} abspielen`}
              onClick={() => onPlayPodcast(title, href)}
            >
              {title} abspielen
            </button>
          ) : (
            title
          )
        ) : (
          <a href={href} rel="noreferrer" target="_blank">
            {title}
          </a>
        )}
        {source.mediaType === "text" && source.readingMinutes && (
          <> · {formatReadingTime(source.readingMinutes)}</>
        )}
        {source.mediaType !== "text" && source.duration && (
          <> {source.duration}</>
        )}
        {sourceDate && (
          <>
            {" · "}
            <time
              dateTime={sourceDate}
              title={source.updatedAt ? "Zuletzt geändert" : "Veröffentlicht"}
            >
              {sourceDateFormat.format(new Date(sourceDate))}
            </time>
          </>
        )}
        {source.mediaType === "video" && source.learningSegment && (
          <>
            {" "}
            · Lernabschnitt: {source.learningSegment.start}–
            {source.learningSegment.end}
          </>
        )}
        {bundled && href && (
          <>
            {" · "}
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              download={source.url.slice("podcasts/".length)}
              aria-label={`Download: ${title}`}
            >
              Download
            </a>
          </>
        )}
      </div>
    </li>
  );
}

const sourceCompletionLabels = {
  text: "Gelesen",
  audio: "Gehört",
  video: "Gesehen",
};

// Ein umgebender Bereich darf den Rückweg übernehmen: in einer Geschichte führt
// der Rückweg aus einem Informationsbereich in die Geschichte, nicht in die
// Themenübersicht.
function InformationBackButton({ onReturn }: { onReturn: () => void }) {
  const contextual = useContextualReturn();
  return (
    <button
      className="topic-back-button"
      type="button"
      onClick={contextual ? contextual.returnTo : onReturn}
    >
      {contextual?.label ?? "Zur Themenübersicht"}
    </button>
  );
}

export function TopicBrowser({
  items = topics.items,
  paths = topics.paths ?? [],
  learnedTopicIds = [],
  completedSourceUrls = [],
  onSourceCompletedChange,
  completedPracticeGoals = [],
  projectLinks,
  onPracticeGoalCompletedChange,
  onPlayPodcast,
  availableLearningCheckTopicIds = [],
  supplementaryViews,
  layout,
  onStartLearningCheck,
  learningCheck = { status: "closed" },
  requestedTopic,
  browserNavigationEnabled = true,
}: PracticeGoalCompletion & {
  browserNavigationEnabled?: boolean;
  requestedTopic?: {
    readonly id: string;
    readonly request: number;
    readonly subtopicId?: string;
  };
  layout?: (
    content: ReactNode,
    areas: {
      active: "topics" | "help" | "imprint";
      show: (area: "topics" | "help" | "imprint") => void;
    },
  ) => ReactNode;
  supplementaryViews: { help: ReactNode; imprint: ReactNode };
  items?: Topic[];
  paths?: LearningPath[];
  learnedTopicIds?: string[];
  completedSourceUrls?: readonly string[];
  onSourceCompletedChange?: (url: string, completed: boolean) => void;
  onPlayPodcast?: PlayPodcast;
  availableLearningCheckTopicIds?: readonly string[];
  onStartLearningCheck?: (id: string, title: string) => void;
  learningCheck?: { status: "closed" } | { status: "open"; onExit: () => void };
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const temporaryFilters = requestedTopic?.subtopicId !== undefined;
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
  const aiFilter = useSemanticFilter();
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
  const [showEverydayAnchors, setShowEverydayAnchors] = useState(
    initialEverydayAnchorView,
  );
  const [viewPreferenceNotSaved, setViewPreferenceNotSaved] = useState(false);
  function changeListView(everydayAnchors: boolean) {
    setShowEverydayAnchors(everydayAnchors);
    try {
      localStorage.setItem(
        listViewPreferenceKey,
        everydayAnchors ? "everydayAnchors" : "topics",
      );
      setViewPreferenceNotSaved(false);
    } catch {
      setViewPreferenceNotSaved(true);
    }
  }
  const [area, setArea] = useState<"topics" | "help" | "imprint">("topics");
  const [topicView, setTopicView] = useState<"list" | "topic">("list");
  const [filteredOutTitle, setFilteredOutTitle] = useState<string | null>(null);
  const informationReturn = useRef({ window: 0, detail: 0 });
  // Der Einsatz des gelöschten Zurück-Eintrags meldet sich erst, nachdem die
  // Ansicht schon gewechselt hat; gemerkt wird, welche Stelle er anfährt.
  const returnedFromInformation = useRef(false);
  const detailColumn = useRef<HTMLDivElement>(null);
  const listScrollY = useRef(0);
  const checkScrollY = useRef(0);
  const checkOpen = useRef(false);
  const isLearningCheckOpen = learningCheck.status === "open";
  useLayoutEffect(() => {
    if (isLearningCheckOpen && !checkOpen.current) {
      checkScrollY.current = window.scrollY;
    }
    checkOpen.current = isLearningCheckOpen;
  }, [isLearningCheckOpen]);
  const rowRefs = useRef(new Map<string, HTMLLIElement>());
  const anchor = useRef<{ id: string; x: number; y: number } | null>(null);
  const scrollToPath = useRef(false);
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
  const checkIds = new Set(availableLearningCheckTopicIds);
  const pathsFor = (id: string) =>
    paths.filter((path) => path.topicIds.includes(id));
  const activePaths = pathsForFilter(filter, paths);
  const pathFilterActive =
    activePaths.length > 0 &&
    !(filter?.kind === "paths" && activePaths.length === paths.length);
  const activeIds = new Set(activePaths.flatMap((path) => path.topicIds));
  const pathItems = items.filter(
    (item) => !pathFilterActive || activeIds.has(item.id),
  );
  const visibleItems = pathItems.filter(
    (item) =>
      (!focusActive ||
        item.subtopics.some((part) => selection.includes(part.focus))) &&
      matchesQuickFilter(item, quickFilter) &&
      (aiFilter.state.status !== "ready" ||
        aiFilter.state.ids.includes(item.id)),
  );
  useLayoutEffect(() => {
    if (selectedId && !visibleItems.some((item) => item.id === selectedId)) {
      setFilteredOutTitle(
        items.find((item) => item.id === selectedId)?.title ?? null,
      );
      setSelectedId(null);
      setTopicView("list");
    }
  }, [selectedId, visibleItems, items]);
  const sortedPaths = orderedPaths.filter((path) => activePaths.includes(path));
  const handledTopicRequest = useRef<object | undefined>(undefined);
  const requestedHeading = useRef<HTMLHeadingElement>(null);
  const instance = useId();
  useLayoutEffect(() => {
    if (!requestedTopic || handledTopicRequest.current === requestedTopic)
      return;
    handledTopicRequest.current = requestedTopic;
    if (!items.some((item) => item.id === requestedTopic.id)) return;
    changePathFilter(null);
    changeFocus([]);
    setQuickFilter("");
    aiFilter.clear();
    setAiPickerOpen(false);
    setPathPickerOpen(false);
    // Ein angerufenes Thema ist kein Informationsbereich, auch wenn vorher einer
    // offen war – sonst bleibt dessen Ansicht stehen.
    setArea("topics");
    setSelectedId(requestedTopic.id);
    setFilteredOutTitle(null);
    setTopicView("topic");
  }, [requestedTopic, items, changePathFilter, aiFilter.clear, changeFocus]);
  useLayoutEffect(() => {
    if (!requestedTopic || selectedId !== requestedTopic.id) return;
    const frame = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      const target =
        (requestedTopic.subtopicId
          ? document.getElementById(instance + requestedTopic.subtopicId)
          : null) ?? requestedHeading.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView?.({
        block: requestedTopic.subtopicId ? "center" : "start",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [requestedTopic, selectedId, instance]);
  useLayoutEffect(() => {
    if (scrollToPath.current) {
      scrollToPath.current = false;
      const firstId = visibleItems[0]?.id;
      const lastId = visibleItems.at(-1)?.id;
      const first = firstId && rowRefs.current.get(firstId);
      const last = lastId && rowRefs.current.get(lastId);
      if (first && last) {
        const firstRect = first.getBoundingClientRect();
        const lastRect = last.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const tooTall = lastRect.bottom - firstRect.top > viewportHeight;
        const top =
          tooTall || firstRect.top < 0
            ? firstRect.top
            : Math.max(0, lastRect.bottom - viewportHeight);
        if (top) {
          window.scrollBy({
            top,
            behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          });
        }
        first
          .querySelector<HTMLButtonElement>(
            ".topic-actions > button:not(.path-filter-button)",
          )
          ?.focus({ preventScroll: true });
      }
      return;
    }
    const previous = anchor.current;
    anchor.current = null;
    if (!previous) return;
    const row = rowRefs.current.get(previous.id);
    if (!row) return;
    const rect = row.getBoundingClientRect();
    const left = rect.left - previous.x;
    const top = rect.top - previous.y;
    if (left || top) window.scrollBy({ left, top, behavior: "instant" });
  }, [filter]);

  function toggleFilter(id: string) {
    const rect = rowRefs.current.get(id)?.getBoundingClientRect();
    if (rect) anchor.current = { id, x: rect.left, y: rect.top };
    const nextFilter: PathFilter =
      filter?.kind === "topic" && filter.id === id
        ? null
        : { kind: "topic", id };
    changePathFilter(nextFilter);
  }

  function selectPath(index: number) {
    if (filter?.kind === "path" && filter.index === index) return;
    anchor.current = null;
    scrollToPath.current = true;
    changePathFilter({ kind: "path", index });
  }

  function toggleSelectedPath(index: number) {
    const indices = activePaths.map((path) => paths.indexOf(path));
    const next = indices.includes(index)
      ? indices.filter((current) => current !== index)
      : [...indices, index];
    anchor.current = null;
    scrollToPath.current = false;
    changePathFilter(next.length ? { kind: "paths", indices: next } : null);
  }

  function resetPathFilter() {
    anchor.current = null;
    scrollToPath.current = false;
    changePathFilter(null);
  }

  function clearFilter() {
    const firstVisibleId = visibleItems[0]?.id;
    if (firstVisibleId) {
      rowRefs.current
        .get(firstVisibleId)
        ?.querySelector<HTMLButtonElement>(
          ".topic-actions > button:not(.path-filter-button)",
        )
        ?.focus({ preventScroll: true });
    }
    resetPathFilter();
    changeFocus([]);
    setQuickFilter("");
    aiFilter.clear();
  }

  function changeQuickFilter(value: string) {
    setQuickFilter(value);
  }
  const selectedItem = visibleItems.find((item) => item.id === selectedId);
  const informationPage = area !== "topics";
  useLayoutEffect(() => {
    const narrow = window.matchMedia?.("(max-width: 799px)");
    if (!narrow || !selectedItem || topicView !== "list") return;

    function showWideSelection(event?: MediaQueryListEvent) {
      if (!(event?.matches ?? narrow?.matches)) {
        // The selected topic is visible again on the right. Retain that detail
        // view and its Back entry when the window is subsequently narrowed.
        setTopicView("topic");
      }
    }

    narrow.addEventListener("change", showWideSelection);
    showWideSelection();
    return () => narrow.removeEventListener("change", showWideSelection);
  }, [selectedItem, topicView]);

  function openTopicDetail() {
    if (window.matchMedia?.("(max-width: 799px)").matches) {
      listScrollY.current = window.scrollY;
      window.scrollTo(0, 0);
    }
    returnedFromInformation.current = false;
    setFilteredOutTitle(null);
    setTopicView("topic");
  }

  function openInformationPage(view: "help" | "imprint") {
    if (!informationPage)
      informationReturn.current = {
        window: window.scrollY,
        detail: detailColumn.current?.scrollTop ?? 0,
      };
    returnedFromInformation.current = false;
    setArea(view);
  }

  // The learner returns to the very place left behind, not to a fresh list.
  function returnToInformationPlace() {
    const restored = informationReturn.current;
    requestAnimationFrame(() => {
      window.scrollTo(0, restored.window);
      if (detailColumn.current)
        detailColumn.current.scrollTop = restored.detail;
    });
  }

  function returnToTopics() {
    returnedFromInformation.current = true;
    setArea("topics");
    returnToInformationPlace();
  }

  function returnToTopicList() {
    setTopicView("list");
    if (window.matchMedia?.("(max-width: 799px)").matches) {
      requestAnimationFrame(() => window.scrollTo(0, listScrollY.current));
    }
  }
  useLayoutEffect(() => {
    // Ein Informationsbereich beginnt oben; die verlassene Stelle wartet auf
    // den Rückweg.
    if (informationPage) window.scrollTo(0, 0);
  }, [informationPage]);
  useBrowserBack(
    informationPage || topicView === "topic",
    () => {
      if (informationPage) returnToTopics();
      // Der Einsatz des gelöschten Zurück-Eintrags meldet sich erst nach dem
      // eigenen Rückweg und muss dessen Stelle erneut anfahren.
      else if (returnedFromInformation.current) returnToInformationPlace();
      else returnToTopicList();
      if (learningCheck.status === "open") {
        learningCheck.onExit();
        if (!window.matchMedia?.("(max-width: 799px)").matches) {
          // Native history restores its older position after popstate.
          requestAnimationFrame(() => window.scrollTo(0, checkScrollY.current));
        }
      }
    },
    isLearningCheckOpen || informationPage,
    browserNavigationEnabled,
  );
  const topicSections = selectedItem
    ? [
        ["Problem", selectedItem.content.problem],
        ["Kernkonzept", selectedItem.content.coreConcept],
        [
          "Anwendung in der Java- und Webentwicklung",
          selectedItem.content.javaWebUse,
        ],
        ["Grenzen des Konzepts", selectedItem.content.boundary],
      ]
    : [];
  const editorialEntries = selectedItem
    ? [
        {
          label: "Veröffentlicht",
          value: selectedItem.editorial.publishedAt,
          isDate: true,
        },
        {
          label: "Fachlich geprüft",
          value: selectedItem.editorial.reviewedAt,
          isDate: true,
        },
        {
          label: "Wiedervorlage",
          value: selectedItem.editorial.reviewDueAt,
          isDate: true,
        },
        {
          label: "Status",
          value: editorialStatusLabels[selectedItem.editorial.status],
          isDate: false,
        },
      ]
    : [];

  const topicOverview = (
    <div className="topic-browser" data-topic-view={topicView}>
      <div className="topic-browser-list">
        <div className="topic-list-header">
          <div>
            <h2>Themen</h2>
            {!pathFilterActive && (
              <p className="topic-list-count">
                {(quickFilter || focusActive || aiFilter.state.query) &&
                  `${visibleItems.length} / `}
                {items.length} Themen
              </p>
            )}
          </div>
          <div
            className="topic-list-view"
            role="group"
            aria-label="Listenansicht"
          >
            <button
              type="button"
              aria-pressed={!showEverydayAnchors}
              onClick={() => changeListView(false)}
            >
              Themen
            </button>
            <button
              type="button"
              aria-pressed={showEverydayAnchors}
              onClick={() => changeListView(true)}
            >
              Kommt mir bekannt vor
            </button>
          </div>
        </div>
        {focusNotSaved && (
          <p role="status">
            Die Schwerpunktwahl konnte nicht gespeichert werden und gilt nur für
            diesen Besuch.
          </p>
        )}
        {pathFilterNotSaved && (
          <p role="status">
            Diese Lernpfadauswahl gilt für diesen Besuch. Dein Browser konnte
            die Lernpfadauswahl nicht speichern.
          </p>
        )}
        {viewPreferenceNotSaved && (
          <p role="status">
            Diese Ansicht gilt für diesen Besuch. Dein Browser konnte die
            Auswahl nicht speichern.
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
            onChange={(event) => changeQuickFilter(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && quickFilter && !pathPickerOpen) {
                event.preventDefault();
                changeQuickFilter("");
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
                  {pathItems.length === items.length
                    ? "alle Themen"
                    : `${pathItems.length} / ${items.length} Themen`}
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
                  Die lokale KI-Suche ist auf diesem Gerät gerade nicht
                  verfügbar oder hat zu lange gedauert. Schnellfilter und
                  Lernpfade bleiben nutzbar.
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
        <nav
          aria-label="Themen"
          aria-busy={aiFilter.state.status === "loading"}
        >
          {visibleItems.length === 0 && aiFilter.state.status !== "loading" && (
            <p role="status">Keine Themen gefunden.</p>
          )}
          <ul className="topic-list">
            {visibleItems.map((item) => (
              <li
                key={item.id}
                ref={(node) => {
                  if (node) rowRefs.current.set(item.id, node);
                  else rowRefs.current.delete(item.id);
                }}
              >
                <div className="topic-actions">
                  {pathsFor(item.id).length > 0 && (
                    <button
                      aria-label={`Lernpfade von ${item.title} filtern`}
                      aria-pressed={
                        filter?.kind === "topic" && filter.id === item.id
                      }
                      className="path-filter-button"
                      type="button"
                      title={`Lernpfade von ${item.title} filtern`}
                      onClick={() => toggleFilter(item.id)}
                    >
                      {/* Lucide route; ISC-Lizenz: public/licenses/lucide-route.txt */}
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="6" cy="19" r="3" />
                        <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                        <circle cx="18" cy="5" r="3" />
                      </svg>
                    </button>
                  )}
                  <button
                    className={
                      showEverydayAnchors
                        ? "topic-everyday-anchor-button"
                        : undefined
                    }
                    aria-pressed={item.id === selectedId}
                    onClick={() => {
                      setSelectedId(item.id);
                      openTopicDetail();
                    }}
                    type="button"
                  >
                    {showEverydayAnchors ? item.everydayAnchor : item.title}
                  </button>
                  {checkIds.has(item.id) &&
                    learnedTopicIds.includes(item.id) && (
                      <span
                        className="learned-checkmark"
                        role="img"
                        aria-label="Gelernt"
                      >
                        ✓
                      </span>
                    )}
                  <PracticeGoalIndicator
                    topicId={item.id}
                    subtopics={item.subtopics}
                    completedPracticeGoals={completedPracticeGoals}
                  />
                  {checkIds.has(item.id) && onStartLearningCheck && (
                    <button
                      aria-label={`Lerncheck starten: ${item.title}`}
                      className="learning-check-start-button"
                      type="button"
                      title={`Lerncheck starten: ${item.title}`}
                      onClick={() => {
                        listScrollY.current = window.scrollY;
                        returnedFromInformation.current = false;
                        onStartLearningCheck(item.id, item.title);
                      }}
                    >
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 28 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M4 7a5 5 0 1 1 8.6 3.5c-1.4 1.3-3.2 2.3-3.2 4" />
                        <circle cx="9.4" cy="19" r="1" />
                        <path d="m18 7 6 5-6 5z" />
                      </svg>
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="topic-browser-detail" ref={detailColumn}>
        {!selectedItem && (
          <div className="topic-detail-empty">
            <p className="topic-detail-empty-text">
              Wähle links ein Thema aus, um mehr darüber zu erfahren.
            </p>
            {filteredOutTitle && (
              <p className="topic-detail-empty-hint">
                Das vorher geöffnete Thema „{filteredOutTitle}“ passt nicht mehr
                zum Filter.
              </p>
            )}
          </div>
        )}

        {selectedItem && (
          <article aria-labelledby={instance + "topic-title"}>
            <button
              className="topic-back-button"
              type="button"
              onClick={returnToTopicList}
            >
              Zur Themenliste
            </button>
            <h2
              id={instance + "topic-title"}
              ref={requestedHeading}
              tabIndex={-1}
            >
              {selectedItem.title}
            </h2>

            <div
              className="topic-everyday-anchor"
              role="note"
              aria-label="Kommt mir bekannt vor"
            >
              <p className="topic-everyday-anchor-label">
                Kommt mir bekannt vor
              </p>
              <p className="topic-everyday-anchor-text">
                {selectedItem.everydayAnchor}
              </p>
            </div>

            {topicSections.map(([heading, text]) => (
              <section key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
              </section>
            ))}

            <section>
              <h3>Quellen</h3>
              <RelevanceLegend />
              {onSourceCompletedChange && (
                <p className="source-completion-hint">
                  Häkchen für gelesen / gehört / gesehen
                </p>
              )}
              <SourceGroup
                title="Primärquellen"
                completedSourceUrls={completedSourceUrls}
                onSourceCompletedChange={onSourceCompletedChange}
                onPlayPodcast={onPlayPodcast}
                sources={selectedItem.sources.filter(
                  (source) => source.origin === "primary",
                )}
              />
              <SourceGroup
                title="Sekundärquellen"
                completedSourceUrls={completedSourceUrls}
                onSourceCompletedChange={onSourceCompletedChange}
                onPlayPodcast={onPlayPodcast}
                sources={selectedItem.sources.filter(
                  (source) => source.origin === "secondary",
                )}
              />
            </section>

            <PracticeGoals
              idPrefix={instance}
              topicId={selectedItem.id}
              subtopics={selectedItem.subtopics}
              completedPracticeGoals={completedPracticeGoals}
              projectLinks={projectLinks}
              onPracticeGoalCompletedChange={onPracticeGoalCompletedChange}
            />

            <section>
              <h3>Redaktionelle Metadaten</h3>
              <dl>
                {editorialEntries.map((entry) => (
                  <div key={entry.label}>
                    <dt>{entry.label}</dt>
                    <dd>
                      {entry.isDate ? (
                        <time dateTime={entry.value}>{entry.value}</time>
                      ) : (
                        entry.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </article>
        )}
      </div>
    </div>
  );
  const informationView = (
    <div className="topic-browser topic-browser-information" data-area={area}>
      <InformationBackButton onReturn={returnToTopics} />
      <div className="topic-browser-supplementary">
        {area === "imprint"
          ? supplementaryViews.imprint
          : supplementaryViews.help}
      </div>
    </div>
  );
  const content = informationPage ? informationView : topicOverview;
  return layout
    ? layout(content, {
        active: area,
        show(next) {
          if (next === "topics") {
            if (informationPage) returnToTopics();
          } else openInformationPage(next);
        },
      })
    : content;
}
