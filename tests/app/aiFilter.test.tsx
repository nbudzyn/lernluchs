import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { TopicBrowser } from "../../src/verticals/topics";
import { topicSnapshot } from "../../src/verticals/topics/data";
import { useGoalFilter } from "../../src/verticals/filter";
const topics = topicSnapshot();

const service = { search: vi.fn(), dispose: vi.fn() };
function useTestFilter(input: Parameters<typeof useGoalFilter>[0]) {
  return useGoalFilter({ ...input, createClient: () => service });
}
afterEach(cleanup);

it("combines AI, quick and path filters, restores the draft and clears all filters together", async () => {
  localStorage.setItem("lernluchs.topic-list-view.v1", "topics");
  localStorage.removeItem("lernluchs.learning-path-filter.v1");
  const items = topics.items.slice(0, 3);
  service.search.mockResolvedValue(
    items
      .slice(0, 2)
      .reverse()
      .flatMap((item) =>
        item.subtopics
          .slice(0, 1)
          .map((part) => JSON.stringify([item.id, part.id])),
      ),
  );
  render(
    <TopicBrowser
      useGoalFilter={useTestFilter}
      items={items}
      paths={[
        { name: "Erster Pfad", topicIds: [items[0].id] },
        { name: "Zweiter Pfad", topicIds: [items[2].id] },
      ]}
      supplementaryViews={{ help: <p>Hilfe</p>, imprint: <p>Impressum</p> }}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: items[2].title }));
  fireEvent.click(screen.getByRole("button", { name: "Suche mit KI" }));
  const query = "Frage <script>bleibt Text</script>\nzweite Zeile";
  const input = screen.getByRole("textbox", {
    name: "Deine Frage oder Stichwörter",
  });
  fireEvent.change(input, { target: { value: query } });
  fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
  expect(screen.getByRole("dialog")).toBeTruthy();
  await act(async () => fireEvent.keyDown(input, { key: "Enter" }));
  const list = screen.getByRole("navigation", { name: "Themen" });
  expect(list.querySelectorAll("li").length).toBe(2);
  expect(list.querySelector("li")?.textContent).toContain(items[0].title);
  const quick = screen.getByRole("textbox", { name: "Schnellfilter" });
  fireEvent.change(quick, {
    target: { value: items[0].subtopics[1].practiceGoal },
  });
  expect(list.querySelectorAll("li")).toHaveLength(0);
  expect(document.querySelector(".path-filter-count")?.textContent).toBe(
    "0 / 3 Themen",
  );
  fireEvent.change(quick, {
    target: { value: items[0].subtopics[0].practiceGoal },
  });
  expect(list.querySelectorAll("li")).toHaveLength(1);
  expect(screen.queryByRole("article")).toBeNull();
  expect(document.querySelector(".ai-filter-query")?.textContent).toBe(query);
  expect(document.querySelector(".ai-filter-query script")).toBeNull();
  fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
    target: { value: items[0].title },
  });
  expect(list.querySelectorAll("li").length).toBe(1);
  fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
    target: { value: "" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Filter" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "Erster Pfad" }));
  const second = screen.getByRole("checkbox", { name: "Zweiter Pfad" });
  fireEvent.click(second);
  expect(document.querySelectorAll(".path-name-button")).toHaveLength(0);
  expect(list.querySelectorAll("li")).toHaveLength(2);
  fireEvent.click(second);
  expect(document.querySelectorAll(".path-name-button")).toHaveLength(1);
  fireEvent.click(screen.getByRole("checkbox", { name: "Mit KI entwickeln" }));
  expect(list.querySelectorAll("li").length).toBe(0);
  fireEvent.click(
    screen.getByRole("checkbox", {
      name: "KI auswählen, betreiben und verantworten",
    }),
  );
  expect(list.querySelectorAll("li").length).toBe(1);
  fireEvent.click(screen.getByRole("button", { name: "Suche mit KI" }));
  expect(
    (
      screen.getByRole("textbox", {
        name: "Deine Frage oder Stichwörter",
      }) as HTMLTextAreaElement
    ).value,
  ).toBe(query);
  expect(screen.queryByRole("checkbox", { name: "Zweiter Pfad" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Zurücksetzen" }));
  await act(async () =>
    fireEvent.click(screen.getByRole("button", { name: "Schließen" })),
  );
  expect(document.querySelector(".ai-filter-query")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Filter aufheben" }));
  expect(list.querySelectorAll("li").length).toBe(3);
  localStorage.clear();
});

it("shows real failure details as text after closing and clears them on retry", async () => {
  const details =
    "KI-Modell laden: TypeError: <script>synthetic failure</script>";
  service.search.mockRejectedValueOnce(new Error(details));
  service.search.mockResolvedValue([]);
  render(
    <TopicBrowser
      useGoalFilter={useTestFilter}
      supplementaryViews={{ help: <p>Hilfe</p>, imprint: <p>Impressum</p> }}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Suche mit KI" }));
  fireEvent.change(
    screen.getByRole("textbox", { name: "Deine Frage oder Stichwörter" }),
    {
      target: { value: "synthetische Frage" },
    },
  );
  await act(async () =>
    fireEvent.click(screen.getByRole("button", { name: "Schließen" })),
  );
  const alert = screen.getByRole("alert");
  expect(alert.textContent).toContain(details);
  expect(alert.querySelector("script")).toBeNull();
  await act(async () =>
    fireEvent.click(screen.getByRole("button", { name: "Erneut versuchen" })),
  );
  expect(screen.queryByRole("alert")).toBeNull();
  expect(screen.queryByText(details)).toBeNull();
});

it("opens a focused AI editor before learning paths without a path count", () => {
  render(
    <TopicBrowser
      useGoalFilter={useTestFilter}
      supplementaryViews={{ help: <p>Hilfe</p>, imprint: <p>Impressum</p> }}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Suche mit KI" }));
  const input = screen.getByRole("textbox", {
    name: "Deine Frage oder Stichwörter",
  });
  expect(document.activeElement).toBe(input);
  expect(input.tagName).toBe("TEXTAREA");
  expect(screen.getByText(/Umschalt\+Enter/)).toBeTruthy();
  fireEvent.change(input, { target: { value: "Entwurf" } });
  fireEvent.click(screen.getByRole("button", { name: "Zurücksetzen" }));
  expect((input as HTMLTextAreaElement).value).toBe("");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(
    screen.queryByRole("textbox", { name: "Deine Frage oder Stichwörter" }),
  ).toBeNull();
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Suche mit KI" }),
  );
});
