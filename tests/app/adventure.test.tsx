import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "../../src/app/App";
import { topicReferences } from "../../src/verticals/topics/data";
import { adventureRequirements } from "../../src/verticals/architecture-adventure/data";
beforeEach(() => localStorage.clear());
afterEach(cleanup);
describe("adventure composition", () => {
  it("connects every decision to an existing public subtopic and practice goal", () => {
    expect(adventureRequirements.length).toBeGreaterThan(0);
    for (const requirement of adventureRequirements) {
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
    }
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
        name: "‚Hilfreich‘ reicht als Anforderung nicht.",
      }),
    ).toBeTruthy();
  });
});
