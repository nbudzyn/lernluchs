import { PracticeGoalFocus } from "../../src/shared/goalFilter";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ComponentProps } from "react";
import { ContextualReturnProvider } from "../../src/shared/contextualReturn";
import { TopicBrowser as TopicBrowserView } from "../../src/verticals/topics";
import { topicSnapshot } from "../../src/verticals/topics/data";
import { useGoalFilter } from "../../src/verticals/filter";
const topics = topicSnapshot();

function TopicBrowser(
  props: Omit<
    ComponentProps<typeof TopicBrowserView>,
    "supplementaryViews" | "useGoalFilter"
  > &
    Partial<
      Pick<ComponentProps<typeof TopicBrowserView>, "supplementaryViews">
    >,
) {
  return (
    <TopicBrowserView
      useGoalFilter={useGoalFilter}
      layout={(content, areas) => (
        <>
          <button onClick={() => areas.show("help")}>Hilfe öffnen</button>
          <button onClick={() => areas.show("imprint")}>
            Impressum öffnen
          </button>
          {content}
        </>
      )}
      supplementaryViews={{
        help: <section aria-label="Hilfe">Help fixture</section>,
        imprint: <section aria-label="Impressum">Imprint fixture</section>,
      }}
      {...props}
    />
  );
}

const viewPreferenceKey = "lernluchs.topic-list-view.v1";

// Existing title workflows deliberately exercise the saved title preference.
beforeEach(() => localStorage.setItem(viewPreferenceKey, "topics"));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  // Every case starts without a saved Back entry of an earlier case.
  window.history.replaceState(null, "");
});

function filterSummary() {
  const summary = document.querySelector(".path-filter-summary");
  if (!summary) return undefined;
  return `${summary.querySelector(".path-filter-label")?.textContent}: ${Array.from(
    summary.querySelectorAll(".path-name-button"),
  )
    .map((button) => button.textContent)
    .join(", ")}`;
}

function sourceText(element: Element | null) {
  const copy = element?.cloneNode(true) as Element | undefined;
  copy?.querySelectorAll(".source-relevance").forEach((node) => node.remove());
  return copy?.textContent;
}

