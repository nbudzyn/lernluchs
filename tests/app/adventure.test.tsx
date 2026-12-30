import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "../../src/app/App";
import { topicReferences } from "../../src/verticals/topics/data";
import {
  adventureRequirements,
  publishedEditionRequirements,
  retiredRequirementLabels,
} from "../../src/verticals/architecture-adventure/data";
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "");
});
afterEach(cleanup);
describe("adventure composition", () => {
  it.each(["support", "warehouse", "steampunk"])(
    "connects every %s decision to a current practice goal",
    (adventureId) => {
      const requirements = adventureRequirements.filter(
        (requirement) =>
          ("adventureId" in requirement
            ? requirement.adventureId
            : "support") === adventureId,
      );
      expect(requirements.length).toBeGreaterThan(0);
      for (const requirement of requirements) {
        const topic = topicReferences.find(
          (item) => item.id === requirement.topicId,
        );
        expect.soft(topic, requirement.topicId).toBeTruthy();
        const subtopic = topic?.subtopics.find(
          (item) => item.id === requirement.subtopicId,
        );
        expect
          .soft(
            subtopic?.practiceGoal,
            `${requirement.topicId}/${requirement.subtopicId}`,
          )
          .toBeTruthy();
        expect
          .soft(
            subtopic?.practiceGoal,
            `${requirement.topicId}/${requirement.subtopicId}`,
          )
          .not.toMatch(/vertr[aä]g|(?<!IDE-)werkzeug/i);
      }
    },
  );
  it("covers every public practice goal across current editions", () => {
    const uncovered = topicReferences.flatMap((topic) =>
      topic.subtopics
        .filter(
          (subtopic) =>
            !adventureRequirements.some(
              (requirement) =>
                requirement.topicId === topic.id &&
                requirement.subtopicId === subtopic.id,
            ),
        )
        .map((subtopic) => `${topic.id}/${subtopic.id}`),
    );
    expect(
      uncovered,
      "Redaktionelle Lücken im aktuellen Themenbestand",
    ).toEqual([]);
  });
  it("uses separate requirements for usability, presentation and accessibility in current editions", () => {
    const ui = adventureRequirements
      .filter((r) => r.topicId === "ui-design-system-workflow")
      .map((r) => r.subtopicId);
    expect
      .soft(ui)
      .toEqual(
        expect.arrayContaining(["usability", "presentation", "accessibility"]),
      );
    expect.soft(ui).not.toContain("visual-review");
  });
  const livesInCatalog = (requirement: {
    topicId: string;
    subtopicId: string;
  }) =>
    topicReferences.some(
      (topic) =>
        topic.id === requirement.topicId &&
        topic.subtopics.some(
          (subtopic) => subtopic.id === requirement.subtopicId,
        ),
    );
  it("labels every requirement of every published edition from the catalog or a frozen entry", () => {
    expect(
      publishedEditionRequirements.map(
        (edition) => `${edition.adventureId}@${edition.contentVersion}`,
      ),
    ).toEqual([
      "support@1",
      "support@2",
      "support@3",
      "warehouse@1",
      "steampunk@1",
      "steampunk@2",
      "support@4",
      "warehouse@2",
      "steampunk@3",
    ]);
    const unlabelled = publishedEditionRequirements.flatMap((edition) =>
      edition.requirements
        .filter((requirement) => {
          const living = livesInCatalog(requirement);
          const frozen =
            retiredRequirementLabels[
              `${requirement.topicId}/${requirement.subtopicId}`
            ];
          return (
            !living &&
            !(frozen?.topicTitle && frozen.subtopicTitle && frozen.practiceGoal)
          );
        })
        .map(
          (requirement) =>
            `${edition.adventureId}@${edition.contentVersion}: ${requirement.topicId}/${requirement.subtopicId}`,
        ),
    );
    expect(
      unlabelled,
      "Jede Voraussetzung einer veröffentlichten Fassung braucht das lebende Praxisziel oder eine eingefrorene Bezeichnung.",
    ).toEqual([]);
  });
  it("opens the linked topic through active filters and unlocks the choice after marking its goal", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
      target: { value: "kein-treffer-xyz" },
    });
    expect(
      screen.queryByRole("button", { name: "Architektur-Abenteuer" }),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    fireEvent.click(
      screen.getByRole("button", {
        name: "Zum Thema: EARS: Anforderungen präzise formulieren",
      }),
    );
    expect(
      screen.getByRole("article", {
        name: "EARS: Anforderungen präzise formulieren",
      }),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("checkbox", {
        name: "Anforderungen für den Agenten mit passenden EARS-Satzmustern präzisiert",
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Zur Geschichte" }));
    const choice = screen.getByRole("button", {
      name: "Erst klären, was eine gute Antwort ist",
    });
    expect(choice.hasAttribute("disabled")).toBe(false);
    fireEvent.click(choice);
    expect(
      screen.getByRole("heading", {
        name: "„Hilfreich“ reicht als Anforderung nicht.",
      }),
    ).toBeTruthy();
  });

  it("returns an information area into the story and still opens the next topic from there", () => {
    const topic = "EARS: Anforderungen präzise formulieren";
    render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    fireEvent.click(
      screen.getByRole("button", { name: `Zum Thema: ${topic}` }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Hilfe öffnen" }));
    expect(screen.getByRole("region", { name: "Hilfe" })).toBeTruthy();
    // Der Rückweg des Informationsbereichs führt in die Geschichte, nicht in die
    // Themenübersicht – und nur dieser eine Rückweg steht bereit.
    expect(
      screen.queryByRole("button", { name: "Zur Themenübersicht" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Zur Geschichte" }));
    fireEvent.click(
      screen.getByRole("button", { name: `Zum Thema: ${topic}` }),
    );
    expect(
      screen.queryByRole("region", { name: "Hilfe" }),
      "Das angeforderte Thema verdrängt den offenen Informationsbereich.",
    ).toBeNull();
    expect(screen.getByRole("article", { name: topic })).toBeTruthy();
  });
});

// Festgeschriebene lokale Speicherstände vor der Umstellung, auch ohne Fassungsangabe.
it.each([
  {
    first: "clarify-behavior",
    choice: "FAQ-Suche und geprüfte Antwortvorschläge zuverlässig machen",
    next: "keep-small",
  },
  {
    contentVersion: 2,
    first: "clarify-behavior",
    choice: "FAQ-Suche und geprüfte Antwortvorschläge zuverlässig machen",
    next: "keep-small",
  },
  {
    contentVersion: 3,
    first: "clarify-behavior",
    choice: "FAQ-Suche und geprüfte Antwortvorschläge zuverlässig machen",
    next: "keep-small",
  },
  {
    adventureId: "warehouse",
    contentVersion: 1,
    first: "warehouse-define-receipt",
    choice: "Zuerst einen verlässlichen Wareneingang liefern",
    next: "warehouse-limit-scope",
  },
  {
    adventureId: "steampunk",
    contentVersion: 1,
    first: "steampunk-follow-ada",
    choice: "Den unterbrochenen Pumpengang aus bestätigten Ständen aufnehmen",
    next: "steampunk-recover-pumps",
  },
  {
    adventureId: "steampunk",
    contentVersion: 2,
    first: "steampunk-follow-ada",
    choice: "Den unterbrochenen Pumpengang aus bestätigten Ständen aufnehmen",
    next: "steampunk-recover-pumps",
  },
] as const)(
  "pages through and continues stored $first version $contentVersion without new ticks",
  (fixture) => {
    const { first, choice, next, ...edition } = fixture;
    const key = "lernluchs.architecture-adventure.v1";
    const story = {
      ...edition,
      id: "existing",
      name: "Bisheriger Weg",
      decisions: [first],
    };
    const saved = { version: 1, treeVersion: 1, stories: [story] };
    localStorage.setItem(key, JSON.stringify(saved));
    render(<App />);
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }));
    click("Architektur-Abenteuer");
    expect(screen.getByRole("button", { name: choice })).toBeTruthy();
    click("Vorheriger Schritt");
    expect(
      screen.getByRole("heading", { name: "Deine Entscheidung" }),
    ).toBeTruthy();
    click("Nächster besuchter Schritt");
    expect(JSON.parse(localStorage.getItem(key)!)).toEqual(saved);
    click(choice);
    expect(JSON.parse(localStorage.getItem(key)!)).toEqual({
      ...saved,
      stories: [{ ...story, decisions: [first, next] }],
    });
  },
);
