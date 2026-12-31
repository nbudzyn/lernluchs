import "./Imprint.css";

export function Imprint() {
  return (
    <section aria-label="Impressum" className="imprint-content">
      <h2>Impressum</h2>
      <ul>
        <li>Autor: N. Budzyn</li>
        <li>Studienprojekt zur persönlichen Fortbildung.</li>
        <li>
          Inhalte mithilfe von KI erstellt. Fehler sind möglich; bitte prüfe
          wichtige Angaben anhand der verlinkten Quellen.
        </li>
        <li>
          Für die Inhalte verlinkter Websites sind deren jeweilige Anbieter
          verantwortlich. Gesetzliche Verantwortlichkeiten bleiben unberührt.
        </li>
        <li>
          <a
            href="https://github.com/nbudzyn/lernluchs"
            target="_blank"
            rel="noreferrer"
          >
            Quellcode auf GitHub
          </a>
        </li>
      </ul>
    </section>
  );
}
