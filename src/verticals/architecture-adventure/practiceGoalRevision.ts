import type { Chapter, Requirement } from "./contracts";
import type { AdditionalBranch } from "./contentUpdates";
import { requirementKey } from "./requirementLabels";

// Nur für die neuen Fassungen. Die Zuordnung gilt für die Handlung,
// niemals für gespeicherte Haken oder bereits gelesene Fassungen.
const replacement: Readonly<Record<string, string>> = {
  "problem-understanding-and-change-boundaries/discovery": "agent-brief",
  "problem-understanding-and-change-boundaries/scope-and-acceptance":
    "agent-scope",
  "domain-language-and-complexity/domain-language": "agent-vocabulary",
  "domain-language-and-complexity/simple-responsibilities": "module-scope",
  "design-and-legacy-specification/observed-behavior": "verify-ai-claims",
  "design-and-legacy-specification/design-sketch": "ai-sketch",
  "standards-and-constraint-rationale/applicable-rules": "agent-guidance",
  "standards-and-constraint-rationale/enforced-constraints": "agent-rule-check",
  "project-documentation-and-checklists/definition-of-done": "agent-done",
  "open-knowledge-format/knowledge-bundle": "agent-bundle",
  "ears-requirements/requirement-patterns": "agent-ears",
  "research-plan-tasks/plan-and-tasks": "agent-tasks",
  "context-selection-and-reset/context-reset": "reconcile-context",
  "java-ai-applications/structured-memory-retrieval": "retrieve-passages",
  "rag-pipelines/grounded-access": "document-access",
  "ai-content-provenance-and-disclosure/disclosure": "visible-disclosure",
  "web-security-baseline/risk-baselines": "agent-security-requirements",
  "web-security-baseline/security-controls": "verify-agent-security",
  "spec-driven-development-openspec/openspec": "openspec-acceptance",
  "spec-driven-development-openspec/spec-kit": "spec-kit-acceptance",
  "spec-driven-development-openspec/kiro": "kiro-acceptance",
  "spec-driven-development-openspec/spec-code-alignment": "agent-spec-check",
  "codegraphs-for-large-repos/codegraph": "agent-search-scope",
  "codegraphs-for-large-repos/complementary-access": "agent-code-search",
  "ui-design-system-workflow/design-components": "agent-design-input",
  "ui-design-system-workflow/component-states": "compare-agent-states",
  "ui-design-system-workflow/visual-review": "presentation",
  "module-boundaries-and-public-interfaces/encapsulation": "agent-interface",
  "tdd-for-domain-behavior/red-green-refactor": "agent-tdd",
  "test-strength-and-assertions/properties": "extend-ai-tests",
  "test-strength-and-assertions/mutation": "mutation-ai-tests",
  "test-strength-and-assertions/assertions": "check-ai-assumptions",
  "archunit-for-java-architecture/architecture-tests": "agent-archunit",
  "git-worktrees-for-isolated-changes/isolated-checkouts": "agent-worktrees",
  "versioned-library-docs-with-context7/versioned-docs": "verify-agent-api",
  "token-efficiency-tools/concise-responses": "concise-replies",
  "refactorings-and-migrations-with-openrewrite/recipe-migration":
    "agent-recipe",
  "playwright-for-web-flows/browser-flows": "agent-browser-flow",
  "web-xss-and-safe-dom/safe-output": "review-ai-dom",
  "technical-documentation-generation/api-documentation": "agent-api-reference",
  "dependency-security-assessment/dependency-selection": "agent-dependency",
  "dependency-security-assessment/vulnerability-triage":
    "review-agent-priority",
  "bug-triage-and-pr-automation/triage-and-regression": "agent-regression",
  "bug-triage-and-pr-automation/branch-review-pr": "agent-pr",
  "coding-harness-design/durable-runs": "resume-run",
  "focused-git-commits/selective-staging": "stage-agent-diff",
  "focused-git-commits/coherent-commit": "split-agent-diff",
};
type Revision = {
  subtopicId: string;
  action?: string;
  consequence?: string;
  append?: string;
  ending?: string;
};
const byChapter: Readonly<Record<string, Revision & { from: string }>> = {
  "v3-approval-preview": {
    from: "visual-review",
    subtopicId: "usability",
    action: "Bestätigen und Ablehnen in der Vorschau ausprobieren",
    consequence:
      "Du lässt Lea beide Wege mit einer Testnachricht durchspielen. Beim Ablehnen bleibt der Entwurf stehen. Ihr korrigiert die Rückmeldung, bis Lea jederzeit erkennt, ob eine Nachricht versandt wurde.",
  },
  "warehouse-recall-preview": {
    from: "visual-review",
    subtopicId: "presentation",
    action: "Die Chargennummer bei großer Schrift auf dem Handgerät lesen",
    consequence:
      "Mira vergleicht die Vorschau mit dem Etikett. Die letzten beiden Stellen verschwinden am Rand. Du ersetzt den Platzhalter durch eine lange Kennung und lässt den Text umbrechen.",
  },
  "steampunk-signals-panel": {
    from: "visual-review",
    subtopicId: "accessibility",
    action: "Die Tafel ohne Sicht auf die Griffe erproben",
    consequence:
      "Du deckst die Lampen ab. Ada ertastet die erhabenen Zeichen und hört am Klang, welche Meldung sie ausgewählt hat. Zwei Griffe tragen dieselbe Kerbe. Ihr feilt einen zweiten Ring in den für die Ablehnung.",
  },
  "warehouse-tools": { from: "durable-runs", subtopicId: "persist-state" },
  "steampunk-archive-paths": {
    from: "context-reset",
    subtopicId: "fresh-task",
    action: "Für den unabhängigen Auftrag eine leere Rolle einlegen",
  },
  "warehouse-integration-data": {
    from: "grounded-access",
    subtopicId: "document-freshness",
  },
  "steampunk-signals-coupling": {
    from: "grounded-access",
    subtopicId: "missing-evidence",
    ending:
      "Das Empfangswerk ratterte. Neben der dritten Bake stand „unbelegt“. Ada hielt den Lotsen zurück und schickte eine Laterne zum Außensteg. Erst als das Licht zweimal aufblinkte, trug sie den bestätigten Pegel ein und gab die Fahrrinne frei.",
    action: "Die Lücke im Pegelbericht ausdrücklich vermerken",
    consequence:
      "Du entziehst Amandus den letzten gültigen Beleg. Für die Bake ohne Messung muss er „unbelegt“ drucken. Eine leere Zeile könnte im Turm als Entwarnung gelten.",
  },
  "spring-ending-visible-origin": {
    from: "disclosure",
    subtopicId: "visible-disclosure",
    action: "Im Chat zeigen, wer die Antwort entworfen hat",
    consequence:
      "Über dem Vorschlag steht nun, dass die KI ihn entworfen hat. Lea prüft, ob der Hinweis auch in der schmalen Ansicht vor dem Text erscheint.",
  },
  "knowledge-ending-handover": {
    from: "api-documentation",
    append:
      " Du gibst dem Agenten die geprüfte Fassung als Referenz für den nächsten Auftrag.",
    subtopicId: "agent-api-reference",
    action: "Die geprüfte Java-API-Dokumentation an den Agenten übergeben",
  },
  "warehouse-records-handover": {
    from: "api-documentation",
    append:
      " Du gibst dem Agenten die geprüfte Fassung als Referenz für den nächsten Auftrag.",
    subtopicId: "agent-api-reference",
    action: "Die geprüfte Java-Referenz der Coding-KI bereitstellen",
  },
  "steampunk-signals-brief": {
    from: "api-documentation",
    subtopicId: "agent-api-reference",
    append: " Du legst Amandus die geprüfte Beschreibung ins Lesepult.",
  },
  "small-ending-search": {
    from: "simple-responsibilities",
    subtopicId: "module-scope",
    action: "Den KI-Auftrag auf das Suchmodul begrenzen",
  },
};

