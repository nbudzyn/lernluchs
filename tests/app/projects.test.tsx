import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { App } from "../../src/app/App";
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
  fireEvent.change(screen.getByLabelText("Anwendung"), {
    target: { value: "used" },
  });
  expect(checks()).toHaveLength(1);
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