describe("TopicBrowser", () => {
  it("shows source relevance independently of medium, origin and source age", () => {
    const item = topics.items[0];
    const original = item.sources;
    item.sources = (["primary", "secondary"] as const).flatMap((origin) =>
      (["text", "audio", "video"] as const).map((mediaType) => ({
        ...original[0],
        title: `${origin} ${mediaType}`,
        url: `https://example.test/${origin}/${mediaType}`,
        relevanceId: "tdd-for-domain-behavior",
        checkedAt: origin === "primary" ? "2020-01-01" : "2026-12-06",
        origin,
        mediaType,
      })),
    );
    try {
      render(<TopicBrowser items={[item]} />);
      fireEvent.click(screen.getByRole("button", { name: item.title }));
      expect(
        screen.getAllByLabelText(
          "Relevanz: Grundlagenwissen – Test-Driven Development",
        ),
      ).toHaveLength(6);
      expect(
        screen.getByText("Was bedeuten die Relevanzsymbole?"),
      ).toBeTruthy();
    } finally {
      item.sources = original;
    }
  });
  it("offers explicit media-specific source marks for both origins without marking on link activation", () => {
    const onSourceCompletedChange = vi.fn();
    const item = topics.items[0];
    const cases = [
      ["text", "Gelesen"],
      ["audio", "Gehört"],
      ["video", "Gesehen"],
    ] as const;
    const sources = (["primary", "secondary"] as const).flatMap((origin) =>
      cases.map(([mediaType]) => ({
        ...item.sources[0],
        title: `${origin} ${mediaType}`,
        url: `https://example.test/${origin}/${mediaType}`,
        mediaType,
        origin,
        readingMinutes: 17,
        publishedAt: undefined,
        updatedAt: undefined,
      })),
    );
    const props = {
      items: [{ ...item, sources }],
      paths: [],
      completedSourceUrls: ["https://example.test/removed"],
      onSourceCompletedChange,
    };
    const view = render(<TopicBrowser {...props} />);
    fireEvent.click(screen.getByRole("button", { name: item.title }));
    expect(
      screen.getByText("Häkchen für gelesen / gehört / gesehen"),
    ).toBeTruthy();
    for (const source of sources) {
      const label = cases.find(([type]) => type === source.mediaType)![1];
      const checkbox = screen.getByRole("checkbox", {
        name: `${label}: ${source.title}`,
      }) as HTMLInputElement;
      expect(checkbox.checked).toBe(false);
      const link = screen.getByRole("link", { name: source.title });
      expect(checkbox.getAttribute("title")).toBe(label);
      expect(sourceText(link.closest("li"))).toBe(
        source.title + (source.mediaType === "text" ? " · ca. 17 Min." : ""),
      );
      expect(
        checkbox.compareDocumentPosition(link) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).not.toBe(0);
      link.addEventListener("click", (event) => event.preventDefault());
      fireEvent.click(link);
      expect(onSourceCompletedChange).not.toHaveBeenCalled();
      fireEvent.click(checkbox);
      expect(onSourceCompletedChange).toHaveBeenLastCalledWith(
        source.url,
        true,
      );
      onSourceCompletedChange.mockClear();
    }
    expect(screen.queryByRole("link", { name: /removed/ })).toBeNull();
    view.rerender(
      <TopicBrowser {...props} completedSourceUrls={[sources[0].url]} />,
    );
    const marked = screen.getByRole("checkbox", {
      name: `Gelesen: ${sources[0].title}`,
    }) as HTMLInputElement;
    expect(marked.checked).toBe(true);
    fireEvent.click(marked);
    expect(onSourceCompletedChange).toHaveBeenLastCalledWith(
      sources[0].url,
      false,
    );
  });
  it("renders supplied information pages only when opened and without owning them", () => {
    render(
      <TopicBrowser
        supplementaryViews={{
          help: <section aria-label="Injected help">Help fixture</section>,
          imprint: (
            <section aria-label="Injected imprint">Imprint fixture</section>
          ),
        }}
      />,
    );
    expect(screen.queryByRole("region", { name: "Injected help" })).toBeNull();
    expect(
      screen.queryByRole("region", { name: "Injected imprint" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Hilfe öffnen" }));
    expect(screen.getByRole("region", { name: "Injected help" })).toBeTruthy();
    expect(
      screen.queryByRole("region", { name: "Injected imprint" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Impressum öffnen" }));
    expect(
      screen.getByRole("region", { name: "Injected imprint" }),
    ).toBeTruthy();
    expect(screen.queryByRole("region", { name: "Injected help" })).toBeNull();
    cleanup();
    window.history.replaceState(null, "");
  });
  it("uses the explicit check status for browser back and calls the current exit action", () => {
    const push = vi
      .spyOn(window.history, "pushState")
      .mockImplementation(() => {});
    const firstExit = vi.fn();
    const currentExit = vi.fn();
    const { rerender } = render(
      <TopicBrowser learningCheck={{ status: "closed" }} />,
    );
    expect(push).not.toHaveBeenCalled();

    rerender(
      <TopicBrowser learningCheck={{ status: "open", onExit: firstExit }} />,
    );
    expect(push).toHaveBeenCalledTimes(1);
    rerender(
      <TopicBrowser learningCheck={{ status: "open", onExit: currentExit }} />,
    );
    expect(push).toHaveBeenCalledTimes(1);
    fireEvent.popState(window, { state: null });
    expect(currentExit).toHaveBeenCalledTimes(1);
    expect(firstExit).not.toHaveBeenCalled();
  });

  it("defaults to anchors and restores only valid local list preferences without touching other data", () => {
    localStorage.setItem("synthetic-learning-state", "unchanged");
    localStorage.setItem("unrelated", "unchanged");
    for (const stored of [null, "topics", "everydayAnchors", "invalid"]) {
      if (stored === null) localStorage.removeItem(viewPreferenceKey);
      else localStorage.setItem(viewPreferenceKey, stored);
      const writes = vi.spyOn(Storage.prototype, "setItem");
      render(<TopicBrowser />);
      const initial = stored === "topics" ? "Themen" : "Kommt mir bekannt vor";
      const next = stored === "topics" ? "Kommt mir bekannt vor" : "Themen";
      expect(
        screen
          .getByRole("button", { name: initial })
          .getAttribute("aria-pressed"),
        stored ?? "missing",
      ).toBe("true");
      expect(writes).not.toHaveBeenCalled();
      fireEvent.click(screen.getByRole("button", { name: next }));
      expect(localStorage.getItem(viewPreferenceKey)).toBe(
        next === "Themen" ? "topics" : "everydayAnchors",
      );
      cleanup();
      render(<TopicBrowser />);
      expect(
        screen.getByRole("button", { name: next }).getAttribute("aria-pressed"),
      ).toBe("true");
      expect(writes).toHaveBeenCalledTimes(1);
      expect(localStorage.getItem("synthetic-learning-state")).toBe(
        "unchanged",
      );
      expect(localStorage.getItem("unrelated")).toBe("unchanged");
      cleanup();
      writes.mockRestore();
    }
  });

  it("keeps switching usable with blocked storage and clears the notice after a successful retry", () => {
    const read = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    render(<TopicBrowser />);
    expect(
      screen
        .getByRole("button", { name: "Kommt mir bekannt vor" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    read.mockRestore();
    const write = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    fireEvent.click(screen.getByRole("button", { name: "Themen" }));
    expect(
      screen
        .getByRole("button", { name: "Themen" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(screen.getByRole("status").textContent).toContain(
      "Auswahl nicht speichern",
    );
    write.mockRestore();
    fireEvent.click(
      screen.getByRole("button", {
        name: "Kommt mir bekannt vor",
      }),
    );
    expect(screen.queryByRole("status")).toBeNull();
    expect(localStorage.getItem(viewPreferenceKey)).toBe("everydayAnchors");
  });

  it.each([
    ["active", "Aktiv"],
    ["watching", "Unter Beobachtung"],
    ["archived", "Archiviert"],
    ["replaced", "Ersetzt"],
  ] as const)("shows editorial status %s in German", (status, label) => {
    const item = {
      ...topics.items[0],
      title: "Editierbarer Titel",
      editorial: { ...topics.items[0].editorial, status },
    };
    render(<TopicBrowser items={[item]} paths={[]} />);
    fireEvent.click(screen.getByRole("button", { name: item.title }));
    expect(screen.getByText(label)).toBeTruthy();
    expect(screen.queryByText(status)).toBeNull();
  });
  it("shows accessible video links with full duration and a separate learning segment", () => {
    const topic = {
      ...topics.items[0],
      sources: [
        topics.items[0].sources[0],
        {
          relevanceId: "human-ai-responsibility",
          title: "Langer Lernvortrag",
          url: "https://www.youtube.com/watch?v=example1234&t=600s",
          type: "learning-video" as const,
          mediaType: "video" as const,
          origin: "secondary" as const,
          language: "de" as const,
          duration: "96:14",
          learningSegment: { start: "10:00", end: "52:36" },
          checkedAt: "2026-09-30",
        },
      ],
    };
    render(<TopicBrowser items={[topic]} paths={[]} />);
    fireEvent.click(screen.getByRole("button", { name: topic.title }));
    expect(screen.getByRole("img", { name: "Video" })).toBeTruthy();
    const link = screen.getByRole("link", { name: "Langer Lernvortrag [DE]" });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noreferrer");
    expect(sourceText(link.parentElement)).toBe(
      "Langer Lernvortrag [DE] 96:14 · Lernabschnitt: 10:00–52:36",
    );
    expect(link.parentElement?.textContent).toContain(
      "Lernabschnitt: 10:00–52:36",
    );
    expect(
      document.querySelector("iframe, video, img[src], script[src*='youtube']"),
    ).toBeNull();
  });
  it("shows active paths before the list and visible versus total topic counts", () => {
    render(<TopicBrowser />);
    expect(screen.getByText("51 Themen")).toBeTruthy();
    expect(screen.queryByText("LERNTHEMEN")).toBeNull();
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${topicTitle("human-ai-responsibility")} filtern`,
      }),
    );
    expect(screen.getByText("10 / 51 Themen")).toBeTruthy();
    const summary = screen.getByRole("region", { name: "Aktive Lernpfade" });
    const list = screen.getByRole("navigation", { name: "Themen" });
    expect(
      summary.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Filter aufheben" }));
    expect(screen.getByText("51 Themen")).toBeTruthy();
    expect(summary.isConnected).toBe(false);
  });

  it("shows every matching path without a fixed path limit", () => {
    const item = topics.items[0];
    const paths = Array.from({ length: 12 }, (_, index) => ({
      name: `Lernpfad ${index + 1}`,
      topicIds: [item.id],
    }));
    render(<TopicBrowser items={[item]} paths={paths} />);
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${item.title} filtern`,
      }),
    );
    expect(
      screen.getAllByRole("button", { name: /^Lernpfad \d+$/ }),
    ).toHaveLength(12);
    expect(screen.getByText("1 / 1 Themen")).toBeTruthy();
  });

  it("keeps information pages out of the topic overview and invites a choice", () => {
    render(<TopicBrowser />);
    expect(screen.queryByRole("region", { name: "Hilfe" })).toBeNull();
    expect(screen.queryByRole("region", { name: "Impressum" })).toBeNull();
    expect(
      screen.getByText(
        "Wähle links ein Thema aus, um mehr darüber zu erfahren.",
      ),
    ).toBeTruthy();
  });

  it("invites a new choice after a filter removes the selected topic", () => {
    const title = topicTitle("human-ai-responsibility");
    render(<TopicBrowser />);
    fireEvent.click(screen.getByRole("button", { name: title }));
    expect(screen.getByRole("article", { name: title })).toBeTruthy();
    fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
      target: { value: "Kein Thema enthält diesen Text" },
    });
    expect(screen.queryByRole("article")).toBeNull();
    expect(
      screen.getByText(
        "Wähle links ein Thema aus, um mehr darüber zu erfahren.",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText(
        `Das vorher geöffnete Thema „${title}“ passt nicht mehr zum Filter.`,
      ),
    ).toBeTruthy();
  });

  it("opens information pages without list or filter and returns to the same place", () => {
    const title = topicTitle("human-ai-responsibility");
    render(<TopicBrowser />);
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${title} filtern`,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: title }));
    expect(screen.getByRole("article", { name: title })).toBeTruthy();
    for (const [button, region] of [
      ["Hilfe öffnen", "Hilfe"],
      ["Impressum öffnen", "Impressum"],
    ]) {
      fireEvent.click(screen.getByRole("button", { name: button }));
      expect(screen.getByRole("region", { name: region }), button).toBeTruthy();
      expect(
        screen.queryByRole("navigation", { name: "Themen" }),
        button,
      ).toBeNull();
      expect(
        screen.queryByRole("textbox", { name: "Schnellfilter" }),
        button,
      ).toBeNull();
      expect(screen.queryByRole("article"), button).toBeNull();
      expect(
        screen.queryByRole("button", { name: "Zur Themenliste" }),
        button,
      ).toBeNull();
      fireEvent.click(
        screen.getByRole("button", { name: "Zur Themenübersicht" }),
      );
      expect(
        screen
          .getByRole("button", { name: `Lernpfade von ${title} filtern` })
          .getAttribute("aria-pressed"),
        button,
      ).toBe("true");
      expect(screen.getByRole("article", { name: title }), button).toBeTruthy();
    }
    cleanup();
    window.history.replaceState(null, "");
  });

  it("opens a requested topic even when an information page was open before", () => {
    const id = "human-ai-responsibility";
    const title = topicTitle(id);
    const view = render(<TopicBrowser />);
    fireEvent.click(screen.getByRole("button", { name: "Hilfe öffnen" }));
    expect(screen.getByRole("region", { name: "Hilfe" })).toBeTruthy();
    view.rerender(<TopicBrowser requestedTopic={{ id, request: 1 }} />);
    expect(screen.queryByRole("region", { name: "Hilfe" })).toBeNull();
    expect(screen.getByRole("article", { name: title })).toBeTruthy();
  });

  it("returns an information page into the surrounding story instead of the topic overview", () => {
    const returnTo = vi.fn();
    render(
      <ContextualReturnProvider value={{ label: "Zur Geschichte", returnTo }}>
        <TopicBrowser />
      </ContextualReturnProvider>,
    );
    for (const [button, region, calls] of [
      ["Hilfe öffnen", "Hilfe", 1],
      ["Impressum öffnen", "Impressum", 2],
    ] as const) {
      fireEvent.click(screen.getByRole("button", { name: button }));
      expect(
        screen.queryByRole("button", { name: "Zur Themenübersicht" }),
        button,
      ).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Zur Geschichte" }));
      expect(returnTo, button).toHaveBeenCalledTimes(calls);
      expect(
        screen.queryByRole("navigation", { name: "Themen" }),
        button,
      ).toBeNull();
      expect(screen.getByRole("region", { name: region }), button).toBeTruthy();
    }
  });

  it("shows the descriptive foundation path name in the filter summary", () => {
    render(<TopicBrowser />);
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${topicTitle("spec-driven-development-openspec")} filtern`,
      }),
    );
    expect(filterSummary()).toBe(
      `Gefiltert nach: ${pathName(0)}, ${pathName(6)}, ${pathName(8)}`,
    );
  });

  it("marks only saved topics with learning checks as learned, including after a topics change", () => {
    const quizTopic = topics.items[0];
    const plainTopic = {
      ...quizTopic,
      id: "temporarily-without-learning-check",
    };
    render(
      <TopicBrowser
        items={[plainTopic, quizTopic]}
        learnedTopicIds={[quizTopic.id, plainTopic.id, "temporarily-missing"]}
        availableLearningCheckTopicIds={[quizTopic.id]}
        onStartLearningCheck={() => {}}
      />,
    );
    const rows = screen.getAllByRole("listitem");
    expect(rows[0].textContent).not.toContain("✓");
    expect(rows[1].textContent).toContain("✓");
    expect(rows[1].textContent).not.toContain("Gelernt");
    expect(screen.getByRole("img", { name: "Gelernt" })).toBeTruthy();
    expect(
      Array.from(rows[1].querySelector(".topic-actions")?.children ?? []).map(
        (element) => element.getAttribute("aria-label") ?? element.textContent,
      ),
    ).toEqual([
      `Lernpfade von ${quizTopic.title} filtern`,
      quizTopic.title,
      "Gelernt",
      `Lerncheck starten: ${quizTopic.title}`,
    ]);
  });

  it("shows an accessible icon button for each available learning check", () => {
    const topicsWithLearningCheck = topics.items.slice(0, 16);
    render(
      <TopicBrowser
        availableLearningCheckTopicIds={topicsWithLearningCheck.map(
          (item) => item.id,
        )}
        onStartLearningCheck={() => {}}
      />,
    );

    expect(topicsWithLearningCheck).toHaveLength(16);
    for (const item of topicsWithLearningCheck) {
      const label = `Lerncheck starten: ${item.title}`;
      const button = screen.getByRole("button", { name: label });
      expect(button.getAttribute("title")).toBe(label);
      expect(button.textContent).toBe("");
      expect(button.querySelector("svg[aria-hidden='true']")).toBeTruthy();
    }
  });

  it("shows all published topics in one semantic text overview", () => {
    render(<TopicBrowser />);

    expect(screen.getByRole("navigation", { name: "Themen" })).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: "Themen" }).querySelectorAll("li"),
    ).toHaveLength(51);
    expect(
      screen.getByRole("button", {
        name: topicTitle("human-ai-responsibility"),
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", {
        name: topicTitle("spec-driven-development-openspec"),
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", {
        name: topicTitle("playwright-for-web-flows"),
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", {
        name: topicTitle("coding-agent-context-and-trust-boundaries"),
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", {
        name: topicTitle("protect-secrets-and-sensitive-data-with-ai"),
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", {
        name: topicTitle("review-and-accept-ai-generated-changes"),
      }),
    ).toBeTruthy();
  });

  it("filters by current paths and closes details that leave the list without reopening them", () => {
    const items = topics.items.slice(0, 4).map((item, index) => ({
      ...item,
      id: `test-${index}`,
      title: `Thema ${index}`,
    }));
    const paths = [
      { name: "Später", topicIds: ["test-1", "test-2"] },
      { name: "Früher", topicIds: ["test-0", "test-1"] },
    ];
    render(<TopicBrowser items={items} paths={paths} />);

    expect(
      screen.queryByRole("button", { name: "Lernpfade von Thema 3 filtern" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Thema 3" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade von Thema 1 filtern" }),
    );
    expect(
      screen.getByRole("navigation", { name: "Themen" }).textContent,
    ).not.toContain("Thema 3");
    expect(screen.queryByRole("article", { name: "Thema 3" })).toBeNull();
    expect(filterSummary()).toBe("Gefiltert nach: Früher, Später");
    expect(
      screen
        .getAllByRole("button", { name: /^Thema \d$/ })
        .map((button) => button.textContent),
    ).toEqual(["Thema 0", "Thema 1", "Thema 2"]);

    fireEvent.click(screen.getByRole("button", { name: "Thema 0" }));
    expect(screen.getByRole("article", { name: "Thema 0" })).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade von Thema 2 filtern" }),
    );
    expect(screen.queryByRole("article", { name: "Thema 0" })).toBeNull();
    expect(filterSummary()).toBe("Gefiltert nach: Später");
    expect(
      screen
        .getAllByRole("button", { name: /^Thema \d$/ })
        .map((button) => button.textContent),
    ).toEqual(["Thema 1", "Thema 2"]);

    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade von Thema 2 filtern" }),
    );
    expect(filterSummary()).toBeUndefined();
    expect(screen.getAllByRole("button", { name: /^Thema \d$/ })).toHaveLength(
      4,
    );
    expect(screen.queryByRole("article")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Thema 1" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade von Thema 2 filtern" }),
    );
    expect(screen.getByRole("article", { name: "Thema 1" })).toBeTruthy();
  });

  it("selects one path and restores the icon's full path filter before clearing it", () => {
    const items = topics.items.slice(0, 3).map((item, index) => ({
      ...item,
      id: `path-test-${index}`,
      title: `Pfadthema ${index}`,
    }));
    const paths = [
      { name: "Erster Pfad", topicIds: ["path-test-0", "path-test-1"] },
      { name: "Zweiter Pfad", topicIds: ["path-test-0", "path-test-2"] },
    ];
    render(<TopicBrowser items={items} paths={paths} />);

    const icon = screen.getByRole("button", {
      name: "Lernpfade von Pfadthema 0 filtern",
    });
    fireEvent.click(icon);
    fireEvent.click(screen.getByRole("button", { name: "Pfadthema 2" }));
    fireEvent.click(screen.getByRole("button", { name: "Erster Pfad" }));
    expect(
      screen
        .getByRole("button", { name: "Erster Pfad" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(screen.queryByRole("button", { name: "Pfadthema 2" })).toBeNull();
    expect(screen.queryByRole("article", { name: "Pfadthema 2" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Erster Pfad" }));
    expect(screen.queryByRole("button", { name: "Pfadthema 2" })).toBeNull();

    fireEvent.click(icon);
    expect(screen.getByRole("button", { name: "Pfadthema 2" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Zweiter Pfad" })).toBeTruthy();
    fireEvent.click(icon);
    expect(screen.queryByRole("button", { name: "Erster Pfad" })).toBeNull();
    expect(
      screen.getAllByRole("button", { name: /^Pfadthema \d$/ }),
    ).toHaveLength(3);
    expect(screen.queryByRole("article")).toBeNull();
  });

  it("keeps details for a topic that remains in the selected single path", () => {
    const items = topics.items.slice(0, 2);
    const paths = [
      { name: "Beide", topicIds: items.map((item) => item.id) },
      { name: "Nur erstes", topicIds: [items[0].id] },
    ];
    render(<TopicBrowser items={items} paths={paths} />);
    fireEvent.click(screen.getByRole("button", { name: items[0].title }));
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${items[0].title} filtern`,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Nur erstes" }));
    expect(screen.getByRole("article", { name: items[0].title })).toBeTruthy();
  });

  it("sorts path names by the full current topic order, including shared prefixes", () => {
    const items = topics.items.slice(0, 3).map((item, index) => ({
      ...item,
      id: `changed-${index}`,
      title: `Geändert ${index}`,
    }));
    const paths = [
      { name: "Lang spät", topicIds: ["changed-0", "changed-2"] },
      { name: "Kurz", topicIds: ["changed-0"] },
      { name: "Lang früh", topicIds: ["changed-0", "changed-1"] },
    ];
    render(<TopicBrowser items={items} paths={paths} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade von Geändert 0 filtern" }),
    );
    expect(filterSummary()).toBe("Gefiltert nach: Kurz, Lang früh, Lang spät");
    const picker = openPathPicker();
    expect(
      within(picker)
        .getAllByRole("checkbox")
        .map((checkbox) => checkbox.closest("label")?.textContent),
    ).toEqual(["Kurz", "Lang früh", "Lang spät"]);
    expect(
      screen
        .getAllByRole("button", { name: /^Geändert \d$/ })
        .map((button) => button.textContent),
    ).toEqual(["Geändert 0", "Geändert 1", "Geändert 2"]);
  });

  it.each([
    [
      topicTitle("coding-agent-context-and-trust-boundaries"),
      sourceTitle("web-security-baseline", 5),
    ],
    [
      topicTitle("protect-secrets-and-sensitive-data-with-ai"),
      sourceTitle("protect-secrets-and-sensitive-data-with-ai", 0),
    ],
    [
      topicTitle("review-and-accept-ai-generated-changes"),
      sourceTitle("review-and-accept-ai-generated-changes", 0),
    ],
  ])(
    "shows the topic %s with content, metadata, and sources",
    (title, sourceTitle) => {
      render(<TopicBrowser />);
      fireEvent.click(screen.getByRole("button", { name: title }));

      expect(screen.getByRole("article", { name: title })).toBeTruthy();
      expect(screen.getByRole("heading", { name: "Problem" })).toBeTruthy();
      expect(screen.getByRole("heading", { name: "Kernkonzept" })).toBeTruthy();
      expect(
        screen.getByRole("heading", {
          name: "Anwendung in der Java- und Webentwicklung",
        }),
      ).toBeTruthy();
      expect(
        screen.getByRole("heading", { name: "Grenzen des Konzepts" }),
      ).toBeTruthy();
      expect(screen.getByText("Fachlich geprüft")).toBeTruthy();
      expect(screen.getByText("Wiedervorlage")).toBeTruthy();
      expect(screen.queryByText("Inhaltsversion")).toBeNull();
      expect(screen.getByRole("link", { name: sourceTitle })).toBeTruthy();
    },
  );

  it("keeps selection, search, paths and learning checks when switching to everyday anchors", () => {
    const topic = topics.items[0];
    const calls: string[] = [];
    render(
      <TopicBrowser
        items={topics.items.slice(0, 2)}
        paths={[
          {
            name: "Gemeinsamer Pfad",
            topicIds: topics.items.slice(0, 2).map((item) => item.id),
          },
        ]}
        availableLearningCheckTopicIds={[topic.id]}
        learnedTopicIds={[topic.id]}
        onStartLearningCheck={(id, title) => calls.push(id, title)}
      />,
    );
    const titles = screen.getByRole("button", { name: "Themen" });
    const anchors = screen.getByRole("button", {
      name: "Kommt mir bekannt vor",
    });
    expect(titles.getAttribute("aria-pressed")).toBe("true");
    expect(anchors.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: topic.title }));
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${topic.title} filtern`,
      }),
    );
    const input = screen.getByRole("textbox", { name: "Schnellfilter" });
    fireEvent.change(input, { target: { value: topic.title } });
    fireEvent.click(anchors);
    expect(titles.getAttribute("aria-pressed")).toBe("false");
    expect(anchors.getAttribute("aria-pressed")).toBe("true");
    const row = screen.getByRole("button", {
      name: topic.everydayAnchor,
    });
    expect(row.getAttribute("aria-pressed")).toBe("true");
    expect((input as HTMLInputElement).value).toBe(topic.title);
    expect(filterSummary()).toBe("Gefiltert nach: Gemeinsamer Pfad");
    expect(
      screen.getByRole("navigation", { name: "Themen" }).querySelectorAll("li"),
    ).toHaveLength(1);
    expect(screen.getByRole("article", { name: topic.title })).toBeTruthy();
    expect(screen.getByRole("img", { name: "Gelernt" })).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: `Lerncheck starten: ${topic.title}` }),
    );
    expect(calls).toEqual([topic.id, topic.title]);
    fireEvent.click(titles);
    expect(
      screen
        .getByRole("button", { name: topic.title })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    cleanup();
    render(<TopicBrowser />);
    expect(
      screen
        .getByRole("button", { name: "Themen" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
  });

  it("shows the complete topic after a user selects it", () => {
    render(<TopicBrowser />);

    const topic = screen.getByRole("button", {
      name: topicTitle("human-ai-responsibility"),
    });
    fireEvent.click(topic);

    expect(topic.getAttribute("aria-pressed")).toBe("true");
    expect(
      screen.getByRole("article", {
        name: topicTitle("human-ai-responsibility"),
      }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Problem" })).toBeTruthy();
    const article = screen.getByRole("article");
    const note = screen.getByRole("note", { name: "Kommt mir bekannt vor" });
    expect(note.textContent).toContain(topics.items[0].everydayAnchor);
    const blocks = Array.from(article.children);
    expect(blocks.indexOf(note)).toBe(
      blocks.indexOf(
        screen.getByRole("heading", {
          name: topicTitle("human-ai-responsibility"),
        }),
      ) + 1,
    );
    expect(note.nextElementSibling?.textContent).toContain("Problem");
    expect(
      screen.getByText(
        "KI-Ausgaben können plausibel wirken, obwohl die KI falsche Annahmen über den Kontext getroffen hat oder Risiken und Folgen falsch eingeschätzt hat.",
      ),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Kernkonzept" })).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        name: "Anwendung in der Java- und Webentwicklung",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Grenzen des Konzepts" }),
    ).toBeTruthy();
  });

  it("shows editorial metadata and a consciously activated source link", () => {
    render(<TopicBrowser />);

    expect(
      screen.queryByRole("link", {
        name: sourceTitle("human-ai-responsibility", 0),
      }),
    ).toBeNull();

    fireEvent.click(
      screen.getByRole("button", {
        name: topicTitle("human-ai-responsibility"),
      }),
    );

    expect(screen.getByText("Veröffentlicht")).toBeTruthy();
    expect(screen.getByText("2026-09-20")).toBeTruthy();
    expect(screen.getByText("Fachlich geprüft")).toBeTruthy();
    expect(screen.getByText("Wiedervorlage")).toBeTruthy();
    expect(screen.getByText("Status")).toBeTruthy();
    const article = screen.getByRole("article", {
      name: topicTitle("human-ai-responsibility"),
    });
    expect(
      Array.from(article.querySelectorAll("section > h3"))
        .map((heading) => heading.textContent)
        .slice(-3),
    ).toEqual(["Quellen", "Praxisziele", "Redaktionelle Metadaten"]);

    const source = screen.getByRole("link", {
      name: sourceTitle("human-ai-responsibility", 0),
    });
    expect(source.getAttribute("href")).toBe(
      "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
    );
    expect(source.getAttribute("target")).toBe("_blank");
    expect(source.getAttribute("rel")).toBe("noreferrer");
  });

  it("shows primary sources first and hides an empty secondary group", () => {
    render(<TopicBrowser onPlayPodcast={vi.fn()} />);
    fireEvent.click(
      screen.getByRole("button", {
        name: topicTitle("tdd-for-domain-behavior"),
      }),
    );
    expect(screen.getByRole("heading", { name: "Primärquellen" })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Sekundärquellen" }),
    ).toBeTruthy();
    expect(
      Array.from(
        screen
          .getByRole("article")
          .querySelectorAll(
            ".source-description > a:not([download]), .source-description > button",
          ),
        (control) => control.textContent,
      ).slice(0, 3),
    ).toEqual([
      sourceTitle("tdd-for-domain-behavior", 0),
      sourceTitle("tdd-for-domain-behavior", 1),
      sourceTitle("tdd-for-domain-behavior", 2) + " [DE] abspielen",
    ]);
    cleanup();
    const item = topics.items[0];
    render(
      <TopicBrowser
        items={[
          {
            ...item,
            sources: item.sources.filter(
              (source) => source.origin === "primary",
            ),
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: item.title }));
    expect(screen.getByRole("heading", { name: "Primärquellen" })).toBeTruthy();
    expect(
      screen.queryByRole("heading", { name: "Sekundärquellen" }),
    ).toBeNull();
  });

  it("marks German source titles without changing the link", () => {
    const item = topics.items[0];
    render(
      <TopicBrowser
        items={[
          {
            ...item,
            sources: [
              { ...item.sources[0], title: "Deutsche Quelle", language: "de" },
            ],
          },
        ]}
      />,
    );
    expect(screen.queryByRole("link")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: item.title }));
    expect(
      screen.getByRole("link", { name: "Deutsche Quelle [DE]" }),
    ).toBeTruthy();
  });

  it.each([
    [1, "ca. 1 Min."],
    [20, "ca. 20 Min."],
    [21, "ca. 20 Min."],
    [22, "ca. 20 Min."],
    [23, "ca. 25 Min."],
    [43, "ca. 45 Min."],
    [57, "ca. 55 Min."],
    [58, "ca. 1 Std."],
    [59, "ca. 1 Std."],
    [60, "ca. 1 Std."],
    [74, "ca. 1 Std."],
    [75, "ca. 1,5 Std."],
    [104, "ca. 1,5 Std."],
    [105, "ca. 2 Std."],
    [180, "ca. 3 Std."],
    [195, "ca. 3,5 Std."],
  ])(
    "shows compact text time for %i minutes as %s and exact media duration",
    (readingMinutes, expectedTime) => {
      const item = topics.items[0];
      render(
        <TopicBrowser
          items={[
            {
              ...item,
              sources: [
                {
                  ...item.sources[0],
                  mediaType: "text",
                  readingMinutes,
                  publishedAt: undefined,
                  updatedAt: undefined,
                },
                {
                  ...item.sources[0],
                  title: "Podcast mit Laufzeit",
                  url: "https://example.test/audio-1",
                  origin: "secondary",
                  language: "de",
                  mediaType: "audio",
                  duration: "1:37:13",
                  publishedAt: undefined,
                  updatedAt: undefined,
                },
              ],
            },
          ]}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: item.title }));
      const textSource = screen.getByRole("link", {
        name: sourceTitle("human-ai-responsibility", 0),
      });
      expect(sourceText(textSource.parentElement)).toBe(
        sourceTitle("human-ai-responsibility", 0) + " · " + expectedTime,
      );
      const timedSource = screen.getByRole("link", {
        name: "Podcast mit Laufzeit [DE]",
      });
      expect(sourceText(timedSource.parentElement)).toBe(
        "Podcast mit Laufzeit [DE] 1:37:13",
      );
      expect(
        timedSource.parentElement?.querySelector("svg[aria-label='Audio']"),
      ).toBeTruthy();
      expect(screen.queryByText(/Textzeiten schätzen/)).toBeNull();
    },
  );
  it("shows source modification or publication dates after time across all media, without invented dates", () => {
    const item = topics.items[0];
    const sources = [
      {
        ...item.sources[0],
        title: "Text",
        url: "https://example.test/text",
        mediaType: "text" as const,
        readingMinutes: 43,
        publishedAt: "2025-01-01",
        updatedAt: "2026-12-03",
      },
      {
        ...item.sources[0],
        title: "Audio",
        url: "https://example.test/audio",
        mediaType: "audio" as const,
        duration: "1:37:13",
        publishedAt: "2026-11",
        updatedAt: undefined,
      },
      {
        ...item.sources[0],
        title: "Video",
        url: "https://example.test/video",
        mediaType: "video" as const,
        duration: "96:14",
        learningSegment: { start: "10:00", end: "52:36" },
        publishedAt: "2026-10-04",
        updatedAt: "2026-12-01",
      },
      {
        ...item.sources[0],
        title: "Ohne Datum",
        url: "https://example.test/unknown",
        mediaType: "text" as const,
        readingMinutes: 13,
        publishedAt: undefined,
        updatedAt: undefined,
      },
    ];
    render(<TopicBrowser items={[{ ...item, sources }]} paths={[]} />);
    fireEvent.click(screen.getByRole("button", { name: item.title }));
    for (const [title, expected, date] of [
      ["Text", "Text · ca. 45 Min. · Dez. 26", "2026-12-03"],
      ["Audio", "Audio 1:37:13 · Nov. 26", "2026-11"],
      [
        "Video",
        "Video 96:14 · Dez. 26 · Lernabschnitt: 10:00–52:36",
        "2026-12-01",
      ],
      ["Ohne Datum", "Ohne Datum · ca. 13 Min.", undefined],
    ] as const) {
      const row = screen.getByRole("link", { name: title }).parentElement;
      expect.soft(sourceText(row), title).toBe(expected);
      expect
        .soft(
          row?.querySelector(":scope > time")?.getAttribute("datetime"),
          title,
        )
        .toBe(date);
    }
  });
});

function openPathPicker() {
  const trigger = screen.queryByRole("button", {
    name: "Filter",
  });
  if (!trigger) throw new Error("Der direkte Lernpfad-Einstieg fehlt.");
  fireEvent.click(trigger);
  return screen.getByRole("group", { name: "Lernpfade auswählen" });
}

describe("Lernpfade-Auswahl", () => {
  const items = topics.items.slice(0, 4).map((item, index) => ({
    ...item,
    title: `Menüthema ${index}`,
  }));
  const paths = [
    { name: "Später", topicIds: [items[1].id, items[2].id] },
    { name: "Früher", topicIds: [items[0].id, items[1].id] },
    { name: "Viertes", topicIds: [items[3].id] },
  ];
  const checkedNames = (picker: HTMLElement) =>
    within(picker)
      .getAllByRole("checkbox")
      .filter((checkbox) => (checkbox as HTMLInputElement).checked)
      .map((checkbox) => checkbox.closest("label")?.textContent);

  it("saves every path change and restores names independently of catalog order and learning state", () => {
    const key = "lernluchs.learning-path-filter.v1";
    const learned = JSON.stringify({
      version: 1,
      learnedTopicIds: [items[0].id],
    });
    localStorage.setItem("lernluchs.learning-progress.v1", learned);
    const mount = (catalog = paths) =>
      render(
        <TopicBrowser
          items={items}
          paths={catalog}
          learnedTopicIds={[items[0].id]}
        />,
      );
    mount();
    const writes = vi.spyOn(Storage.prototype, "setItem");
    const picker = openPathPicker();
    for (const name of ["Früher", "Später"]) {
      fireEvent.click(within(picker).getByRole("checkbox", { name }));
    }
    expect(
      writes.mock.calls.filter(([storageKey]) => storageKey === key),
    ).toHaveLength(2);
    cleanup();
    mount([...paths].reverse());
    expect(checkedNames(openPathPicker())).toEqual(["Früher", "Später"]);
    fireEvent.click(screen.getByRole("button", { name: "Schließen" }));
    fireEvent.click(screen.getByRole("button", { name: "Später" }));
    cleanup();
    mount();
    expect(checkedNames(openPathPicker())).toEqual(["Später"]);
    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade zurücksetzen" }),
    );
    cleanup();
    mount();
    expect(checkedNames(openPathPicker())).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Schließen" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade von Menüthema 1 filtern" }),
    );
    cleanup();
    mount();
    expect(checkedNames(openPathPicker())).toEqual(["Früher", "Später"]);
    expect(localStorage.getItem("lernluchs.learning-progress.v1")).toBe(
      learned,
    );
    expect(localStorage.getItem(viewPreferenceKey)).toBe("topics");
  });

  it("ignores missing paths and falls back safely for absent or invalid stored filters without writing", () => {
    const key = "lernluchs.learning-path-filter.v1";
    const cases: [string | null, string[]][] = [
      [null, []],
      ["{", []],
      [JSON.stringify({ version: 2, pathNames: ["Früher"] }), []],
      [JSON.stringify({ version: 1, pathNames: [5] }), []],
      [JSON.stringify({ version: 1, pathNames: [] }), []],
      [JSON.stringify({ version: 1, pathNames: ["Entfernt"] }), []],
      [
        JSON.stringify({ version: 1, pathNames: ["Entfernt", "Früher"] }),
        ["Früher"],
      ],
    ];
    for (const [stored, expected] of cases) {
      if (stored === null) localStorage.removeItem(key);
      else localStorage.setItem(key, stored);
      const writes = vi.spyOn(Storage.prototype, "setItem");
      render(<TopicBrowser items={items} paths={paths} />);
      expect(checkedNames(openPathPicker()), stored ?? "missing").toEqual(
        expected,
      );
      expect(writes).not.toHaveBeenCalled();
      cleanup();
      writes.mockRestore();
    }
  });

  it("keeps path filtering usable with blocked storage and reports unsuccessful saves until a retry succeeds", () => {
    const read = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    render(<TopicBrowser items={items} paths={paths} />);
    const picker = openPathPicker();
    expect(checkedNames(picker)).toEqual([]);
    read.mockRestore();
    const write = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Früher" }));
    expect(checkedNames(picker)).toEqual(["Früher"]);
    expect(screen.getByRole("status").textContent).toContain(
      "Lernpfadauswahl nicht speichern",
    );
    write.mockRestore();
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Später" }));
    expect(screen.queryByRole("status")).toBeNull();
    cleanup();
    render(<TopicBrowser items={items} paths={paths} />);
    expect(checkedNames(openPathPicker())).toEqual(["Früher", "Später"]);
  });

  it("filters immediately by a union, keeps the search and closes hidden details", () => {
    render(<TopicBrowser items={items} paths={paths} />);
    fireEvent.click(screen.getByRole("button", { name: "Menüthema 0" }));
    const picker = openPathPicker();
    expect(checkedNames(picker)).toEqual([]);
    expect(
      document.querySelector(".learning-path-picker-count")?.textContent,
    ).toBe("0 / 3 Lernpfade (alle Themen)");
    for (const name of ["Früher", "Später"]) {
      fireEvent.click(within(picker).getByRole("checkbox", { name }));
    }
    expect(checkedNames(picker)).toEqual(["Früher", "Später"]);
    expect(
      document.querySelector(".learning-path-picker-count")?.textContent,
    ).toBe("2 / 3 Lernpfade (3 / 4 Themen)");
    expect(
      within(screen.getByRole("navigation", { name: "Themen" }))
        .getAllByRole("button", { name: /^Menüthema/ })
        .map((button) => button.textContent),
    ).toEqual(["Menüthema 0", "Menüthema 1", "Menüthema 2"]);
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Früher" }));
    expect(screen.queryByRole("article", { name: "Menüthema 0" })).toBeNull();
    fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
      target: { value: "Menüthema 2" },
    });
    expect(
      within(screen.getByRole("navigation", { name: "Themen" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(1);
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Später" }));
    expect(checkedNames(picker)).toEqual([]);
    expect(filterSummary()).toBeUndefined();
    fireEvent.click(screen.getByRole("button", { name: "Schließen" }));
    expect(checkedNames(openPathPicker())).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Schließen" }));
    fireEvent.click(screen.getByRole("button", { name: "Filter aufheben" }));
    expect(screen.queryByRole("article", { name: "Menüthema 0" })).toBeNull();
    expect(
      within(screen.getByRole("navigation", { name: "Themen" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(4);
  });

  it("keeps a full selection after closing and remounting", () => {
    render(<TopicBrowser items={items} paths={paths} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
      target: { value: "Menüthema 0" },
    });
    const picker = openPathPicker();
    for (const checkbox of within(picker).getAllByRole("checkbox")) {
      fireEvent.click(checkbox);
    }
    expect(checkedNames(picker)).toEqual(["Früher", "Später", "Viertes"]);
    expect(
      document.querySelector(".learning-path-picker-count")?.textContent,
    ).toBe("3 / 3 Lernpfade (1 / 4 Themen)");
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Viertes" }));
    expect(checkedNames(picker)).toEqual(["Früher", "Später"]);
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Viertes" }));
    fireEvent.click(screen.getByRole("button", { name: "Schließen" }));
    expect(filterSummary()).toBeUndefined();
    expect(
      (
        screen.getByRole("textbox", {
          name: "Schnellfilter",
        }) as HTMLInputElement
      ).value,
    ).toBe("Menüthema 0");
    expect(checkedNames(openPathPicker())).toEqual([
      "Früher",
      "Später",
      "Viertes",
    ]);
    cleanup();
    render(<TopicBrowser items={items} paths={paths} />);
    expect(checkedNames(openPathPicker())).toEqual([
      "Früher",
      "Später",
      "Viertes",
    ]);
  });

  it("restores icon and single-path selections and closes with Escape or outside click", () => {
    render(<TopicBrowser items={items} paths={paths} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Lernpfade von Menüthema 1 filtern" }),
    );
    let picker = openPathPicker();
    expect(checkedNames(picker)).toEqual(["Früher", "Später"]);
    fireEvent.keyDown(picker, { key: "Escape" });
    expect(
      screen.queryByRole("group", { name: "Lernpfade auswählen" }),
    ).toBeNull();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Filter" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Später" }));
    picker = openPathPicker();
    expect(checkedNames(picker)).toEqual(["Später"]);
    fireEvent.pointerDown(document.body);
    expect(
      screen.queryByRole("group", { name: "Lernpfade auswählen" }),
    ).toBeNull();
    expect(checkedNames(openPathPicker())).toEqual(["Später"]);
  });

  it("resets only the path selection without closing the picker or clearing search", () => {
    render(<TopicBrowser items={items} paths={paths} />);
    const picker = openPathPicker();
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Früher" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
      target: { value: "Menüthema 1" },
    });
    const reset = screen.queryByRole("button", {
      name: "Lernpfade zurücksetzen",
    });
    if (!reset) throw new Error("Zurücksetzen fehlt in der Lernpfadauswahl.");
    expect(
      document.querySelector(".learning-path-picker-count")?.textContent,
    ).toBe("1 / 3 Lernpfade (1 / 4 Themen)");
    fireEvent.click(reset);
    expect(checkedNames(picker)).toEqual([]);
    expect(screen.getByRole("group", { name: "Lernpfade auswählen" })).toBe(
      picker,
    );
    expect(
      document.querySelector(".learning-path-picker-count")?.textContent,
    ).toBe("0 / 3 Lernpfade (1 / 4 Themen)");
    expect(
      (
        screen.getByRole("textbox", {
          name: "Schnellfilter",
        }) as HTMLInputElement
      ).value,
    ).toBe("Menüthema 1");
    expect(filterSummary()).toBeUndefined();
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Später" }));
    expect(checkedNames(picker)).toEqual(["Später"]);
  });

  it("labels complete topic coverage as all topics even with only some paths selected", () => {
    render(
      <TopicBrowser
        items={items}
        paths={[
          ...paths,
          { name: "Alle", topicIds: items.map((item) => item.id) },
        ]}
      />,
    );
    const picker = openPathPicker();
    fireEvent.click(within(picker).getByRole("checkbox", { name: "Alle" }));
    expect(
      document.querySelector(".learning-path-picker-count")?.textContent,
    ).toBe("1 / 4 Lernpfade (alle Themen)");
  });
});

