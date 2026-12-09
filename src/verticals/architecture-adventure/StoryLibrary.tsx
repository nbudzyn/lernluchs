import { useState } from "react";
import type { Story } from "./adventure";
import { visitedChapters } from "./adventure";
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
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [name, setName] = useState("");
  function select(id: string) {
    setEditing(false);
    setDeleting(false);
    onSelect(id);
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
        onClick={() => {
          setEditing(false);
          setDeleting(false);
          onCreate(newAdventureId);
        }}
      >
        Neue Geschichte
      </button>
      <ul className="adventure-story-list">
        {stories.map((story) => (
          <li key={story.id}>
            <button
              type="button"
              aria-label={story.name}
              aria-pressed={selected?.id === story.id}
              onClick={() => select(story.id)}
            >
              {story.name}
              <span>
                {story.decisions.length === 0
                  ? "Am Anfang"
                  : `${visitedChapters(story).length} Schritte gelesen`}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <div className="adventure-library-actions">
          <button
            type="button"
            onClick={() => {
              setName(selected.name);
              setEditing(true);
              setDeleting(false);
            }}
          >
            Umbenennen
          </button>
          <button
            type="button"
            onClick={() => {
              setDeleting(true);
              setEditing(false);
            }}
          >
            Löschen
          </button>
          {editing && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (name.trim() && onRename(selected.id, name.trim()))
                  setEditing(false);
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
              <button type="button" onClick={() => setEditing(false)}>
                Abbrechen
              </button>
            </form>
          )}
          {deleting && (
            <div role="group" aria-label="Löschen bestätigen">
              <p>„{selected.name}“ mit allen Entscheidungen löschen?</p>
              <button
                type="button"
                onClick={() => {
                  if (onDelete(selected.id)) setDeleting(false);
                }}
              >
                Geschichte endgültig löschen
              </button>
              <button type="button" onClick={() => setDeleting(false)}>
                Behalten
              </button>
            </div>
          )}
        </div>
      )}
      <p className="adventure-local-note">
        Nur auf diesem Gerät gespeichert. Jede Geschichte hat ihren eigenen,
        unveränderlichen Weg.
      </p>
    </aside>
  );
}
