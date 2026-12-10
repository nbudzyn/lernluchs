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
    "connects every %s decision and covers every public practice goal",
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
          .not.toMatch(/vertr[aä]g|werkzeug/i);
      }
      const uncovered = topicReferences.flatMap((topic) =>
        topic.subtopics
          .filter(
            (subtopic) =>
              !requirements.some(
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
    },
  );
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
        name: "Anforderungen mit passenden EARS-Satzmustern präzisiert",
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
});
