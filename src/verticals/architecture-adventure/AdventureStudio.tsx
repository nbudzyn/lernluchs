import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { decide } from "./adventure";
import type { Learning } from "./adventure";
import { useStories } from "./useStories";
import { StoryLibrary } from "./StoryLibrary";
import { ChapterReader } from "./ChapterReader";
import "./AdventureStudio.css";
import { StoryStorageNotice } from "./StoryStorageNotice";
import { publication } from "./publication";
import type { TopicReference } from "./contracts";
export function AdventureStudio({
  topicsView,
  topicReferences,
  onOpenTopic,
  learnedTopicIds,
  completedPracticeGoals,
}: Learning & {
  topicsView: ReactNode;
  topicReferences: readonly TopicReference[];
  onOpenTopic: (id: string) => void;
}) {
  const library = useStories();
  const [mode, setMode] = useState<"topics" | "adventure">("topics");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [returnToStory, setReturnToStory] = useState(false);
  const topicTrigger = useRef<HTMLElement | null>(null);
  const storyScrollY = useRef(0);
  const panel = useRef<HTMLElement>(null);
  function returnToAdventure() {
    setMode("adventure");
    setReturnToStory(false);
    requestAnimationFrame(() => {
      const target = topicTrigger.current?.isConnected
        ? topicTrigger.current
        : panel.current?.querySelector<HTMLElement>("article h2");
      window.scrollTo(0, storyScrollY.current);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView?.({ block: "nearest" });
    });
  }
  const selected =
    library.stories.find((story) => story.id === selectedId) ??
    library.stories[0];
  const learning = { learnedTopicIds, completedPracticeGoals };
  function create() {
    const id = crypto.randomUUID();
    if (
      library.update((stories) => [
        ...stories,
        { id, name: `Support-Assistent ${stories.length + 1}`, decisions: [] },
      ])
    )
      setSelectedId(id);
  }
  function choose(chapterId: string, choiceId: string) {
    if (!selected) return false;
    return library.update((stories) => {
      const current = stories.find((story) => story.id === selected.id);
      const next = current && decide(current, chapterId, choiceId, learning);
      return next
        ? stories.map((story) => (story.id === selected.id ? next : story))
        : null;
    });
  }
  return (
    <div className="adventure-studio">
      <div
        className="adventure-navigation"
        role="group"
        aria-label="Lernbereiche"
      >
        <button
          type="button"
          aria-pressed={mode === "topics"}
          onClick={() => setMode("topics")}
        >
          Themenübersicht
        </button>
        <button
          type="button"
          aria-pressed={mode === "adventure"}
          onClick={() => {
            if (returnToStory) returnToAdventure();
            else setMode("adventure");
          }}
        >
          Architektur-Abenteuer
        </button>
        {mode === "topics" && returnToStory && (
          <button
            className="adventure-return"
            type="button"
            onClick={returnToAdventure}
          >
            Zur Geschichte
          </button>
        )}
      </div>
      <div hidden={mode !== "topics"}>{topicsView}</div>
      <section
        className="adventure-panel"
        hidden={mode !== "adventure"}
        aria-label="Architektur-Abenteuer"
        ref={panel}
      >
        <header className="adventure-intro">
          <p className="adventure-eyebrow">
            Vom One-Shot zum verlässlichen System
          </p>
          <h2>Dein Support-Assistent. Dein Weg.</h2>
          <p>
            Ein Prompt ist der Anfang. Was danach passiert, entscheidest du –
            Schritt für Schritt.
          </p>
        </header>
        <StoryStorageNotice
          status={library.status}
          notice={library.notice}
          onReset={library.reset}
        />
        <div className="adventure-layout">
          <StoryLibrary
            stories={library.stories}
            selected={selected}
            disabled={library.status !== "ready"}
            onSelect={setSelectedId}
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
              onChoose={choose}
              onOpenTopic={(id) => {
                topicTrigger.current =
                  document.activeElement instanceof HTMLElement
                    ? document.activeElement
                    : null;
                storyScrollY.current = window.scrollY;
                onOpenTopic(id);
                setReturnToStory(true);
                setMode("topics");
              }}
            />
          ) : (
            <div className="adventure-empty">
              <p className="adventure-eyebrow">Deine erste Geschichte</p>
              <h2>„Das lasse ich mir schnell bauen.“</h2>
              <p>
                Du startest mit einer per KI erzeugten Support-App. Der erste
                Versuch beeindruckt. Dann kommt die erste Anfrage, auf die er
                keine gute Antwort hat.
              </p>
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
            Werkzeuge. Grundlegende Primärquellen dieser Geschichte (Englisch):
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
  );
}
