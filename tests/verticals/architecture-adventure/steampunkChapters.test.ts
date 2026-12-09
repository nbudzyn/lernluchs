import { expect, it } from "vitest";
import { adventures } from "../../../src/verticals/architecture-adventure/adventures";
import type { Chapter } from "../../../src/verticals/architecture-adventure/contracts";

it("distributes learning choices through its own plot instead of copying either existing adventure", () => {
  const current = (id: string) => {
    const adventure = adventures.find((item) => item.id === id)!;
    return adventure.versions[adventure.currentVersion]!;
  };
  const decisions = (chapters: readonly Chapter[]) =>
    chapters
      .filter((chapter) => chapter.choices.length)
      .map((chapter) =>
        chapter.choices
          .map(
            (choice) =>
              `${choice.requirement.topicId}/${choice.requirement.subtopicId}`,
          )
          .sort()
          .join("|"),
      );
  const steampunk = current("steampunk");
  const alternatives = decisions(steampunk);
  for (const other of ["support", "warehouse"]) {
    const existing = new Set(decisions(current(other)));
    const copied = alternatives.filter((choice) => existing.has(choice));
    expect(
      copied.length / alternatives.length,
      `copied decision groupings from ${other}`,
    ).toBeLessThan(0.25);
    expect(
      steampunk[0].choices.map((choice) => choice.requirement),
    ).not.toEqual(
      current(other)[0].choices.map((choice) => choice.requirement),
    );
  }
});

it("offers a complete steampunk journey with distinct returns and substantial scenes", () => {
  const adventure = adventures.find((item) => item.id === "steampunk");
  expect(adventure, "third adventure").toBeDefined();
  if (!adventure) return;
  const chapters = adventure.versions[adventure.currentVersion]!;
  const byId = new Map(chapters.map((chapter) => [chapter.id, chapter]));
  expect(byId.size).toBe(chapters.length);
  const seen = new Set<string>();
  const transitions = new Set<string>();
  const lengths: number[] = [];
  let decisions = 0;
  let events = 0;
  function walk(id: string, depth: number) {
    expect(seen.has(id), `cycle or merged branch ${id}`).toBe(false);
    if (seen.has(id)) return;
    seen.add(id);
    const chapter = byId.get(id);
    expect(chapter, id).toBeDefined();
    if (!chapter) return;
    expect.soft(chapter.paragraphs.join(" ").length, id).toBeGreaterThan(100);
    const prose = [
      chapter.title,
      ...chapter.paragraphs,
      ...chapter.choices.flatMap((choice) => [
        choice.title,
        choice.consequence,
      ]),
    ].join(" ");
    expect
      .soft(prose, id)
      .not.toMatch(
        /\b(?:Prompt|Coding|Browser|Software|App|API|Java|Spring|LangChain4j|MCP|Token|Deployment|Repository|Commit|Framework|Dashboard|Chatbot|KI)\b/i,
      );
    if (chapter.choices.length) {
      decisions++;
      expect.soft(chapter.choices.length, id).toBeGreaterThanOrEqual(2);
      expect.soft(chapter.choices.length, id).toBeLessThanOrEqual(5);
    }
    if (chapter.continuation) events++;
    const next = chapter.continuation
      ? [chapter.continuation]
      : chapter.choices;
    if (!next.length) lengths.push(depth);
    for (const transition of next) {
      expect.soft(transitions.has(transition.id), transition.id).toBe(false);
      transitions.add(transition.id);
      walk(transition.next, depth + 1);
    }
  }
  walk(chapters[0].id, 1);
  expect(seen.size).toBe(chapters.length);
  expect(lengths.length).toBeGreaterThan(8);
  expect(Math.min(...lengths)).toBeGreaterThanOrEqual(12);
  expect(Math.max(...lengths)).toBeLessThanOrEqual(30);
  expect(decisions).toBeGreaterThanOrEqual(40);
  expect(events).toBeGreaterThanOrEqual(80);
});
