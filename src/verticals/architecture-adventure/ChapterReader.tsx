import { useEffect, useRef } from "react";
import { isAvailable, storyLengthRange, visitedChapters } from "./adventure";
import type { Learning, Story } from "./adventure";
import type { TopicReference } from "./contracts";
import { adventureForStory } from "./adventures";

export function ChapterReader({
  story,
  learning,
  topicReferences,
  onChoose,
  onOpenTopic,
  page,
  onPageChange,
  onContinue,
}: {
  story: Story;
  learning: Learning;
  topicReferences: readonly TopicReference[];
  onChoose: (chapterId: string, choiceId: string) => boolean;
  onOpenTopic: (id: string) => void;
  page: number;
  onPageChange: (page: number) => void;
  onContinue: (chapterId: string) => boolean;
}) {
  const visited = visitedChapters(story);
  const heading = useRef<HTMLHeadingElement>(null);
  const index = Math.max(0, Math.min(page, visited.length - 1));
  const chapter = visited[index];
  const range = storyLengthRange(story);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      heading.current?.focus();
      heading.current?.scrollIntoView?.({ block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, [index]);
  const oldDecision =
    index < story.decisions.length
      ? chapter.choices.find((choice) => choice.id === story.decisions[index])
      : undefined;
  return (
    <article className="adventure-reader" aria-label={chapter.title}>
      <div className="adventure-chapter-meta">
        <span className="adventure-eyebrow">
          {adventureForStory(story).title}
        </span>
        <span>
          Schritt {index + 1} von{" "}
          {range.min === range.max
            ? range.max
            : `${range.min} bis ${range.max}`}
        </span>
      </div>
      <h2 tabIndex={-1} ref={heading}>
        {chapter.title}
      </h2>
      <div className="adventure-prose">
        {chapter.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {oldDecision ? (
        <section className="adventure-recorded">
          <h3>Deine Entscheidung</h3>
          <p>{oldDecision.title}</p>
          <p>{oldDecision.consequence}</p>
          <small>
            Diese Entscheidung steht fest. Du kannst sie nachlesen und mit einer
            neuen Geschichte einen anderen Weg beginnen.
          </small>
        </section>
      ) : chapter.continuation ? (
        index === visited.length - 1 ? (
          <button
            type="button"
            className="adventure-select"
            onClick={() => {
              if (onContinue(chapter.id)) onPageChange(visited.length);
            }}
          >
            Weiterlesen <span aria-hidden="true">→</span>
          </button>
        ) : (
          <p>Dieser Abschnitt gehört zu deinem bisherigen Weg.</p>
        )
      ) : chapter.choices.length ? (
        <section
          className="adventure-choices"
          aria-label="Deine nächste Entscheidung"
        >
          <h3>
            {chapter.choices.length === 1
              ? "So kannst du das Problem lösen"
              : "Wie gehst du weiter vor?"}
          </h3>
          <div className="adventure-choice-grid">
            {chapter.choices.map((choice) => {
              const available = isAvailable(choice, learning);
              const topic = topicReferences.find(
                (item) => item.id === choice.requirement.topicId,
              );
              const goal = topic?.subtopics.find(
                (item) => item.id === choice.requirement.subtopicId,
              );
              return (
                <section className="adventure-choice" key={choice.id}>
                  <p className="adventure-choice-state">
                    {available ? "✓ Verfügbar" : "Gesperrt"}
                  </p>
                  <h4>{choice.title}</h4>
                  <p>{choice.consequence}</p>
                  <p className="adventure-goal">
                    Praxisziel:{" "}
                    {goal?.practiceGoal ??
                      "Das zugehörige Praxisziel im Thema anwenden."}
                  </p>
                  {!available && (
                    <p className="adventure-requirement">
                      Thema gelernt oder dieses Praxisziel abgehakt – dann geht
                      es hier weiter.
                    </p>
                  )}
                  <button
                    className="adventure-topic-link"
                    type="button"
                    onClick={() => onOpenTopic(choice.requirement.topicId)}
                  >
                    Zum Thema: {topic?.title ?? "Wissen für diesen Schritt"}
                  </button>
                  <button
                    className="adventure-select"
                    type="button"
                    disabled={!available}
                    aria-label={choice.title}
                    onClick={() => {
                      if (onChoose(chapter.id, choice.id))
                        onPageChange(visited.length);
                    }}
                  >
                    {chapter.choices.length === 1
                      ? "Diesen Schritt umsetzen"
                      : "Diesen Weg wählen"}{" "}
                    <span aria-hidden="true">→</span>
                  </button>
                </section>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="adventure-ending">
          <h3>Diese Geschichte ist abgeschlossen.</h3>
          <p>
            Deine bisherigen Schritte bleiben lesbar. Eine neue Geschichte
            beginnt wieder mit dem ersten One-Shot.
          </p>
        </section>
      )}
      <nav className="adventure-pagination" aria-label="Besuchte Schritte">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => onPageChange(index - 1)}
        >
          Vorheriger Schritt
        </button>
        <button
          type="button"
          disabled={index === visited.length - 1}
          onClick={() => onPageChange(index + 1)}
        >
          Nächster besuchter Schritt
        </button>
      </nav>
    </article>
  );
}
