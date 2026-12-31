import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { App } from "../../src/app/App";
import { practiceReferences } from "../../src/verticals/topics";
beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  localStorage.clear();
  window.history.replaceState(null, "");
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}
function create(name: string) {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: name } });
  click("Projekt anlegen");
}
it("plans and implements independently and carries experience over to a new project", () => {
  render(<App />);
  const tab = screen.queryByRole("button", { name: "Projekte" });
  expect(tab).toBeTruthy();
  fireEvent.click(tab!);
  create(" A ");
  const checks = () =>
    Array.from(
      document.querySelectorAll<HTMLInputElement>(
        'input[aria-label^="Umgesetzt:"]',
      ),
    );
  expect(checks()).toHaveLength(116);
  const first = checks()[0];
  fireEvent.click(first);
  fireEvent.click(
    document.querySelectorAll('input[aria-label^="Vorgesehen:"]')[1],
  );
  expect(screen.getByText("1 offen · 1 umgesetzt")).toBeTruthy();
  expect(checks()[0]).toBe(first);
  click("Projekte anzeigen");
  click("Neues Projekt");
  create("B");
  expect(checks()[0].getAttribute("aria-label")).toContain("Behauptungen");
  click("Anwendung");
  fireEvent.click(screen.getByRole("radio", { name: "Bereits angewendet" }));
  expect(checks()).toHaveLength(1);
  expect(screen.getByText(/^Anwendung: Bereits angewendet/)).toBeTruthy();
  expect(localStorage.getItem("lernluchs.practice-focus-filter.v1")).toBeNull();
  click("Anwendung: Bereits angewendet entfernen");
  expect(checks()).toHaveLength(116);
  expect(screen.getByText(/Umgesetzt in A/)).toBeTruthy();
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw Error();
  });
  fireEvent.click(checks()[0]);
  expect(screen.getByRole("alert").textContent).toContain("gespeichert");
  expect((checks()[0] as HTMLInputElement).checked).toBe(false);
});
it("switches drafts when editing a different project", () => {
  render(<App />);
  click("Projekte");
  fireEvent.change(screen.getByLabelText("Startdatum"), {
    target: { value: "2026-02-01" },
  });
  create("A");
  click("Projekte anzeigen");
  click("Neues Projekt");
  fireEvent.change(screen.getByLabelText("Startdatum"), {
    target: { value: "2026-02-02" },
  });
  create("B");
  click("Projekte anzeigen");
  click("Bearbeiten: A");
  click("Bearbeiten: B");
  expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("B");
  expect((screen.getByLabelText("Startdatum") as HTMLInputElement).value).toBe(
    "2026-02-02",
  );
});
it("names the overview region without repeating the area heading", () => {
  render(<App />);
  click("Projekte");
  create("A");
  click("Projekte anzeigen");
  const overview = screen.getByRole("region", { name: "Projekte" });
  expect(
    within(overview).queryByRole("heading", { name: "Projekte" }),
  ).toBeNull();
  expect(
    within(overview).getByRole("button", { name: "Neues Projekt" }),
  ).toBeTruthy();
  click("Neues Projekt");
  expect(
    within(overview).getByRole("heading", {
      level: 2,
      name: "Projekt anlegen",
    }),
  ).toBeTruthy();
});
it("offers the targeted return only after entering from a practice goal", async () => {
  const goal = practiceReferences[0];
  localStorage.setItem(
    "lernluchs.projects.v1",
    JSON.stringify([
      {
        id: "0",
        name: "Nordkai",
        start: "2026-01-01",
        assignments: [
          {
            topicId: goal.topicId,
            subtopicId: goal.subtopicId,
            planned: true,
            implemented: true,
          },
        ],
      },
    ]),
  );
  render(<App />);
  click("Projekte");
  expect(screen.queryByRole("button", { name: "← Zurück" })).toBeNull();
  expect(
    screen.queryByRole("button", { name: "← Zurück zum Thema" }),
  ).toBeNull();
  click("Themenübersicht");
  await screen.findByRole("button", { name: "Themen" });
  click("Themen");
  click(goal.topic);
  const goalItem = screen
    .getByRole("checkbox", { name: goal.text })
    .closest("li") as HTMLElement;
  click("Nordkai");
  expect(
    await screen.findByRole("button", { name: "← Zurück zum Thema" }),
  ).toBeTruthy();
  click("← Zurück zum Thema");
  await screen.findByRole("checkbox", { name: goal.text });
  expect(
    screen.queryByRole("button", { name: "← Zurück zum Thema" }),
  ).toBeNull();
  expect(
    within(goalItem).getByRole("button", { name: "Nordkai" }),
  ).toBeTruthy();
});

it("narrows the goal cards to its own criteria and undoes each chip alone", () => {
  render(<App />);
  click("Projekte");
  create("Portal");
  const cards = () =>
    Array.from(
      document.querySelectorAll<HTMLInputElement>(
        'input[aria-label^="Vorgesehen:"]',
      ),
    );
  expect(cards()).toHaveLength(116);
  expect(screen.getByText("116 Praxisziele")).toBeTruthy();
  fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
    target: { value: "Behauptungen" },
  });
  const hits = cards().length;
  expect(hits).toBeGreaterThan(0);
  expect(hits).toBeLessThan(116);
  expect(screen.getByText(`${hits} von 116 Praxiszielen passen`)).toBeTruthy();
  click("Schwerpunkte");
  fireEvent.click(screen.getByRole("checkbox", { name: "Mit KI entwickeln" }));
  click("Schwerpunkte");
  expect(screen.getByText(/^Schwerpunkt: Mit KI entwickeln/)).toBeTruthy();
  click("Schwerpunkt: Mit KI entwickeln entfernen");
  click("Schnellfilter: Behauptungen entfernen");
  expect(cards()).toHaveLength(116);
});
it("keeps the project criteria out of the shared entries and without learning paths", () => {
  render(<App />);
  click("Projekte");
  create("Portal");
  fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
    target: { value: "Agent" },
  });
  click("Schwerpunkte");
  fireEvent.click(screen.getByRole("checkbox", { name: "Mit KI entwickeln" }));
  click("Schwerpunkte");
  click("Anwendung");
  fireEvent.click(screen.getByRole("radio", { name: "Noch nie angewendet" }));
  expect(localStorage.getItem("lernluchs.practice-focus-filter.v1")).toBeNull();
  expect(localStorage.getItem("lernluchs.learning-path-filter.v1")).toBeNull();
  expect(
    document.querySelectorAll('[data-goalfilter="learning-path-trigger"]'),
  ).toHaveLength(0);
  click("Alle Filter aufheben");
  expect(
    Array.from(document.querySelectorAll('input[aria-label^="Vorgesehen:"]')),
  ).toHaveLength(116);
});

// Der durchgehende Rundlauf aus Themenbesuch, innerem Themenwechsel und beiden
// Rückwegen braucht echtes Browser-Verlaufsverhalten; er liegt in
// e2e/app/projects.spec.ts.