function topicTitle(id: string) {
  return topics.items.find((item) => item.id === id)!.title;
}
function sourceTitle(id: string, index: number) {
  return topics.items.find((item) => item.id === id)!.sources[index].title;
}
function pathName(index: number) {
  return topics.paths![index].name;
}

const fields = [
  "title",
  "everydayAnchor",
  "problem",
  "coreConcept",
  "javaWebUse",
  "boundary",
] as const;
const items = fields.map((field, index) => ({
  ...topics.items[0],
  id: `search-${index}`,
  title: field === "title" ? "KONZEPT DER Suche" : `Thema ${index}`,
  everydayAnchor:
    field === "everydayAnchor"
      ? "KONZEPT DER Suche"
      : "Mein Agent hat sich verrannt.",
  content: {
    ...topics.items[0].content,
    problem: field === "problem" ? "KONZEPT DER Suche" : "Problem",
    coreConcept: field === "coreConcept" ? "KONZEPT DER Suche" : "Konzept",
    javaWebUse: field === "javaWebUse" ? "KONZEPT DER Suche" : "Anwendung",
    boundary: field === "boundary" ? "KONZEPT DER Suche" : "Grenzen",
  },
}));

function search(value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: "Schnellfilter" }), {
    target: { value },
  });
}

function visibleTitles() {
  return Array.from(
    screen.getByRole("navigation", { name: "Themen" }).querySelectorAll("li"),
  ).map((row) => row.textContent);
}

