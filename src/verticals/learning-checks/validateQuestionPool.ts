import type { Question } from "../../shared/question";

import type { SourceOwner } from "./sourceOwner";

// Approved existing-pool minima after removing context-dependent questions.
// New pools still require 25 questions; these exceptions do not permit further shrinkage.
const reviewedPoolMinimums = new Map<string, number>([
  ["human-ai-responsibility", 24],
  ["agents-md", 24],
  ["ears-requirements", 22],
  ["research-plan-tasks", 24],
  ["archunit-for-java-architecture", 24],
  ["design-and-legacy-specification", 7],
  ["context-selection-and-reset", 24],
  ["codegraphs-for-large-repos", 13],
  ["token-efficiency-tools", 23],
  ["automation-value-and-gates", 19],
  ["agent-context-handoffs", 20],
  ["agent-tool-and-mcp-permissions", 20],
  ["refactorings-and-migrations-with-openrewrite", 5],
  ["compare-parallel-and-serial-agent-work", 21],
  ["coding-harness-design", 12],
  ["versioned-library-docs-with-context7", 24],
]);

export function validateQuestionPool(
  item: SourceOwner,
  questions: readonly Question[],
): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  const minimum = reviewedPoolMinimums.get(item.id) ?? 25;
  if (questions.length < minimum)
    errors.push(`${item.id}: fewer than ${minimum} questions`);

  for (const question of questions) {
    if (!question.id.trim() || seen.has(question.id))
      errors.push(
        `${item.id}: invalid or duplicate question ID ${question.id}`,
      );
    seen.add(question.id);
    if (!question.prompt.trim()) errors.push(`${question.id}: missing prompt`);
    if (question.options.length < 3 || question.options.length > 5)
      errors.push(`${question.id}: expected three to five options`);
    if (question.options.filter((option) => option.correct).length !== 1)
      errors.push(`${question.id}: expected exactly one correct option`);

    const optionIds = new Set<string>();
    for (const option of question.options) {
      if (!option.id.trim() || optionIds.has(option.id))
        errors.push(`${question.id}: duplicate or empty option ID`);
      optionIds.add(option.id);
      if (!option.text.trim() || !option.explanation.trim())
        errors.push(`${question.id}/${option.id}: missing text or explanation`);
      if (
        !item.sources.some(
          (source) =>
            option.sourceUrl === source.url ||
            option.sourceUrl.startsWith(`${source.url}#`),
        )
      ) {
        errors.push(
          `${question.id}/${option.id}: source is not attached to topic`,
        );
      }
    }
  }
  return errors;
}
