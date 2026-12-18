import "./TopicHelp.css";

export function TopicHelp() {
  return (
    <section aria-label="Hilfe zu Themen" className="topic-help-content">
      <h2>Hilfe</h2>
      <ul>
        <li>Klick auf ein Thema öffnet das Thema</li>
        <li>
          „Kommt mir bekannt vor“ zeigt Situationen aus deinem Alltag als
          Randnotiz beim Thema
        </li>
        <li>
          Über der Liste wechselst du zwischen Themen und „Kommt mir bekannt
          vor“
        </li>
        <li>Unter „Filter“ kombinierst du Schwerpunkte und Lernpfade.</li>
        <li>
          Der Stift mit Funkeln steht für „Mit KI entwickeln“, der Chip in
          Codeklammern für „KI-Anwendungen entwickeln“ und das Zahnrad mit
          Schild für „KI auswählen, betreiben und verantworten“.
        </li>
        <li>
          Willst du einen Agenten bauen? Wähle „KI-Anwendungen entwickeln“ und
          gib „Agenten“ im Schnellfilter ein. Ein passendes Praxisziel genügt.
          Im Thema siehst du weiterhin alle Ziele.
        </li>
        <li>
          „Suche mit KI“ findet passende Themen zu deiner Frage – lokal auf
          deinem Gerät
        </li>
        <li>
          {/* Lucide route; ISC-Lizenz: public/licenses/lucide-route.txt */}
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="6" cy="19" r="3" />
            <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
            <circle cx="18" cy="5" r="3" />
          </svg>{" "}
          <span>filtert nach allen Lernpfaden mit diesem Thema</span>
        </li>
        <li>Aktive Lernpfade stehen über der Themenliste</li>
        <li>Klick auf einen Lernpfad filtert auf diesen einen Lernpfad</li>
        <li>
          <svg aria-hidden="true" viewBox="0 0 28 24">
            <path d="M4 7a5 5 0 1 1 8.6 3.5c-1.4 1.3-3.2 2.3-3.2 4" />
            <circle cx="9.4" cy="19" r="1" />
            <path d="m18 7 6 5-6 5z" />
          </svg>{" "}
          <span>startet einen Lerncheck</span>
        </li>
        <li>
          <span className="help-learned-icon" aria-hidden="true">
            ✓
          </span>{" "}
          <span>Thema gelernt</span>
        </li>
        <li>
          <svg
            role="img"
            aria-label="Praxisziele: ein Drittel erreicht"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="9" />
            <path
              className="help-practice-fill"
              d="M12 12 L12 3 A9 9 0 0 1 19.794 16.5 Z"
            />
          </svg>
          <span>Praxisziele teilweise erreicht</span>
        </li>
        <li>
          <svg
            role="img"
            aria-label="Praxisziele: vollständig erreicht"
            viewBox="0 0 24 24"
          >
            <circle className="help-practice-fill" cx="12" cy="12" r="9" />
            <path className="help-practice-check" d="m7 12 3.2 3.2L17 8.5" />
          </svg>
          <span>Alle Praxisziele erreicht</span>
        </li>
      </ul>
    </section>
  );
}
