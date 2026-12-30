import { useState } from "react";
import type { ReactNode } from "react";
import type { Story } from "./adventure";
import { visitedChapters, isEnding, completedSteps } from "./adventure";
import { adventures } from "./adventures";
import type { AdventureId } from "./contracts";

export function StoryLibrary({
  newAdventureId,
  onAdventureChange,
  stories,
  selected,
  onSelect,
  onCreate,
  onRename,
  onDelete,
  disabled,
}: {
  newAdventureId: AdventureId;
  onAdventureChange: (id: AdventureId) => void;
  stories: readonly Story[];
  selected: Story | undefined;
  disabled: boolean;
  onSelect: (id: string) => void;
  onCreate: (adventureId: AdventureId) => void;
  onRename: (id: string, name: string) => boolean;
  onDelete: (id: string) => boolean;
}) {
  const open: ReactNode[] = [];
  const completed: ReactNode[] = [];
  for (const story of stories) {
    const visited = visitedChapters(story);
    const finished = isEnding(visited.at(-1));
    const cards = finished ? completed : open;
    cards.push(
      <li key={story.id}>
        <button
          type="button"
          aria-label={story.name}
          aria-pressed={selected?.id === story.id}
          onClick={() => onSelect(story.id)}
        >
          {story.name}
          <span>
            {finished
              ? completedSteps(visited.length)
              : story.decisions.length === 0
                ? "Am Anfang"
                : `${visited.length} Schritte gelesen`}
          </span>
        </button>
      </li>,
    );
  }
  return (
    <aside className="adventure-library" aria-label="Deine Geschichten">
      <p className="adventure-eyebrow">Deine Geschichten</p>
      <label className="adventure-picker" htmlFor="adventure-choice">
        Abenteuer
        <select
          id="adventure-choice"
          value={newAdventureId}
          disabled={disabled}
          onChange={(event) => {
            const adventure = adventures.find(
              (item) => item.id === event.target.value,
            );
            if (adventure) onAdventureChange(adventure.id);
          }}
        >
          {adventures.map((adventure) => (
            <option key={adventure.id} value={adventure.id}>
              {adventure.title}
            </option>
          ))}
        </select>
      </label>
      <button
        className="adventure-new"
        type="button"
        disabled={disabled}
        onClick={() => onCreate(newAdventureId)}
      >
        Neue Geschichte
      </button>
      {open.length > 0 && <ul className="adventure-story-list">{open}</ul>}
      {completed.length > 0 && (
        <details className="adventure-completed">
          <summary>
            {completed.length === 1
              ? "1 abgeschlossenes Abenteuer"
              : `${completed.length} abgeschlossene Abenteuer`}
          </summary>
          <ul className="adventure-story-list">{completed}</ul>
        </details>
      )}
      {selected && (
        <StoryActions
          key={selected.id}
          selected={selected}
          onRename={onRename}
          onDelete={onDelete}
        />
      )}
      <p className="adventure-local-note">
        Nur auf diesem Gerät gespeichert. Jede Geschichte hat ihren eigenen,
        unveränderlichen Weg.
      </p>
    </aside>
  );
}

function StoryActions({
  selected,
  onRename,
  onDelete,
}: {
  selected: Story;
  onRename: (id: string, name: string) => boolean;
  onDelete: (id: string) => boolean;
}) {
  const [action, setAction] = useState<"rename" | "delete" | null>(null);
  const [name, setName] = useState("");
  const status = isEnding(visitedChapters(selected).at(-1))
    ? " (abgeschlossen)"
    : "";
  return (
    <div className="adventure-library-actions">
      <p className="adventure-selected">
        Ausgewählt: {selected.name}
        {status}
      </p>
      <button
        type="button"
        onClick={() => {
          setName(selected.name);
          setAction("rename");
        }}
      >
        Umbenennen
      </button>
      <button
        type="button"
        onClick={() => {
          setAction("delete");
        }}
      >
        Löschen
      </button>
      {action === "rename" && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (name.trim() && onRename(selected.id, name.trim()))
              setAction(null);
          }}
        >
          <label htmlFor="adventure-story-name">Name der Geschichte</label>
          <input
            id="adventure-story-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={80}
            required
            autoFocus
          />
          <button type="submit">Namen speichern</button>
          <button type="button" onClick={() => setAction(null)}>
            Abbrechen
          </button>
        </form>
      )}
      {action === "delete" && (
        <div role="group" aria-label="Löschen bestätigen">
          <p>
            „{selected.name}“{status} mit allen Entscheidungen löschen?
          </p>
          <button
            type="button"
            onClick={() => {
              if (onDelete(selected.id)) setAction(null);
            }}
          >
            Geschichte endgültig löschen
          </button>
          <button type="button" onClick={() => setAction(null)}>
            Behalten
          </button>
        </div>
      )}
    </div>
  );
}
