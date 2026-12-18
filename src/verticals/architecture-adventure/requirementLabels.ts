import type {
  Requirement,
  RequirementLabel,
  TopicReference,
} from "./contracts";

export const requirementKey = (requirement: Requirement): string =>
  `${requirement.topicId}/${requirement.subtopicId}`;

// Bezeichnungen entfallener Voraussetzungen. Einmal eingetragen, bleiben sie
// unverändert; beim Entfernen eines Themas oder Praxisziels werden die damaligen
// Bezeichnungen ergänzt, damit gespeicherte Abenteuerfassungen lesbar bleiben.
// Eine Prüfung unter tests/app verlangt für jede referenzierte Voraussetzung
// entweder den lebenden Themenkatalog oder einen Eintrag hier.
export const retiredRequirementLabels: Readonly<
  Record<string, RequirementLabel>
> = Object.freeze({
  "problem-understanding-and-change-boundaries/discovery": {
    topicTitle: "Problem, Ziel und Änderungsumfang klären",
    subtopicTitle: "Ziel und Nutzen",
    practiceGoal:
      "Zielgruppe, Bedarf und gewünschtes Ergebnis vor dem Coding geklärt",
  },
  "problem-understanding-and-change-boundaries/scope-and-acceptance": {
    topicTitle: "Problem, Ziel und Änderungsumfang klären",
    subtopicTitle: "Umfang und Abnahme",
    practiceGoal:
      "Änderungsumfang, Nicht-Ziele und prüfbare Abnahme vereinbart",
  },
  "domain-language-and-complexity/domain-language": {
    topicTitle: "Fachsprache vereinheitlichen und Komplexität begrenzen",
    subtopicTitle: "Gemeinsame Fachsprache",
    practiceGoal:
      "Fachbegriffe in Gespräch, Spec, Code und Tests vereinheitlicht",
  },
  "domain-language-and-complexity/simple-responsibilities": {
    topicTitle: "Fachsprache vereinheitlichen und Komplexität begrenzen",
    subtopicTitle: "Begrenzte Komplexität",
    practiceGoal:
      "Verantwortlichkeiten abgegrenzt und vorhandene Funktionen gezielt wiederverwendet",
  },
  "design-and-legacy-specification/observed-behavior": {
    topicTitle:
      "Verhalten von Legacy-Code ermitteln und die Neuentwicklung verlässlich testen",
    subtopicTitle: "Beobachtetes Verhalten",
    practiceGoal: "Bestehendes Verhalten untersucht und von Annahmen getrennt",
  },
  "design-and-legacy-specification/design-sketch": {
    topicTitle:
      "Verhalten von Legacy-Code ermitteln und die Neuentwicklung verlässlich testen",
    subtopicTitle: "Lösungsskizze",
    practiceGoal: "Datenstrukturen, Pseudocode und Gegenbeispiele skizziert",
  },
  "standards-and-constraint-rationale/applicable-rules": {
    topicTitle: "Relevante Standards und Einschränkungen begründen",
    subtopicTitle: "Geltende Regeln",
    practiceGoal:
      "Standards und Projektregeln mit Zweck, Geltungsbereich und Fundstelle festgehalten",
  },
  "standards-and-constraint-rationale/enforced-constraints": {
    topicTitle: "Relevante Standards und Einschränkungen begründen",
    subtopicTitle: "Prüfbare Einschränkungen",
    practiceGoal:
      "Technisch ausdrückbare Einschränkungen durch automatisierte Prüfungen abgesichert",
  },
  "project-documentation-and-checklists/definition-of-done": {
    topicTitle:
      "Projektwissen und Definition of Done zielgerichtet dokumentieren",
    subtopicTitle: "Fertigkriterien",
    practiceGoal:
      "Eine konkrete Definition of Done mit erforderlichen Prüfungen verwendet",
  },
  "open-knowledge-format/knowledge-bundle": {
    topicTitle:
      "Langlebiges Wissen über die Fachlichkeit mit OKF strukturieren",
    subtopicTitle: "Versioniertes Fachwissen",
    practiceGoal:
      "Fachwissen mit Quellen und Metadaten als versioniertes OKF-Bundle strukturiert",
  },
  "ears-requirements/requirement-patterns": {
    topicTitle: "EARS: Anforderungen präzise formulieren",
    subtopicTitle: "Prüfbare Anforderungen",
    practiceGoal: "Anforderungen mit passenden EARS-Satzmustern präzisiert",
  },
  "research-plan-tasks/plan-and-tasks": {
    topicTitle: "Recherche, Planung und Umsetzung trennen",
    subtopicTitle: "Plan und Umsetzungsschritte",
    practiceGoal:
      "Entscheidungen und Prüfnachweise geplant und in überprüfbare Tasks zerlegt",
  },
  "context-selection-and-reset/context-reset": {
    topicTitle: "Agentenkontext gezielt auswählen und neu ordnen",
    subtopicTitle: "Neu geordneter Kontext",
    practiceGoal:
      "Widersprüche geprüft und unabhängige Aufgaben in getrennten Kontexten bearbeitet",
  },
  "java-ai-applications/structured-memory-retrieval": {
    topicTitle: "KI-Funktionen in Java-Webanwendungen bauen",
    subtopicTitle: "Strukturierte Ausgabe, Memory und RAG",
    practiceGoal:
      "Strukturierte Ausgabe, Memory und Retrieval passend zur KI-Funktion eingebunden",
  },
  "rag-pipelines/grounded-access": {
    topicTitle: "RAG-Pipelines für belastbare Wissensantworten",
    subtopicTitle: "Berechtigte Belege",
    practiceGoal:
      "Quellenzugriff, Aktualisierung und Antworten ohne ausreichende Belege anhand konkreter Fälle geprüft",
  },
  "ai-content-provenance-and-disclosure/disclosure": {
    topicTitle:
      "KI-Inhalte mit Herkunftsnachweisen und Kennzeichnung veröffentlichen",
    subtopicTitle: "Erkennbare KI-Beteiligung",
    practiceGoal:
      "Maschinenlesbare Markierung und sichtbare Offenlegung passend zum KI-Einsatz umgesetzt",
  },
  "web-security-baseline/risk-baselines": {
    topicTitle: "Web- und KI-Risiken mit passenden Baselines prüfen",
    subtopicTitle: "Passende Sicherheitsbaselines",
    practiceGoal:
      "Web- und LLM-Risiken passenden Sicherheitsbaselines zugeordnet",
  },
  "web-security-baseline/security-controls": {
    topicTitle: "Web- und KI-Risiken mit passenden Baselines prüfen",
    subtopicTitle: "Geprüfte Schutzmaßnahmen",
    practiceGoal:
      "Anforderungen an Zugriff, Konfiguration, Ausgabe und Header ausgewählt und getestet",
  },
  "spec-driven-development-openspec/openspec": {
    topicTitle: "Spec-Driven Development mit OpenSpec, Spec Kit und Kiro",
    subtopicTitle: "OpenSpec",
    practiceGoal: "OpenSpec im Projekt eingesetzt",
  },
  "spec-driven-development-openspec/spec-kit": {
    topicTitle: "Spec-Driven Development mit OpenSpec, Spec Kit und Kiro",
    subtopicTitle: "Spec Kit",
    practiceGoal: "Spec Kit im Projekt eingesetzt",
  },
  "spec-driven-development-openspec/kiro": {
    topicTitle: "Spec-Driven Development mit OpenSpec, Spec Kit und Kiro",
    subtopicTitle: "Kiro",
    practiceGoal: "Kiro im Projekt eingesetzt",
  },
  "spec-driven-development-openspec/spec-code-alignment": {
    topicTitle: "Spec-Driven Development mit OpenSpec, Spec Kit und Kiro",
    subtopicTitle: "Spec und Code abgleichen",
    practiceGoal:
      "Versionierte Anforderungen, Design und Tasks mit der Umsetzung abgeglichen und Widersprüche behoben",
  },
  "codegraphs-for-large-repos/codegraph": {
    topicTitle: "Große Repositories mit einem Codegraphen erschließen",
    subtopicTitle: "Symbole und Beziehungen",
    practiceGoal:
      "Ein Repository mit einem Codegraphen anhand von Symbolen und Abhängigkeiten erschlossen",
  },
  "codegraphs-for-large-repos/complementary-access": {
    topicTitle: "Große Repositories mit einem Codegraphen erschließen",
    subtopicTitle: "Ergänzende Codezugänge",
    practiceGoal:
      "Semantische Suche und IDE-Tools passend zur Strukturfrage eingesetzt",
  },
  "ui-design-system-workflow/design-components": {
    topicTitle: "UI-Komponenten entwerfen und visuell prüfen",
    subtopicTitle: "Entwurfskomponenten",
    practiceGoal: "Wiederverwendbare UI-Komponenten im Entwurf gestaltet",
  },
  "ui-design-system-workflow/component-states": {
    topicTitle: "UI-Komponenten entwerfen und visuell prüfen",
    subtopicTitle: "Implementierte Zustände",
    practiceGoal:
      "Implementierte UI-Komponenten in ihren relevanten Zuständen dargestellt",
  },
  "ui-design-system-workflow/visual-review": {
    topicTitle: "UI-Komponenten entwerfen und visuell prüfen",
    subtopicTitle: "Visuelle Prüfung",
    practiceGoal:
      "Lesbarkeit, Interaktion und Barrierefreiheit der Oberfläche geprüft und Platzhalter ersetzt",
  },
  "module-boundaries-and-public-interfaces/encapsulation": {
    topicTitle: "Modulgrenzen und öffentliche Schnittstellen gestalten",
    subtopicTitle: "Gekapselte Module",
    practiceGoal:
      "Interne Daten und Implementierung hinter kleinen öffentlichen Schnittstellen verborgen",
  },
  "tdd-for-domain-behavior/red-green-refactor": {
    topicTitle: "Fachverhalten mit TDD absichern",
    subtopicTitle: "RED, GREEN und Refactoring",
    practiceGoal:
      "Fachverhalten mit RED, kleinster GREEN-Implementierung und anschließendem Refactoring abgesichert",
  },
  "test-strength-and-assertions/properties": {
    topicTitle: "Aussagekräftige Tests und Zusicherungen",
    subtopicTitle: "Eigenschaften über viele Fälle",
    practiceGoal:
      "Eine fachliche Eigenschaft mit erzeugten Eingaben und nachvollziehbarem Gegenbeispiel geprüft",
  },
  "test-strength-and-assertions/mutation": {
    topicTitle: "Aussagekräftige Tests und Zusicherungen",
    subtopicTitle: "Fehler erkennen",
    practiceGoal:
      "Überlebende Mutationen einer wichtigen Fachregel untersucht und daraus eine Testlücke oder gleichwertige Änderung abgeleitet",
  },
  "test-strength-and-assertions/assertions": {
    topicTitle: "Aussagekräftige Tests und Zusicherungen",
    subtopicTitle: "Erwartungen explizit machen",
    practiceGoal:
      "Vorbedingungen, Nachbedingungen und Nullability einer Schnittstelle formuliert und mit passenden Prüfmitteln abgesichert",
  },
  "archunit-for-java-architecture/architecture-tests": {
    topicTitle: "Java-Architekturregeln mit ArchUnit prüfen",
    subtopicTitle: "Ausführbare Architekturregeln",
    practiceGoal:
      "Erlaubte Abhängigkeiten, öffentliche Schnittstellen und Zyklenfreiheit mit ArchUnit geprüft",
  },
  "git-worktrees-for-isolated-changes/isolated-checkouts": {
    topicTitle: "Git-Worktrees für isolierte Änderungen nutzen",
    subtopicTitle: "Isolierte Checkouts",
    practiceGoal:
      "Änderungen in getrennten Git-Worktrees mit gemeinsamer Repository-Historie bearbeitet",
  },
  "versioned-library-docs-with-context7/versioned-docs": {
    topicTitle: "Context7 für versionsbezogene Bibliotheksdokumentation",
    subtopicTitle: "Versionsbezogene Dokumentation",
    practiceGoal:
      "Mit Context7 Dokumentation zur eingesetzten Bibliotheksversion gesucht und mit der Originaldokumentation abgeglichen",
  },
  "token-efficiency-tools/concise-responses": {
    topicTitle:
      "Tokenverbrauch mit RTK, Headroom, Caveman und Ponytail reduzieren",
    subtopicTitle: "Knappe Antworten und Abläufe",
    practiceGoal:
      "Antwortprosa und Agentenabläufe auf die benötigten Informationen begrenzt",
  },
  "refactorings-and-migrations-with-openrewrite/recipe-migration": {
    topicTitle: "Refactorings und Code-Migrationen mit OpenRewrite durchführen",
    subtopicTitle: "Rezeptbasierte Migration",
    practiceGoal:
      "Wiederholbare Quellcode- oder Build-Transformationen mit passenden OpenRewrite-Rezepten durchgeführt",
  },
  "playwright-for-web-flows/browser-flows": {
    topicTitle: "Webabläufe mit Playwright prüfen",
    subtopicTitle: "Sichtbares Browserverhalten",
    practiceGoal:
      "Webabläufe mit Playwright-Locators und Assertions im Browser geprüft",
  },
  "web-xss-and-safe-dom/safe-output": {
    topicTitle:
      "Web-Sicherheitsrisiken wie XSS und unsichere DOM-Nutzung erkennen",
    subtopicTitle: "Kontextgerechte Ausgabe",
    practiceGoal:
      "Nicht vertrauenswürdige Daten passend zum Ausgabekontext behandelt und sichere DOM-Schnittstellen verwendet",
  },
  "technical-documentation-generation/api-documentation": {
    topicTitle: "Java-API-Dokumentation gezielt erzeugen",
    subtopicTitle: "Geprüfte API-Dokumentation",
    practiceGoal:
      "Java-API-Dokumentation aus Quellen und Kommentaren mit passender JDK-Version erzeugt und geprüft",
  },
  "dependency-security-assessment/dependency-selection": {
    topicTitle: "Abhängigkeiten und Sicherheitslücken risikobasiert bewerten",
    subtopicTitle: "Abhängigkeiten bewerten",
    practiceGoal:
      "Abhängigkeiten nach Nutzen, Einsatzbereich, Lizenz und Wartungsaufwand bewertet",
  },
  "dependency-security-assessment/vulnerability-triage": {
    topicTitle: "Abhängigkeiten und Sicherheitslücken risikobasiert bewerten",
    subtopicTitle: "Schwachstellen priorisieren",
    practiceGoal:
      "Bekannte Schwachstellen nach Auswirkung und Erreichbarkeit priorisiert",
  },
  "bug-triage-and-pr-automation/triage-and-regression": {
    topicTitle: "Bug-Triage bis zum PR schrittweise automatisieren",
    subtopicTitle: "Triage und Reproduktion",
    practiceGoal:
      "Einen Bug eingeordnet, reproduziert und mit einem Regressionstest abgesichert",
  },
  "bug-triage-and-pr-automation/branch-review-pr": {
    topicTitle: "Bug-Triage bis zum PR schrittweise automatisieren",
    subtopicTitle: "Kontrollierte PR-Erstellung",
    practiceGoal:
      "Eine begrenzte Änderung über Branch, Review und PR mit überprüfbaren Übergängen bearbeitet",
  },
  "coding-harness-design/durable-runs": {
    topicTitle: "Agenten-Harness mit technischen Grenzen gestalten",
    subtopicTitle: "Wiederaufnahme und Memory",
    practiceGoal:
      "Lange Agentenläufe mit gespeicherten Sitzungen, Wiederaufnahme und getrenntem Ablaufzustand und Memory gestaltet",
  },
  "focused-git-commits/selective-staging": {
    topicTitle: "Git-Commits klein und nachvollziehbar halten",
    subtopicTitle: "Gezielte Staging-Auswahl",
    practiceGoal:
      "Zusammengehörige Dateien oder Änderungen gezielt für einen Commit ausgewählt",
  },
  "focused-git-commits/coherent-commit": {
    topicTitle: "Git-Commits klein und nachvollziehbar halten",
    subtopicTitle: "Nachvollziehbarer Commit",
    practiceGoal:
      "Eine logisch zusammengehörige Änderung mit aussagekräftiger Commit-Beschreibung festgehalten",
  },
});

export type ResolvedRequirement = RequirementLabel & {
  readonly published: boolean;
};

export function isPublished(
  requirement: Requirement,
  topicReferences: readonly TopicReference[],
): boolean {
  return topicReferences.some(
    (topic) =>
      topic.id === requirement.topicId &&
      topic.subtopics.some(
        (subtopic) => subtopic.id === requirement.subtopicId,
      ),
  );
}

export function resolveRequirement(
  requirement: Requirement,
  topicReferences: readonly TopicReference[],
  labels: Readonly<Record<string, RequirementLabel>> = retiredRequirementLabels,
): ResolvedRequirement | null {
  const topic = topicReferences.find((item) => item.id === requirement.topicId);
  const subtopic = topic?.subtopics.find(
    (item) => item.id === requirement.subtopicId,
  );
  if (topic && subtopic)
    return {
      topicTitle: topic.title,
      subtopicTitle: subtopic.title,
      practiceGoal: subtopic.practiceGoal,
      published: true,
    };
  const retired = labels[requirementKey(requirement)];
  return retired ? { ...retired, published: false } : null;
}
