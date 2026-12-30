import "./TopicHelp.css";

export function TopicHelp() {
  return (
    <section aria-label="Hilfe" className="topic-help-content">
      <h2>Hilfe</h2>
      <p className="topic-help-lead">
        Kurz erklärt, was die Bereiche zeigen und was die wiederkehrenden
        Zeichen bedeuten.
      </p>

      <section>
        <h3>Symbole, die mehrfach auftauchen</h3>
        <ul>
          <li>
            Der Stift mit Funkeln steht für „Mit KI entwickeln“, der Chip in
            Codeklammern für „KI-Anwendungen entwickeln“ und das Zahnrad mit
            Schild für „KI auswählen, betreiben und verantworten“.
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
          <li>
            <svg role="img" aria-label="Gesperrt" viewBox="0 0 16 16">
              <rect x="3" y="7" width="10" height="7" rx="1" />
              <path d="M5 7V5a3 3 0 0 1 6 0v2M8 10v1" />
            </svg>
            <span>
              ein gesperrtes Häkchen ist in einem Projekt umgesetzt – im Projekt
              nimmst du es zurück.
            </span>
          </li>
          <li>
            ← kennzeichnet einen Zurück-Knopf; in Hilfe und Impressum wirkt die
            Browser-Zurück-Taste genauso.
          </li>
        </ul>
      </section>

      <section>
        <h3>Themenübersicht</h3>
        <ul>
          <li>
            Ohne Auswahl steht rechts die Einladung „Wähle links ein Thema aus,
            um mehr darüber zu erfahren.“
          </li>
          <li>
            Klick auf ein Thema öffnet es; auf schmalen Bildschirmen bringt „Zur
            Themenliste“ die Liste zurück.
          </li>
          <li>
            Über der Liste wechselst du zwischen Themen und „Kommt mir bekannt
            vor“
          </li>
          <li>Unter „Filter“ kombinierst du Schwerpunkte und Lernpfade.</li>
          <li>
            Willst du einen Agenten bauen? Wähle „KI-Anwendungen entwickeln“ und
            gib „Agenten“ im Schnellfilter ein. Ein passendes Praxisziel genügt.
            Im Thema siehst du weiterhin alle Ziele.
          </li>
          <li>
            „Suche mit KI“ findet passende Themen zu deiner Frage – lokal auf
            deinem Gerät
          </li>
          <li>Aktive Lernpfade stehen über der Themenliste</li>
          <li>Klick auf einen Lernpfad filtert auf diesen einen Lernpfad</li>
          <li>
            Passt das geöffnete Thema nicht mehr zum Filter, schließt es und die
            Einladung erscheint wieder.
          </li>
          <li>
            Im Thema setzt du Häkchen für „gelesen / gehört / gesehen“ und für
            „im Projekt umgesetzt“.
          </li>
        </ul>
      </section>

      <section>
        <h3>Projekte</h3>
        <ul>
          <li>„Neues Projekt“ braucht nur Namen und Startdatum.</li>
          <li>
            „Meine Planung“ zeigt die eigene Auswahl, „Praxisziele auswählen“
            alle Ziele in den Spalten „Vorgesehen“ und „Umgesetzt“.
          </li>
          <li>
            Die Suche „Mit lokaler KI suchen“ läuft auf diesem Gerät,
            „Anwendung“ filtert auf „Noch nie angewendet“ oder „Bereits
            angewendet“.
          </li>
          <li>Das runde i öffnet die Kurzinfo mit „Zum Thema →“.</li>
          <li>
            „Umgesetzt in …“ nennt weitere Projekte mit demselben Praxisziel.
          </li>
          <li>
            Bearbeiten und „Löschen“ betreffen nur dieses Projekt; beim Löschen
            gehen seine Zuordnungen verloren.
          </li>
        </ul>
      </section>

      <section>
        <h3>Architektur-Abenteuer</h3>
        <ul>
          <li>
            „Neue Geschichte“ beginnt das gewählte Abenteuer mit dem ersten
            One-Shot.
          </li>
          <li>
            Jede Geschichte steht mit „Am Anfang“, „N Schritte gelesen“ oder „N
            Schritte, abgeschlossen“ in der Liste.
          </li>
          <li>
            Abgeschlossene Geschichten liegen unter „abgeschlossene Abenteuer“;
            aufklappen und eine Geschichte wählen.
          </li>
          <li>
            „Wie gehst du weiter vor?“ zeigt die Wege, „Diesen Weg wählen“
            entscheidet – danach steht die Entscheidung fest.
          </li>
          <li>
            „Gesperrt“ öffnet sich, sobald du das Praxisziel abhakst oder das
            Thema lernst.
          </li>
          <li>„Zum Thema: …“ öffnet das Thema zu diesem Weg.</li>
          <li>
            „Praxisziel entfallen“ lässt dich diesen Weg bis zum Ende
            weiterspielen.
          </li>
          <li>
            Die Leiste „Besuchte Schritte“ bringt dich zu jedem gelesenen
            Schritt zurück.
          </li>
          <li>
            „Umbenennen“ und „Löschen“ gelten nur der markierten Geschichte;
            alles bleibt auf diesem Gerät.
          </li>
        </ul>
      </section>
    </section>
  );
}
