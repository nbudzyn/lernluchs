import { relevanceCategories } from "./relevance";
import type { RelevanceAssessment, RelevanceCategory } from "./relevance";
import "./RelevanceIndicator.css";

const symbols = {
  foundation: (
    <path d="M12 6.7C9.4 4.8 6.2 4.5 3 6v13c3.2-1.5 6.4-1.2 9 .7 2.6-1.9 5.8-2.2 9-.7V6c-3.2-1.5-6.4-1.2-9 .7Zm0 0v13" />
  ),
  established: (
    <>
      <path d="M12 3 20 6v5c0 4.9-3.1 8.3-8 10-4.9-1.7-8-5.1-8-10V6l8-3Z" />
      <path d="m8.6 11.9 2.2 2.2 4.6-4.6" />
    </>
  ),
  rising: <path d="m3.5 18 6.2-6.2 4.1 3.3L20 6m-5.2 0H20v5.2" />,
  experimental: (
    <>
      <path d="M9 3h6m-5 0v7l-6 8.4A1.65 1.65 0 0 0 5.4 21h13.2a1.65 1.65 0 0 0 1.4-2.6L14 10V3M7 14.5h10" />
      <circle cx="11" cy="17.8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  declining: <path d="M3 20h18M6 20V5m6 15V10m6 10v-5" />,
  open: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.2a2.55 2.55 0 1 1 3.8 2.3c-.9.5-1.3.8-1.3 1.7" />
      <circle cx="12" cy="16.4" r="0.95" fill="currentColor" stroke="none" />
    </>
  ),
};

function RelevanceSymbol({ category }: { category: RelevanceCategory }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {symbols[category]}
    </svg>
  );
}

export function RelevanceIndicator({
  assessment,
}: {
  assessment: RelevanceAssessment;
}) {
  return (
    <details className="source-relevance">
      <summary
        aria-label={`Relevanz: ${relevanceCategories[assessment.category]} – ${assessment.technique}`}
      >
        <RelevanceSymbol category={assessment.category} />
        <span className="relevance-accessible-label">
          {relevanceCategories[assessment.category]}
        </span>
      </summary>
      <div className="relevance-explanation">
        <strong>{assessment.technique}</strong>
        <p>{assessment.context}</p>
        <p>{assessment.reason}</p>
        <p>
          Geprüft:{" "}
          <time dateTime={assessment.checkedAt}>{assessment.checkedAt}</time>
        </p>
        {assessment.evidence.length > 0 && (
          <ul aria-label="Belege zur Relevanz">
            {assessment.evidence.map((url, index) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer">
                  Beleg {index + 1}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

const categoryExplanations: Record<RelevanceCategory, string> = {
  foundation: "Über Werkzeuge und Modellgenerationen hinweg nützlich.",
  established:
    "Mehrere unabhängige Praxiseinsätze belegen den Nutzen für die Aufgabe.",
  rising:
    "Praxiseinsatz und Verbreitung nehmen zu; erste belastbare Nutzenbelege liegen vor.",
  experimental:
    "Prototypen oder Piloten zeigen Potenzial; Alltagserfahrung fehlt noch.",
  declining:
    "Ablösung, Abkündigung oder anhaltend rückläufige Nutzung ist belegt.",
  open: "Belege fehlen, widersprechen sich oder passen nicht zu Version und Aufgabe.",
};

export function RelevanceLegend() {
  return (
    <details className="relevance-legend">
      <summary>Was bedeuten die Relevanzsymbole?</summary>
      <p>
        Die Einordnung gilt für die Technologie, nicht für die Quelle. Öffne ein
        Symbol für die Begründung.
      </p>
      <ul>
        {(Object.keys(relevanceCategories) as RelevanceCategory[]).map(
          (category) => (
            <li key={category}>
              <RelevanceSymbol category={category} />{" "}
              <strong>{relevanceCategories[category]}</strong>:{" "}
              {categoryExplanations[category]}
            </li>
          ),
        )}
      </ul>
    </details>
  );
}
