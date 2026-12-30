import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useContextualReturn } from "../../../src/shared/contextualReturn";
import { AdventureStudio } from "../../../src/verticals/architecture-adventure/AdventureStudio";
import {
  currentEdition,
  stepsOf,
} from "../../../src/verticals/architecture-adventure/editions";
import { chapters } from "../../../src/verticals/architecture-adventure/adventure";
import { readStories } from "../../../src/verticals/architecture-adventure/storyStorage";
import type { TopicReference } from "../../../src/verticals/architecture-adventure/contracts";
const [first, second] = stepsOf(currentEdition("support"))[0].choices;
// Der lebende Katalog kennt beide Voraussetzungen des ersten Schritts. Tests,
// die einen Entfall prüfen, lassen ihn gezielt weg.
const references: TopicReference[] = [
  {
    id: first.requirement.topicId,
    title: "Prüfbare Anforderungen",
    subtopics: [
      {
        id: first.requirement.subtopicId,
        title: "Anforderungen",
        practiceGoal: "Erwartetes Verhalten beschrieben",
      },
    ],
  },
  {
    id: second.requirement.topicId,
    title: "Verhalten mit Tests ändern",
    subtopics: [
      {
        id: second.requirement.subtopicId,
        title: "Rot-Grün-Zyklus",
        practiceGoal: "Den Fehler als Test gehalten",
      },
    ],
  },
];
const props = {
  topicsView: <p>Themenansicht</p>,
  topicReferences: references,
  learnedTopicIds: [],
  completedPracticeGoals: [],
  onOpenTopic: vi.fn(),
};
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "");
  vi.restoreAllMocks();
});
afterEach(cleanup);
it.each([
  {
    id: "warehouse",
    empty: "Die Palette stimmt nicht.",
    heading: "Dein Lager. Dein Weg.",
  },
  {
    id: "steampunk",
    empty: "Ein Arbeitsbrief für eine ganze Stadt",
    heading: "Der Messingautomat von Grauhafen",
  },
])("previews $id before creating the first story", ({ id, empty, heading }) => {
  render(<AdventureStudio {...props} />);
  fireEvent.click(
    screen.getByRole("button", { name: "Architektur-Abenteuer" }),
  );
  fireEvent.change(screen.getByRole("combobox", { name: "Abenteuer" }), {
    target: { value: id },
  });
  expect(screen.getByRole("heading", { name: empty })).toBeTruthy();
  expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
  expect(
    screen.queryByText(/Du startest mit einer per KI erzeugten Support-App/),
  ).toBeNull();
  expect(
    localStorage.getItem("lernluchs.architecture-adventure.v1"),
  ).toBeNull();
  fireEvent.change(screen.getByRole("combobox", { name: "Abenteuer" }), {
    target: { value: "support" },
  });
  expect(
    screen.getByRole("heading", { name: "„Das lasse ich mir schnell bauen.“" }),
  ).toBeTruthy();
  expect(screen.queryByRole("heading", { name: empty })).toBeNull();
});
function begin() {
  fireEvent.click(
    screen.getByRole("button", { name: "Architektur-Abenteuer" }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
}
// Die Themenansicht steht im Test als Platz bereit, der die angebotene Rückkehr
// der umgebenden Bereiche sichtbar macht.
function StoryReturnProbe() {
  const contextual = useContextualReturn();
  return <p>{contextual?.label ?? "keine Rückkehr"}</p>;
}
describe("reading studio", () => {
  it("identifies a collapsed selection and never reuses a deleted story's page", () => {
    localStorage.setItem(
      "lernluchs.architecture-adventure.v1",
      JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          {
            id: "finished",
            name: "Pilot",
            decisions: ["clarify-behavior", "keep-small", "evaluate-small"],
          },
          { id: "new", name: "Pilot", decisions: [] },
        ],
      }),
    );
    render(<AdventureStudio {...props} />);
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }));
    click("Architektur-Abenteuer");
    const active = screen.getByText("Am Anfang").closest("button")!;
    expect(
      screen.queryByText("Ausgewählt: Pilot (abgeschlossen)"),
    ).toBeTruthy();
    click("Löschen");
    expect(
      screen.queryByText(/„Pilot“ \(abgeschlossen\) mit allen Entscheidungen/),
    ).toBeTruthy();
    click("Behalten");
    fireEvent.click(active);
    const deleted = window.history.state;
    click("Löschen");
    click("Geschichte endgültig löschen");
    const reader = within(screen.getByRole("article"));
    expect(reader.queryByText("4 Schritte, abgeschlossen")).toBeTruthy();
    click("Vorheriger Schritt");
    expect(reader.getByText("Schritt 3 von 4")).toBeTruthy();
    fireEvent(window, new PopStateEvent("popstate", { state: deleted }));
    expect(reader.queryByText("4 Schritte, abgeschlossen")).toBeTruthy();
  });
  it("groups only finished paths and keeps actions bound to the selected story", () => {
    const decisions = ["clarify-behavior", "keep-small", "evaluate-small"];
    localStorage.setItem(
      "lernluchs.architecture-adventure.v1",
      JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          { id: "open", name: "Noch offen", contentVersion: 2, decisions },
          { id: "one", name: "Erster Weg", decisions },
          { id: "two", name: "Zweiter Weg", decisions },
        ],
      }),
    );
    render(<AdventureStudio {...props} />);
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }));
    click("Architektur-Abenteuer");
    const original = window.history.state;
    const summary = screen.getByText("2 abgeschlossene Abenteuer");
    const card = summary.closest("details")!;
    expect(card.open).toBe(false);
    expect(card.contains(screen.getByText("Noch offen"))).toBe(false);
    fireEvent.click(summary);
    click("Erster Weg");
    const reader = within(screen.getByRole("article"));
    expect(reader.getByText("4 Schritte, abgeschlossen")).toBeTruthy();
    click("Vorheriger Schritt");
    expect(reader.getByText("Schritt 3 von 4")).toBeTruthy();
    expect(card.contains(screen.getByText("Erster Weg"))).toBe(true);
    click("Löschen");
    fireEvent(window, new PopStateEvent("popstate", { state: original }));
    expect(screen.queryByText("Geschichte endgültig löschen")).toBeNull();
    click("Zweiter Weg");
    click("Umbenennen");
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Archiv" },
    });
    click("Namen speichern");
    expect(
      within(card).getByRole("button", { name: "Archiv", pressed: true }),
    ).toBeTruthy();
    click("Löschen");
    vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
      throw new Error("full");
    });
    click("Geschichte endgültig löschen");
    expect(screen.getByRole("alert").textContent).toMatch(/nicht gespeichert/);
    expect(screen.getByText("2 abgeschlossene Abenteuer")).toBeTruthy();
    click("Behalten");
    click("Löschen");
    click("Geschichte endgültig löschen");
    expect(screen.getByText("1 abgeschlossenes Abenteuer")).toBeTruthy();
    click("Erster Weg");
    click("Löschen");
    click("Geschichte endgültig löschen");
    expect(screen.queryByText(/abgeschlossene[s]? Abenteuer/)).toBeNull();
    expect(
      screen.getByRole("button", { name: "Noch offen", pressed: true }),
    ).toBeTruthy();
  });
  it("shows the possible total story length without a redundant level label", () => {
    localStorage.setItem(
      "lernluchs.architecture-adventure.v1",
      JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          {
            id: "range",
            name: "Vorhandene Geschichte",
            contentVersion: 2,
            decisions: [],
          },
        ],
      }),
    );
    render(
      <AdventureStudio
        {...props}
        topicReferences={references.map((topic, i) => ({
          ...topic,
          subtopics: [
            {
              ...topic.subtopics[0],
              id: chapters[0].choices[i].requirement.subtopicId,
            },
          ],
        }))}
        learnedTopicIds={[first.requirement.topicId]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    expect(screen.queryByText("Schritt 1 von 14 bis 15")).toBeTruthy();
    expect(screen.queryByText(/Level \d/)).toBeNull();
    expect(
      screen.queryByRole("heading", { name: "Wie gehst du weiter vor?" }),
    ).toBeTruthy();
    expect(screen.getAllByText("Diesen Weg wählen")).toHaveLength(2);
    expect(screen.queryByText("Diesen Schritt umsetzen")).toBeNull();
    expect(
      screen
        .getByRole("button", { name: chapters[0].choices[1].title })
        .hasAttribute("disabled"),
    ).toBe(true);
  });
  it("encourages solving a problem when there is exactly one option", () => {
    localStorage.setItem(
      "lernluchs.architecture-adventure.v1",
      JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          {
            id: "single",
            name: "Vorhandene Geschichte",
            contentVersion: 2,
            decisions: ["clarify-behavior", "keep-small", "evaluate-small"],
          },
        ],
      }),
    );
    render(<AdventureStudio {...props} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    expect(
      screen.queryByRole("heading", { name: "So kannst du das Problem lösen" }),
    ).toBeTruthy();
    expect(screen.queryByText("Diesen Schritt umsetzen")).toBeTruthy();
    expect(screen.queryByText("Diesen Weg wählen")).toBeNull();
  });
  it("creates an explicitly versioned longer story while keeping legacy stories unchanged", () => {
    const old = {
      id: "old",
      name: "Alter Weg",
      decisions: ["clarify-behavior", "keep-small", "evaluate-small"],
    };
    localStorage.setItem(
      "lernluchs.architecture-adventure.v1",
      JSON.stringify({ version: 1, treeVersion: 1, stories: [old] }),
    );
    render(<AdventureStudio {...props} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    expect(
      screen.getByRole("heading", {
        name: "Diese Geschichte ist abgeschlossen.",
      }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    const saved = JSON.parse(
      localStorage.getItem("lernluchs.architecture-adventure.v1")!,
    ) as { stories: { contentVersion?: number }[] };
    expect(saved.stories[0]).toEqual(old);
    expect(saved.stories[1].contentVersion).toBe(4);
  });
  it("shows locked decisions and a working topic action, then unlocks the exact goal on return", () => {
    const view = render(<AdventureStudio {...props} />);
    begin();
    expect(
      screen.getByRole("heading", { name: chapters[0].title }),
    ).toBeTruthy();
    const option = screen.getByRole("button", { name: first.title });
    expect(option.hasAttribute("disabled")).toBe(true);
    expect(screen.queryByText(chapters[1].title)).toBeNull();
    fireEvent.click(screen.getAllByRole("button", { name: /Zum Thema/ })[0]);
    expect(props.onOpenTopic).toHaveBeenCalledWith(first.requirement.topicId);
    expect(screen.getByText("Themenansicht")).toBeTruthy();
    view.rerender(
      <AdventureStudio
        {...props}
        completedPracticeGoals={[first.requirement]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Zur Geschichte" }));
    expect(
      screen
        .getByRole("button", { name: first.title })
        .hasAttribute("disabled"),
    ).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: first.title }));
    expect(
      screen.getByRole("heading", { name: chapters[1].title }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Vorheriger Schritt" }));
    expect(screen.queryByRole("button", { name: first.title })).toBeNull();
    expect(screen.queryByText(chapters[0].choices[1].title)).toBeNull();
    expect(screen.getByText(/Deine Entscheidung/)).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Nächster besuchter Schritt" }),
    );
    expect(
      screen.getByRole("heading", { name: chapters[1].title }),
    ).toBeTruthy();
    view.unmount();
    render(<AdventureStudio {...props} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    expect(
      screen.getByRole("heading", { name: chapters[1].title }),
    ).toBeTruthy();
  });

  it("hands the story return to the open information area and offers it only once", () => {
    const view = render(
      <AdventureStudio
        {...props}
        topicsView={<StoryReturnProbe />}
        topicAreas={{ active: "help", show: vi.fn() }}
      />,
    );
    begin();
    fireEvent.click(screen.getAllByRole("button", { name: /Zum Thema/ })[0]);
    expect(screen.getByText("Zur Geschichte")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Zur Geschichte" })).toBeNull();
    view.rerender(
      <AdventureStudio
        {...props}
        topicsView={<StoryReturnProbe />}
        topicAreas={{ active: "topics", show: vi.fn() }}
      />,
    );
    expect(screen.getByRole("button", { name: "Zur Geschichte" })).toBeTruthy();
    expect(screen.queryByText("keine Rückkehr")).toBeNull();
  });

  it("creates independent stories, renames and confirms deletion without losing the other path", () => {
    render(
      <AdventureStudio
        {...props}
        learnedTopicIds={[first.requirement.topicId]}
      />,
    );
    begin();
    fireEvent.click(screen.getByRole("button", { name: first.title }));
    fireEvent.click(screen.getByRole("button", { name: "Umbenennen" }));
    fireEvent.change(
      screen.getByRole("textbox", { name: "Name der Geschichte" }),
      { target: { value: "Mein Support-Pilot" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Namen speichern" }));
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    expect(
      screen.getByRole("heading", { name: chapters[0].title }),
    ).toBeTruthy();
    const library = screen.getByRole("complementary", {
      name: "Deine Geschichten",
    });
    fireEvent.click(
      within(library).getByRole("button", { name: "Mein Support-Pilot" }),
    );
    expect(
      screen.getByRole("heading", { name: chapters[1].title }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Löschen" }));
    fireEvent.click(screen.getByRole("button", { name: "Behalten" }));
    expect(
      within(library).getByRole("button", { name: "Mein Support-Pilot" }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Löschen" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Geschichte endgültig löschen" }),
    );
    expect(
      within(library).queryByRole("button", { name: "Mein Support-Pilot" }),
    ).toBeNull();
    expect(
      screen.getByRole("heading", { name: chapters[0].title }),
    ).toBeTruthy();
  });

  it("keeps failed writes out of the visible saved history and offers an isolated explicit reset for damaged data", () => {
    const view = render(<AdventureStudio {...props} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("full");
    });
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    expect(screen.getByRole("alert").textContent).toMatch(/nicht gespeichert/);
    expect(
      screen.queryByRole("heading", { name: chapters[0].title }),
    ).toBeNull();
    view.unmount();
    vi.restoreAllMocks();
    localStorage.setItem("lernluchs.architecture-adventure.v1", "bad");
    localStorage.setItem("unrelated", "keep");
    render(<AdventureStudio {...props} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: "Beschädigte Geschichten zurücksetzen",
      }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Zurücksetzen bestätigen" }),
    );
    expect(localStorage.getItem("unrelated")).toBe("keep");
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    expect(
      screen.getByRole("heading", { name: chapters[0].title }),
    ).toBeTruthy();
  });

  it("hints at an unassignable story without blocking the readable ones", () => {
    const unassignable = {
      id: "desert",
      name: "Wüste",
      adventureId: "desert",
      contentVersion: 1,
      decisions: [],
    };
    localStorage.setItem(
      "lernluchs.architecture-adventure.v1",
      JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          { id: "one", name: "Support", decisions: ["clarify-behavior"] },
          unassignable,
        ],
      }),
    );
    render(<AdventureStudio {...props} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    expect(screen.getByRole("status").textContent).toMatch(
      /nicht mehr zuordnen/,
    );
    expect(screen.getByRole("button", { name: "Support" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Wüste" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    const saved = readStories();
    expect(saved.status).toBe("ready");
    expect(saved.stories).toHaveLength(2);
    expect(saved.unassigned).toEqual([
      { reason: "unknown-adventure", data: unassignable },
    ]);
  });

  it("plays a choice whose practice goal was removed and says the goal is retired", () => {
    render(
      <AdventureStudio
        {...props}
        topicReferences={references.map((topic) =>
          topic.id === second.requirement.topicId
            ? { ...topic, subtopics: [] }
            : topic,
        )}
      />,
    );
    begin();
    const select = screen.getByRole("button", { name: second.title });
    expect(select.hasAttribute("disabled")).toBe(false);
    expect(screen.getAllByText(/Praxisziel entfallen/)).toHaveLength(1);
    fireEvent.click(select);
    const next = chapters.find((chapter) => chapter.id === second.next)!;
    expect(screen.getByRole("heading", { name: next.title })).toBeTruthy();
  });

  it("keeps every retired path playable without a topic action to nowhere", () => {
    render(
      <AdventureStudio {...props} learnedTopicIds={[]} topicReferences={[]} />,
    );
    begin();
    expect(screen.queryByRole("button", { name: /^Zum Thema/ })).toBeNull();
    expect(screen.getAllByText(/Praxisziel entfallen/)).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: first.title }));
    expect(
      screen.getByRole("heading", { name: chapters[1].title }),
    ).toBeTruthy();
  });
});

it.each([
  {
    id: "warehouse",
    title: "Lagerverwaltung",
    first: "Elf Kartons auf der Palette.",
    heading: "Dein Lager. Dein Weg.",
    contentVersion: 2,
  },
  {
    id: "steampunk",
    title: "Der Messingautomat",
    first: "Die dreizehnte Glocke",
    heading: "Der Messingautomat von Grauhafen",
    contentVersion: 3,
  },
])(
  "creates $id alongside support and restores its setting on selection",
  ({ id, title, first, heading, contentVersion }) => {
    render(
      <AdventureStudio
        topicsView={<p>Themen</p>}
        topicReferences={[]}
        learnedTopicIds={[]}
        completedPracticeGoals={[]}
        onOpenTopic={() => {}}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Architektur-Abenteuer" }),
    );
    fireEvent.change(screen.getByRole("combobox", { name: "Abenteuer" }), {
      target: { value: id },
    });
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    expect(screen.getByRole("article", { name: first })).toBeTruthy();
    const saved = readStories();
    expect(saved.status).toBe("ready");
    expect(saved.stories[0]).toMatchObject({
      adventureId: id,
      contentVersion,
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Abenteuer" }), {
      target: { value: "support" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Neue Geschichte" }));
    expect(
      screen.getByRole("article", {
        name: "Ein Prompt. Und plötzlich eine App.",
      }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: `${title} 1` }));
    expect(screen.getByRole("article", { name: first })).toBeTruthy();
    expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
  },
);
