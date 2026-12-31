import {
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { App } from "../../src/app/App";
import { practiceReferences } from "../../src/verticals/topics";
import { useProjects } from "../../src/verticals/project-planning";

afterEach(cleanup);

describe("App", () => {
  it("locks a goal once for all implementing projects and links them in tab order", async () => {
    const goal = practiceReferences[0];
    const ref = { topicId: goal.topicId, subtopicId: goal.subtopicId };
    const projects = ["Nordkai", "Werkstatt", "Nordkai", "Geplant"].map(
      (name, i) => ({
        id: String(i),
        name,
        start: `202${i}-01-01`,
        assignments: [{ ...ref, planned: true, implemented: i !== 3 }],
      }),
    );
    const storage = "lernluchs.projects.v1";
    localStorage.setItem(storage, JSON.stringify(projects));
    try {
      render(<App />);
      fireEvent.click(screen.getByRole("button", { name: "Themen" }));
      fireEvent.click(screen.getByRole("button", { name: goal.topic }));
      const checkbox = screen.getByRole("checkbox", {
        name: goal.text,
      }) as HTMLInputElement;
      const row = within(checkbox.closest("li")!);
      expect(row.queryByText("Geplant")).toBeNull();
      expect(row.queryAllByRole("button").map((b) => b.textContent)).toEqual([
        "Nordkai",
        "Werkstatt",
        "1 weiteren",
      ]);
      expect(
        screen.getAllByText(/im jeweiligen Projekt zurücknehmen/),
      ).toHaveLength(1);
      expect.soft(checkbox.checked).toBe(true);
      expect.soft(checkbox.disabled).toBe(true);
      expect(
        row.queryByRole("img", { name: "Durch Projektumsetzung gesperrt" }),
      ).toBeTruthy();
      expect
        .soft(screen.queryByRole("img", { name: /^Praxisziele: 1 von / }))
        .toBeTruthy();
      expect(localStorage.getItem(storage)).toBe(JSON.stringify(projects));
      fireEvent.click(row.getByText("1 weiteren"));
      fireEvent.click(row.getAllByText("Nordkai")[1]);
      expect(screen.getByRole("heading", { name: "Nordkai" })).toBeTruthy();
      fireEvent.click(
        screen.getByRole("checkbox", { name: "Umgesetzt: " + goal.text }),
      );
      expect(
        JSON.parse(localStorage.getItem(storage)!).find(
          (p: { id: string }) => p.id === "0",
        ).assignments[0].implemented,
      ).toBe(false);
      fireEvent.click(
        screen.getByRole("button", { name: "← Zurück zum Thema" }),
      );
      expect(await screen.findByRole("checkbox", { name: goal.text })).toBe(
        checkbox,
      );
      expect(row.queryByText("1 weiteren")).toBeNull();
      expect(checkbox.checked).toBe(true);
      expect(checkbox.disabled).toBe(true);
      expect(
        localStorage.getItem("lernluchs.practice-goal-completion.v1"),
      ).toBeNull();
      expect(row.getByText("Nordkai")).toBeTruthy();
      fireEvent.click(screen.getByRole("button", { name: "Projekte" }));
      fireEvent.click(screen.getAllByRole("button", { name: "Nordkai" })[1]);
      fireEvent.click(
        screen.getByRole("checkbox", { name: "Umgesetzt: " + goal.text }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Themenübersicht" }));
      await screen.findByRole("checkbox", { name: goal.text });
      expect(row.getByText("1 weiteren").getAttribute("aria-expanded")).toBe(
        "false",
      );
      expect(renderHook(useProjects).result.current.implementedGoals).toEqual([
        ref,
      ]);
    } finally {
      localStorage.clear();
    }
  });
  it("composes the public foundation topic overview", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /^Lernluchs KI$/ }),
    ).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Themen" })).toBeTruthy();
    const navigation = within(
      screen.getByRole("group", { name: "Lernbereiche" }),
    );
    expect(
      navigation.getAllByRole("button").map((button) => button.textContent),
    ).toEqual([
      "Themenübersicht",
      "Projekte",
      "Architektur-Abenteuer",
      "Hilfe",
      "Impressum",
    ]);
    expect(navigation.getByRole("button", { pressed: true }).textContent).toBe(
      "Themenübersicht",
    );
    fireEvent.click(screen.getByRole("button", { name: "Projekte" }));
    expect(navigation.getByRole("button", { pressed: true }).textContent).toBe(
      "Projekte",
    );
    expect(
      screen.getByRole("heading", { name: /^Lernluchs KI$/ }),
    ).toBeTruthy();
  });

  it("starts a check from the list without opening the topic and returns after cancellation", () => {
    render(<App />);
    expect(screen.queryByRole("article")).toBeNull();
    fireEvent.click(
      screen.getByRole("button", {
        name: "Lerncheck starten: Mensch und KI: Verantwortung bleibt menschlich",
      }),
    );
    expect(
      screen.getByRole("heading", { name: /^Lernluchs KI$/ }),
    ).toBeTruthy();
    expect(screen.getByText("Frage 1 von 5")).toBeTruthy();
    expect(screen.queryByRole("article")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Abbrechen" }));
    expect(screen.getByRole("navigation", { name: "Themen" })).toBeTruthy();
    expect(screen.queryByText("Frage 1 von 5")).toBeNull();
  });

  it("keeps an independently selected topic and path filter through a check", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Themen" }));
    fireEvent.click(
      screen.getByRole("button", {
        name: "Mensch und KI: Verantwortung bleibt menschlich",
      }),
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: "Lernpfade von Mensch und KI: Verantwortung bleibt menschlich filtern",
      }),
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: "Lerncheck starten: Spec-Driven Development mit OpenSpec, Spec Kit und Kiro",
      }),
    );
    expect(screen.getByText("Frage 1 von 5")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Abbrechen" }));
    expect(
      screen.getByRole("article", {
        name: "Mensch und KI: Verantwortung bleibt menschlich",
      }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("button", {
          name: "Lernpfade von Mensch und KI: Verantwortung bleibt menschlich filtern",
        })
        .getAttribute("aria-pressed"),
    ).toBe("true");
  });
});