describe("Schnellfilter", () => {
  it("requires the same goal for a concept, title or goal text and focus", () => {
    const gates = topics.items.find(
      (item) => item.id === "deterministic-agent-verification-gates",
    )!;
    render(<TopicBrowser items={[gates]} />);
    fireEvent.click(screen.getByRole("button", { name: "Filter" }));
    fireEvent.click(
      screen.getByRole("checkbox", {
        name: "KI auswählen, betreiben und verantworten",
      }),
    );
    search("Shell-Hooks");
    expect.soft(visibleTitles()).toEqual([]);
    search(gates.subtopics[2].practiceGoal);
    expect.soft(visibleTitles()).toHaveLength(1);
    search(gates.subtopics[2].title);
    expect.soft(visibleTitles()).toHaveLength(1);
    search(gates.everydayAnchor);
    expect(visibleTitles()).toHaveLength(1);
  });

  it("clears only text with Escape in the field, preserving the path and focus", () => {
    render(
      <TopicBrowser
        items={items}
        paths={[{ name: "Suchpfad", topicIds: [items[0].id, items[1].id] }]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${items[0].title} filtern`,
      }),
    );
    search("Thema 1");
    const input = screen.getByRole("textbox", {
      name: "Schnellfilter",
    }) as HTMLInputElement;
    input.focus();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(input.value).toBe("Thema 1");
    fireEvent.keyDown(input, { key: "Escape" });
    expect(input.value).toBe("");
    expect(document.activeElement).toBe(input);
    expect(visibleTitles()).toEqual(
      items.slice(0, 2).map((item) => item.title),
    );
    expect(
      screen.getByRole("region", { name: "Aktive Lernpfade" }),
    ).toBeTruthy();
    fireEvent.keyDown(input, { key: "Escape" });
    expect(visibleTitles()).toHaveLength(2);
    search("Thema 1");
    const topic = screen.getByRole("button", { name: "Thema 1" });
    topic.focus();
    fireEvent.keyDown(topic, { key: "Escape" });
    expect(input.value).toBe("Thema 1");
  });

  it("matches literal case-insensitive substrings in every field in both list views", () => {
    for (const field of fields) {
      for (const view of ["Themen", "Kommt mir bekannt vor"]) {
        render(
          <TopicBrowser items={[items[fields.indexOf(field)]]} paths={[]} />,
        );
        fireEvent.click(screen.getByRole("button", { name: view }));
        const dataset = `${field} / ${view}`;
        search("zept d");
        expect.soft(visibleTitles(), dataset).toHaveLength(1);
        search("zept der Suche!");
        expect.soft(visibleTitles(), dataset).toEqual([]);
        expect
          .soft(screen.queryByText("Keine Themen gefunden."), dataset)
          .toBeTruthy();
        search("zept der");
        expect.soft(visibleTitles(), dataset).toHaveLength(1);
        search("");
        expect.soft(visibleTitles(), dataset).toHaveLength(1);
        expect
          .soft(
            screen.queryByRole("button", { name: "Filter aufheben" }),
            dataset,
          )
          .toBeNull();
        cleanup();
      }
    }
  });

  it("uses the complete literal text within one field and excludes sources and metadata", () => {
    render(<TopicBrowser items={items} paths={[]} />);
    search("zept d");
    expect(visibleTitles()).toEqual(items.map((item) => item.title));
    for (const query of [
      "Konzept Suche",
      "Problem Konzept",
      " Suche ",
      items[0].sources[0].url,
      items[0].sources[0].title,
      items[0].editorial.reviewedAt,
      items[0].id,
    ]) {
      search(query);
      expect(visibleTitles()).toEqual([]);
    }
  });

  it("intersects with path filters and clears both even with no results", () => {
    const paths = [{ name: "Suchpfad", topicIds: [items[0].id, items[1].id] }];
    render(<TopicBrowser items={items} paths={paths} />);
    search("zept d");
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lernpfade von ${items[0].title} filtern`,
      }),
    );
    expect(visibleTitles()).toEqual(
      items.slice(0, 2).map((item) => item.title),
    );
    fireEvent.click(screen.getByRole("button", { name: "Suchpfad" }));
    search("Thema 4");
    expect(visibleTitles()).toEqual([]);
    search("");
    expect(visibleTitles()).toHaveLength(2);
    search("unauffindbar");
    expect(
      screen.getAllByRole("button", { name: "Filter aufheben" }),
    ).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Filter aufheben" }));
    expect(
      (
        screen.getByRole("textbox", {
          name: "Schnellfilter",
        }) as HTMLInputElement
      ).value,
    ).toBe("");
    expect(visibleTitles()).toEqual(items.map((item) => item.title));
    expect(
      screen.queryByRole("region", { name: "Aktive Lernpfade" }),
    ).toBeNull();
  });

  it("keeps matching details, replaces excluded details with the invitation, and does not reopen them", () => {
    render(<TopicBrowser items={items} paths={[]} />);
    fireEvent.click(screen.getByRole("button", { name: "Thema 1" }));
    search("zept d");
    expect(screen.getByRole("article", { name: "Thema 1" })).toBeTruthy();
    search("Thema 4");
    expect(screen.queryByRole("article")).toBeNull();
    expect(
      screen.getByText(
        "Wähle links ein Thema aus, um mehr darüber zu erfahren.",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Das vorher geöffnete Thema „Thema 1“ passt nicht mehr zum Filter.",
      ),
    ).toBeTruthy();
    expect(screen.queryByRole("region", { name: "Hilfe" })).toBeNull();
    search("");
    expect(screen.queryByRole("article")).toBeNull();
  });
});