function revision(chapterId: string, requirement: Requirement): Revision {
  const specific = byChapter[chapterId];
  if (specific?.from === requirement.subtopicId) return specific;
  return { subtopicId: replacement[requirementKey(requirement)] };
}

export function revisedSteps(steps: readonly Chapter[]): Chapter[] {
  return steps.map((step): Chapter => {
    if (step.continuation) return step;
    return {
      ...step,
      choices: step.choices.map((choice) => {
        const update = revision(step.id, choice.requirement);
        if (!update.subtopicId) return choice;
        return {
          ...choice,
          title: update.action ?? choice.title,
          consequence:
            update.consequence ?? choice.consequence + (update.append ?? ""),
          requirement: { ...choice.requirement, subtopicId: update.subtopicId },
        };
      }),
    };
  });
}

export function revisedBranches(
  branches: readonly AdditionalBranch[],
): AdditionalBranch[] {
  return branches.map((branch) => {
    const update = revision(branch.chapterId, branch);
    if (!update.subtopicId) return branch;
    return {
      ...branch,
      subtopicId: update.subtopicId,
      action: update.action ?? branch.action,
      consequence: update.consequence ?? branch.consequence,
      ending: update.ending ?? branch.ending,
    };
  });
}
export const supportAlternatives: readonly AdditionalBranch[] = [
  {
    chapterId: "v3-approval-tool-result",
    topicId: "java-ai-applications",
    subtopicId: "validated-output",
    action: "Das Antwortformat vor der Freigabe prüfen",
    consequence:
      "Du verlangst Empfänger und Nachricht als getrennte Felder. Ein Test liefert eine Antwort ohne Empfänger.",
    ending:
      "Die Vorschau bleibt gesperrt. Lea sieht, welches Feld fehlt, und fordert einen neuen Entwurf an. Erst als beide Felder die automatische Prüfung bestehen, erscheint die Versandfreigabe.",
  },
  {
    chapterId: "v3-approval-connection",
    topicId: "java-ai-applications",
    subtopicId: "conversation-context",
    action: "Die Rückfrage mit dem bisherigen Gespräch verbinden",
    consequence:
      "Du lässt den Assistenten die letzte Frage im selben Gespräch nachschlagen. Dann öffnest du ein zweites Ticket.",
    ending:
      "Auf „Und wenn es wieder passiert?“ nennt der Assistent im ersten Ticket den gesperrten Zugang. Im zweiten fragt er nach. Lea kann das Gespräch fortsetzen, ohne die Kontodaten erneut anzugeben.",
  },
];
export const warehouseAlternatives: readonly AdditionalBranch[] = [
  {
    chapterId: "warehouse-dispatch-pilot",
    topicId: "token-efficiency-tools",
    subtopicId: "avoid-extra-steps",
    action: "Die doppelte Prüfung desselben Packplans streichen",
    consequence:
      "Cem zeigt dir im Protokoll zwei identische Abrufe. Du lässt den Agenten das erste Ergebnis für dieselbe Fassung nutzen.",
    ending:
      "Der nächste Probelauf braucht einen Abruf weniger. Als Jana eine Position ändert, holt der Agent den neuen Plan. Die Kontrolle vor der Abfahrt bleibt erhalten.",
  },
];
export const steampunkAlternatives: readonly AdditionalBranch[] = [
  {
    chapterId: "steampunk-signals-dispatch",
    topicId: "ai-content-provenance-and-disclosure",
    subtopicId: "machine-marking",
    action:
      "Den Entwurf mit einer lesbaren Lochfolge für die Empfangswerke versehen",
    consequence:
      "Du stanzt vor die Zeilen von Amandus eine eigene Folge. Ada schickt zwei fast gleiche Rollen durch den Leser.",
    ending:
      "Beim Entwurf hebt das Empfangswerk die gelbe Fahne. Die von Ada bestätigte Messung läuft in das Pegelbuch. Selbst im dunklen Turm ordnet der Leser jede Zeile ihrem Ursprung zu.",
  },
];
