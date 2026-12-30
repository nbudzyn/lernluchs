import { AreaNavigation } from "./AreaNavigation";
import type { Area } from "./AreaNavigation";
import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  chaptersForStory,
  continueStory,
  decide,
  retiredRequirementKeys,
  visitedChapters,
} from "./adventure";
import type { Learning } from "./adventure";
import { currentEdition } from "./editions";
import { useStories } from "./useStories";
import { StoryLibrary } from "./StoryLibrary";
import { ChapterReader } from "./ChapterReader";
import "./AdventureStudio.css";
import { StoryStorageNotice } from "./StoryStorageNotice";
import { adventures, adventureForStory } from "./adventures";
import type { AdventureId, TopicReference } from "./contracts";
import { useAdventureNavigation } from "./useAdventureNavigation";
import { ContextualReturnProvider } from "../../shared/contextualReturn";

type TopicArea = Exclude<Area, "projects" | "adventure">;

export function AdventureStudio({
  topicsView,
  topicAreas,
  projects,
  topicReferences,
  onOpenTopic,
  learnedTopicIds,
  completedPracticeGoals,
  onNavigationOwnershipChange,
}: Learning & {
  topicsView: ReactNode;
  topicAreas?: { active: TopicArea; show: (area: TopicArea) => void };
  projects?: {
    view: ReactNode;
    status: "closed" | "project" | "topic";
    open: () => void;
    close: () => void;
  };
  topicReferences: readonly TopicReference[];
  onOpenTopic: (id: string) => void;
  onNavigationOwnershipChange?: (owned: boolean) => void;
}) {
  const library = useStories();
  const [newAdventureId, setNewAdventureId] = useState<AdventureId>("support");
  const navigation = useAdventureNavigation(onNavigationOwnershipChange);
  const { mode, returnToStory } = navigation;
  const topicTrigger = useRef<HTMLElement | null>(null);
  const storyScrollY = useRef(0);
  const panel = useRef<HTMLElement>(null);
  function returnToAdventure() {
    navigation.navigate({ mode: "adventure", returnToStory: false });
  }
  // Offene Informationsbereiche bieten diesen Rückweg in ihrer eigenen
  // Zurück-Leiste an, damit er nicht zweimal erscheint.
  const storyReturn =
    mode === "topics" && returnToStory
      ? { label: "Zur Geschichte", returnTo: returnToAdventure }
      : undefined;
  const previousMode = useRef(mode);
  useLayoutEffect(() => {
    const returning = previousMode.current === "topics" && mode === "adventure";
    previousMode.current = mode;
    if (!returning || !topicTrigger.current) return;
    const frame = requestAnimationFrame(() => {
      const target = topicTrigger.current?.isConnected
        ? topicTrigger.current
        : panel.current?.querySelector<HTMLElement>("article h2");
      window.scrollTo(0, storyScrollY.current);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView?.({ block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, [mode]);
  const selected =
    library.stories.find((story) => story.id === navigation.storyId) ??
    library.stories[0];
  const learning = { learnedTopicIds, completedPracticeGoals };
  const retired = retiredRequirementKeys(
    selected ? chaptersForStory(selected) : [],
    topicReferences,
  );
  const adventure = selected
    ? adventureForStory(selected)
    : adventures.find((item) => item.id === newAdventureId)!;
  const publication = adventure.publication;
  function create(adventureId: AdventureId) {
    const definition = adventures.find((item) => item.id === adventureId)!;
    const id = crypto.randomUUID();
    if (
      library.update((stories) => [
        ...stories,
        {
          id,
          name: `${definition.title} ${stories.length + 1}`,
          decisions: [],
          contentVersion: currentEdition(adventureId).version,
          adventureId,
        },
      ])
    )
      navigation.navigate({ storyId: id, page: 0 });
  }
  function choose(chapterId: string, choiceId: string) {
    if (!selected) return false;
    return library.update((stories) => {
      const current = stories.find((story) => story.id === selected.id);
      const next =
        current && decide(current, chapterId, choiceId, learning, retired);
      return next
        ? stories.map((story) => (story.id === selected.id ? next : story))
        : null;
    });
  }
  function continueReading(chapterId: string) {
    if (!selected) return false;
    return library.update((stories) => {
      const current = stories.find((story) => story.id === selected.id);
      const next = current && continueStory(current, chapterId);
      return next
        ? stories.map((story) => (story.id === selected.id ? next : story))
        : null;
    });
  }
  const projectOpen = projects && projects.status !== "closed";
  const active = projectOpen
    ? "projects"
    : mode === "adventure"
      ? mode
      : (topicAreas?.active ?? "topics");
  const pending = useRef<{ area: Area; from: "project" | "topic" } | null>(
    null,
  );
  function select(area: Area) {
    if (area === active && projects?.status !== "topic" && !pending.current)
      return;
    if (projects && projects.status !== "closed") {
      const closing = pending.current?.from === projects.status;
      pending.current = { area, from: projects.status };
      if (!closing) projects.close();
      return;
    }
    if (area === "projects") {
      projects?.open();
    } else if (area === "adventure") {
      // Only a contextual return restores the chapter link, never a tab switch.
      topicTrigger.current = null;
      if (returnToStory) returnToAdventure();
      else if (mode !== "adventure")
        navigation.navigate({
          mode: "adventure",
          storyId: selected?.id ?? null,
          page: selected ? visitedChapters(selected).length - 1 : 0,
        });
    } else {
      if (mode !== "topics")
        navigation.navigate({ mode: "topics", returnToStory: false });
      if (area !== topicAreas?.active) topicAreas?.show(area);
    }
  }
  useLayoutEffect(() => {
    const target = pending.current;
    if (!target || target.from === projects?.status) return;
    pending.current = null;
    select(target.area);
  });

  return (
    <div className="adventure-studio">
      <AreaNavigation active={active} select={select} />
      {projects?.view}
      <div hidden={projectOpen}>
        {mode === "topics" &&
          returnToStory &&
          (topicAreas?.active ?? "topics") === "topics" && (
            <button
              className="adventure-return"
              type="button"
              onClick={returnToAdventure}
            >
              Zur Geschichte
            </button>
          )}
        <ContextualReturnProvider value={storyReturn}>
          <div hidden={mode !== "topics"}>{topicsView}</div>
        </ContextualReturnProvider>
        <section
          className="adventure-panel"
          hidden={mode !== "adventure"}
          aria-label="Architektur-Abenteuer"
          ref={panel}
        >
          <header className="adventure-intro">
            <p className="adventure-eyebrow">{adventure.eyebrow}</p>
            <h2>{adventure.heading}</h2>
            <p>{adventure.introduction}</p>
          </header>
          <StoryStorageNotice
            status={library.status}
            notice={library.notice}
            unassigned={library.unassigned.length}
            onReset={library.reset}
          />
          <div className="adventure-layout">
            <StoryLibrary
              newAdventureId={newAdventureId}
              onAdventureChange={setNewAdventureId}
              stories={library.stories}
              selected={selected}
              disabled={library.status !== "ready"}
              onSelect={(id) => {
                const story = library.stories.find((item) => item.id === id);
                if (story)
                  navigation.navigate({
                    storyId: id,
                    page: visitedChapters(story).length - 1,
                  });
              }}
              onCreate={create}
              onRename={(id, name) =>
                library.update((stories) =>
                  stories.map((story) =>
                    story.id === id ? { ...story, name } : story,
                  ),
                )
              }
              onDelete={(id) =>
                library.update((stories) =>
                  stories.filter((story) => story.id !== id),
                )
              }
            />
            {selected ? (
              <ChapterReader
                key={selected.id}
                story={selected}
                learning={learning}
                topicReferences={topicReferences}
                retired={retired}
                onChoose={choose}
                onContinue={continueReading}
                page={
                  selected.id === navigation.storyId
                    ? navigation.page
                    : visitedChapters(selected).length - 1
                }
                onPageChange={(page) =>
                  navigation.navigate({ storyId: selected.id, page })
                }
                onOpenTopic={(id) => {
                  topicTrigger.current =
                    document.activeElement instanceof HTMLElement
                      ? document.activeElement
                      : null;
                  storyScrollY.current = window.scrollY;
                  onOpenTopic(id);
                  navigation.navigate({
                    mode: "topics",
                    returnToStory: true,
                    storyId: selected.id,
                  });
                }}
              />
            ) : (
              <div className="adventure-empty">
                <p className="adventure-eyebrow">Deine erste Geschichte</p>
                <h2>{adventure.emptyTitle}</h2>
                <p>{adventure.emptyText}</p>
                <p>
                  Starte eine neue Geschichte und finde heraus, was dein Projekt
                  als Nächstes braucht.
                </p>
              </div>
            )}
          </div>
          <details className="adventure-editorial">
            <summary>Über diese Geschichte und ihre Quellen</summary>
            <p>
              Fiktives Beispiel. Fachlich geprüft: {publication.reviewedAt}.
              Veröffentlicht: {publication.publishedAt}. Wiedervorlage:{" "}
              {publication.reviewDueAt}. Status: Aktiv.
            </p>
            <p>
              Die weiterführenden Themen erläutern die konkreten Methoden und
              Tools. Quellen für Fachlichkeit und Erzählgestaltung dieser
              Geschichte:
            </p>
            <ul>
              {publication.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </section>
      </div>
    </div>
  );
}
