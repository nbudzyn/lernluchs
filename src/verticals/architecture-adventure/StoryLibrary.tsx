import { useState } from "react";
import type { Story } from "./adventure";

export function StoryLibrary({
  stories,
  selected,
  onSelect,
  onCreate,
  onRename,
  onDelete,
  disabled,
}: {
  stories: readonly Story[];
  selected: Story | undefined;
  disabled: boolean;
  onSelect: (id: string) => void;
  onCreate: () => void;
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
      <button
        className="adventure-new"
        type="button"
        disabled={disabled}
        onClick={() => {
          setEditing(false);
          setDeleting(false);
          onCreate();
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
                  : story.decisions.length === 1
                    ? "1 Entscheidung"
                    : `${story.decisions.length} Entscheidungen`}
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