it("shows practice goals below sources and displays only current, topic-scoped progress before the learning check", () => {
  const item = {
    ...topics.items[0],
    subtopics: [
      {
        id: "responsibility",
        title: "Verantwortung",
        rank: 1,
        focus: PracticeGoalFocus.DevelopWithAI,
        practiceGoal: "Verantwortung im Projekt geklärt",
        relevanceIds: ["human-ai-responsibility"],
      },
      {
        id: "control",
        title: "Kontrolle",
        rank: 2,
        focus: PracticeGoalFocus.DevelopWithAI,
        practiceGoal: "Menschliche Kontrolle eingerichtet",
        relevanceIds: ["human-ai-responsibility"],
      },
    ],
  };
  const change = vi.fn();
  const props = {
    items: [item],
    paths: [],
    onPracticeGoalCompletedChange: change,
    onStartLearningCheck: vi.fn(),
    availableLearningCheckTopicIds: [item.id],
  };
  const view = render(
    <TopicBrowser
      {...props}
      completedPracticeGoals={[
        { topicId: "other", subtopicId: "control" },
        { topicId: item.id, subtopicId: "removed" },
      ]}
    />,
  );
  expect(screen.queryByRole("img", { name: /Praxisziele/ })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: item.title }));
  const headings = screen
    .getAllByRole("heading")
    .map((node) => node.textContent);
  expect(headings.indexOf("Praxisziele")).toBeGreaterThan(
    headings.indexOf("Quellen"),
  );
  expect(headings.indexOf("Praxisziele")).toBeLessThan(
    headings.indexOf("Redaktionelle Metadaten"),
  );
  const checkbox = screen.getByRole("checkbox", {
    name: item.subtopics[0].practiceGoal,
  });
  fireEvent.click(checkbox);
  expect(change).toHaveBeenLastCalledWith(item.id, "responsibility", true);
  view.rerender(
    <TopicBrowser
      {...props}
      completedPracticeGoals={[
        { topicId: item.id, subtopicId: "responsibility" },
      ]}
    />,
  );
  const partial = screen.getByRole("img", {
    name: "Praxisziele: 1 von 2 erreicht",
  });
  expect(partial.querySelector("text")).toBeNull();
  expect(
    (
      screen.getByRole("checkbox", {
        name: item.subtopics[0].practiceGoal,
      }) as HTMLInputElement
    ).checked,
  ).toBe(true);
  fireEvent.click(
    screen.getByRole("checkbox", { name: item.subtopics[0].practiceGoal }),
  );
  expect(change).toHaveBeenLastCalledWith(item.id, "responsibility", false);
  view.rerender(
    <TopicBrowser
      {...props}
      completedPracticeGoals={item.subtopics.map((part) => ({
        topicId: item.id,
        subtopicId: part.id,
      }))}
    />,
  );
  expect(
    screen.getByRole("img", { name: "Praxisziele: alle 2 erreicht" }),
  ).toBeTruthy();
  // A later editorial addition must be outstanding, without losing the two old marks.
  view.rerender(
    <TopicBrowser
      {...props}
      items={[
        {
          ...item,
          subtopics: [
            ...item.subtopics,
            {
              ...item.subtopics[0],
              id: "new",
              rank: 3,
              focus: PracticeGoalFocus.DevelopWithAI,
              practiceGoal: "Weiteren Teil angewendet",
            },
          ],
        },
      ]}
      completedPracticeGoals={item.subtopics.map((part) => ({
        topicId: item.id,
        subtopicId: part.id,
      }))}
    />,
  );
  expect(
    screen.getByRole("img", { name: "Praxisziele: 2 von 3 erreicht" }),
  ).toBeTruthy();
});
it("clears the focus selection for an adventure request and keeps the legend independent", () => {
  const items = topics.items.slice(0, 2);
  const change = vi.fn();
  const view = render(
    <TopicBrowser
      items={items}
      paths={topics.paths}
      onPracticeGoalCompletedChange={change}
    />,
  );
  openPathPicker();
  const choice = screen.queryByRole("checkbox", { name: "Mit KI entwickeln" });
  if (!choice) throw new Error("Schwerpunkt fehlt");
  fireEvent.click(choice);
  expect(screen.queryByRole("button", { name: items[0].title })).toBeNull();
  view.rerender(
    <TopicBrowser
      items={items}
      paths={topics.paths}
      requestedTopic={{ id: items[0].id, request: 1 }}
      onPracticeGoalCompletedChange={change}
    />,
  );
  const article = screen.getByRole("article");
  fireEvent.click(within(article).getByText("Symbole der Schwerpunkte"));
  expect(change).not.toHaveBeenCalled();
  expect(
    within(article).getAllByRole("img", {
      name: "KI auswählen, betreiben und verantworten",
    }),
  ).toHaveLength(2);
  view.unmount();
  render(<TopicBrowser items={items} paths={topics.paths} />);
  expect(screen.getByRole("button", { name: items[0].title })).toBeTruthy();
});
