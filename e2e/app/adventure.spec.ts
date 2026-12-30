import { expect, test } from "@playwright/test";
import { topicReferences } from "../../src/verticals/topics/data";

test("previews the chosen adventure before creating a story", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  const selection = page.getByRole("combobox", {
    name: "Abenteuer",
    exact: true,
  });
  await selection.selectOption("warehouse");
  await expect(
    page.getByRole("heading", {
      name: "Die Palette stimmt nicht.",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Dein Lager. Dein Weg.", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Du startest mit einer per KI erzeugten Support-App/),
  ).toBeHidden();
  await selection.selectOption("support");
  await expect(
    page.getByRole("heading", {
      name: "„Das lasse ich mir schnell bauen.“",
      exact: true,
    }),
  ).toBeVisible();
  expect(
    await page.evaluate(() =>
      localStorage.getItem("lernluchs.architecture-adventure.v1"),
    ),
  ).toBeNull();
  await page.getByRole("button", { name: "Neue Geschichte" }).click();
  for (const width of [1920, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const edges = await page.evaluate(() => {
      const gutter = parseFloat(
        getComputedStyle(document.querySelector("h1")!).paddingLeft,
      );
      const intro = document
        .querySelector(".adventure-intro")!
        .getBoundingClientRect();
      const reader = document
        .querySelector(".adventure-reader")!
        .getBoundingClientRect();
      const viewport = document.documentElement.clientWidth;
      return {
        gutter,
        left: intro.left,
        right: viewport - intro.right,
        readerRight: viewport - reader.right,
      };
    });
    expect(edges.left).toBeCloseTo(edges.gutter, 0);
    expect(edges.right).toBeCloseTo(edges.gutter, 0);
    expect(edges.readerRight).toBeCloseTo(edges.gutter, 0);
  }
});

for (const setting of [
  {
    id: "warehouse",
    title: "Lagerverwaltung",
    first: "Elf Kartons auf der Palette.",
    choice: "Festlegen, was bei einer Mengenabweichung passieren muss",
    topicId: "ears-requirements",
    topicTitle: "EARS: Anforderungen präzise formulieren",
    practiceGoal:
      "Anforderungen für den Agenten mit passenden EARS-Satzmustern präzisiert",
    next: "Cem zählt. Die App fragt nach.",
    heading: "Dein Lager. Dein Weg.",
  },
  {
    id: "steampunk",
    title: "Der Messingautomat",
    first: "Die dreizehnte Glocke",
    choice: "Mit Ada die Gewalt über die Schleusen zurückgewinnen",
    topicId: "human-ai-responsibility",
    topicTitle: "Mensch und KI: Verantwortung bleibt menschlich",
    practiceGoal:
      "Prüfkriterien und menschliche Kontrolle für KI-Ergebnisse festgelegt",
    next: "Zwei Zeiger im Wasserwerk",
    heading: "Der Messingautomat von Grauhafen",
  },
]) {
  test(`plays a ${setting.id} story alongside support and preserves learning data`, async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(
      (ids) => {
        localStorage.setItem(
          "lernluchs.learning-progress.v1",
          JSON.stringify({ version: 1, learnedTopicIds: ids }),
        );
        localStorage.setItem(
          "lernluchs.architecture-adventure.v1",
          JSON.stringify({
            version: 1,
            treeVersion: 1,
            stories: [
              {
                id: "old-support",
                name: "Alter Support",
                decisions: ["clarify-behavior"],
              },
            ],
          }),
        );
        localStorage.setItem(
          "lernluchs.source-completion.v1",
          JSON.stringify({
            version: 1,
            completedSourceUrls: ["https://example.org/kept"],
          }),
        );
      },
      topicReferences
        .filter((topic) => topic.id !== setting.topicId)
        .map((topic) => topic.id),
    );
    await page.reload();
    await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
    await page
      .getByRole("combobox", { name: "Abenteuer", exact: true })
      .selectOption(setting.id);
    await page.getByRole("button", { name: "Neue Geschichte" }).click();
    const article = page.getByRole("article", {
      name: setting.first,
    });
    const firstChoice = article.getByRole("button", {
      name: setting.choice,
    });
    await expect(firstChoice).toBeDisabled();
    await article
      .getByRole("button", {
        name: `Zum Thema: ${setting.topicTitle}`,
      })
      .click();
    await page
      .getByRole("checkbox", {
        name: setting.practiceGoal,
      })
      .check();
    await page.getByRole("button", { name: "Zur Geschichte" }).click();
    await expect(firstChoice).toBeEnabled();
    await firstChoice.click();
    await expect(
      page.getByRole("article").getByRole("heading", { level: 2 }),
    ).toHaveText(setting.next);
    await page.goBack();
    await expect(
      page.getByRole("heading", { name: "Deine Entscheidung", exact: true }),
    ).toBeVisible();
    await page.goForward();
    for (let step = 0; step < 30; step++) {
      const action = page
        .locator(".adventure-reader .adventure-select")
        .first();
      if (!(await action.count())) break;
      await expect(action).toBeEnabled();
      await action.click();
    }
    await expect(
      page.getByRole("heading", {
        name: "Diese Geschichte ist abgeschlossen.",
      }),
    ).toBeVisible();
    const snapshot = await page.evaluate(() => ({
      stories: localStorage.getItem("lernluchs.architecture-adventure.v1"),
      goals: localStorage.getItem("lernluchs.practice-goal-completion.v1"),
      progress: localStorage.getItem("lernluchs.learning-progress.v1"),
      sources: localStorage.getItem("lernluchs.source-completion.v1"),
    }));
    await page.reload();
    const completed = page.getByText("1 abgeschlossenes Abenteuer", {
      exact: true,
    });
    await expect(completed).toBeVisible();
    await completed.click();
    const card = page.locator(".adventure-completed");
    expect(
      await card.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
    ).toBe(true);
    await page
      .getByRole("button", { name: `${setting.title} 2`, exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: setting.heading }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Diese Geschichte ist abgeschlossen.",
      }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Alter Support", exact: true })
      .click();
    await expect(
      page.getByRole("article").getByRole("heading", { level: 2 }),
    ).toHaveText("„Hilfreich“ reicht als Anforderung nicht.");
    await page
      .getByRole("button", { name: `${setting.title} 2`, exact: true })
      .click();
    await page.getByRole("button", { name: "Löschen", exact: true }).click();
    await page
      .getByRole("button", {
        name: "Geschichte endgültig löschen",
        exact: true,
      })
      .click();
    await expect(completed).toHaveCount(0);
    const remaining = await page.evaluate(() => ({
      stories: localStorage.getItem("lernluchs.architecture-adventure.v1"),
      goals: localStorage.getItem("lernluchs.practice-goal-completion.v1"),
      progress: localStorage.getItem("lernluchs.learning-progress.v1"),
      sources: localStorage.getItem("lernluchs.source-completion.v1"),
    }));
    expect(remaining).toEqual({
      ...snapshot,
      stories: JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          {
            id: "old-support",
            name: "Alter Support",
            decisions: ["clarify-behavior"],
          },
        ],
      }),
    });
  });
}

test("keeps the topic list when switching from an open topic through the adventure", async ({
  page,
  isMobile,
}) => {
  test.skip(
    !isMobile,
    "The single-column topic view provides the return-to-list action.",
  );
  await page.goto("/");
  await page
    .getByRole("button", { name: topicReferences[0].title, exact: true })
    .click();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await page.getByRole("button", { name: "Neue Geschichte" }).click();
  await page.getByRole("button", { name: "Themenübersicht" }).click();
  await page.getByRole("button", { name: "← Zur Themenliste" }).click();
  await expect(
    page.getByRole("textbox", { name: "Schnellfilter" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Themenübersicht" }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("returns to the previous chapter after reopening and continuing a saved story", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(
    (ids) => {
      localStorage.setItem(
        "lernluchs.learning-progress.v1",
        JSON.stringify({ version: 1, learnedTopicIds: ids }),
      );
      localStorage.setItem(
        "lernluchs.architecture-adventure.v1",
        JSON.stringify({
          version: 1,
          treeVersion: 1,
          stories: [
            {
              id: "saved",
              name: "Vorhandene Geschichte",
              contentVersion: 2,
              decisions: ["clarify-behavior", "keep-small", "evaluate-small"],
            },
            { id: "other", name: "Andere Geschichte", decisions: [] },
          ],
        }),
      );
    },
    topicReferences.map((topic) => topic.id),
  );
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  for (const selectAgain of [false, true]) {
    if (selectAgain) {
      await page
        .getByRole("button", { name: "Andere Geschichte", exact: true })
        .click();
      await page
        .getByRole("button", { name: "Vorhandene Geschichte", exact: true })
        .click();
    }
    const heading = page
      .getByRole("article")
      .getByRole("heading", { level: 2 });
    const previous = await heading.innerText();
    await page.locator(".adventure-select").first().click();
    await page.goBack();
    await expect(heading).toHaveText(previous);
    await expect(
      page.getByRole("heading", { name: "Deine Entscheidung" }),
    ).toBeVisible();
  }
});

test("returns to the story with browser Back after choosing and after opening a topic", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "lernluchs.learning-progress.v1",
      JSON.stringify({ version: 1, learnedTopicIds: ["ears-requirements"] }),
    ),
  );
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await page.getByRole("button", { name: "Neue Geschichte" }).click();
  const firstHeading = await page
    .getByRole("article")
    .getByRole("heading", { level: 2 })
    .innerText();
  await page
    .getByRole("button", { name: "Erst klären, was eine gute Antwort ist" })
    .click();
  const secondHeading = await page
    .getByRole("article")
    .getByRole("heading", { level: 2 })
    .innerText();
  await page.goBack();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 2 }),
  ).toHaveText(firstHeading);
  await expect(
    page.getByRole("heading", { name: "Deine Entscheidung" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "Erst klären, was eine gute Antwort ist",
    }),
  ).toHaveCount(0);
  await page.goForward();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 2 }),
  ).toHaveText(secondHeading);
  const topic = page
    .getByRole("article")
    .getByRole("button", { name: /^Zum Thema:/ })
    .first();
  await topic.click();
  const activeArea = page
    .getByRole("group", { name: "Lernbereiche" })
    .getByRole("button", { pressed: true });
  const topicsTab = page
    .getByRole("group", { name: "Lernbereiche" })
    .getByRole("button", { name: "Themenübersicht" });
  await expect(activeArea).toHaveText("Themenübersicht");
  await activeArea.click();
  if (isMobile)
    await page.getByRole("button", { name: "← Zur Themenliste" }).click();
  for (const name of ["Hilfe öffnen", "Impressum öffnen"]) {
    await page.getByRole("button", { name }).click();
    await expect(
      page.getByRole("button", { name: "Zur Geschichte" }),
    ).toBeVisible();
    await topicsTab.click();
  }
  await expect(
    page.getByRole("button", { name: "Zur Geschichte" }),
  ).toBeVisible();
  const check = page
    .getByRole("button", { name: /^Lerncheck starten:/ })
    .first();
  await check.click();
  await expect(page.getByText("Frage 1 von 5")).toBeVisible();
  await page.goBack();
  await expect(page.getByText("Frage 1 von 5")).toHaveCount(0);
  await expect(activeArea).toHaveText("Themenübersicht");
  await expect(
    page.getByRole("button", { name: "Zur Geschichte" }),
  ).toBeVisible();
  await page.goBack();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 2 }),
  ).toHaveText(secondHeading);
  await expect(topic).toBeFocused();
  await expect(activeArea).toHaveText("Architektur-Abenteuer");
  await activeArea.press("ArrowRight");
  await expect(activeArea).toHaveText("Hilfe");
  await activeArea.press("ArrowLeft");
  await expect(activeArea).toHaveText("Architektur-Abenteuer");
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
  );
  await expect(activeArea).toBeFocused();
});

test("reads a support adventure, learns its exact goal, preserves decisions and manages independent stories", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("textbox", { name: "Schnellfilter" })
    .fill("kein-treffer-xyz");
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await page.getByRole("button", { name: "Neue Geschichte" }).click();
  const firstTitle = "Ein Prompt. Und plötzlich eine App.";
  const choiceTitle = "Erst klären, was eine gute Antwort ist";
  await expect(page.getByRole("heading", { name: firstTitle })).toBeVisible();
  await expect(page.getByRole("button", { name: choiceTitle })).toBeDisabled();
  await expect(
    page.getByRole("heading", {
      name: "„Hilfreich“ reicht als Anforderung nicht.",
    }),
  ).toHaveCount(0);
  const topicLink = page.getByRole("button", {
    name: "Zum Thema: EARS: Anforderungen präzise formulieren",
  });
  await topicLink.scrollIntoViewIfNeeded();
  await topicLink.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", {
      name: "EARS: Anforderungen präzise formulieren",
      exact: true,
    }),
  ).toBeFocused();
  await expect(
    page.getByRole("article", {
      name: "EARS: Anforderungen präzise formulieren",
    }),
  ).toBeVisible();
  await page
    .getByRole("checkbox", {
      name: "Anforderungen für den Agenten mit passenden EARS-Satzmustern präzisiert",
    })
    .check();
  await page.getByRole("button", { name: "Zur Geschichte" }).click();
  await expect(topicLink).toBeFocused();
  expect(
    await topicLink.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight;
    }),
  ).toBe(true);
  await page.getByRole("button", { name: choiceTitle }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", {
      name: "„Hilfreich“ reicht als Anforderung nicht.",
    }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Vorheriger Schritt" }).click();
  await expect(page.getByRole("heading", { name: firstTitle })).toBeVisible();
  await expect(page.getByRole("button", { name: choiceTitle })).toHaveCount(0);
  await expect(
    page.getByText("Den Fehler zuerst reproduzierbar machen", { exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("button", { name: "Nächster besuchter Schritt" })
    .click();
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await expect(
    page.getByRole("heading", {
      name: "„Hilfreich“ reicht als Anforderung nicht.",
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Umbenennen" }).click();
  await page
    .getByRole("textbox", { name: "Name der Geschichte" })
    .fill("Support-Pilot");
  await page.getByRole("button", { name: "Namen speichern" }).click();
  await page.getByRole("button", { name: "Neue Geschichte" }).click();
  await expect(page.getByRole("heading", { name: firstTitle })).toBeVisible();
  const library = page.getByRole("complementary", {
    name: "Deine Geschichten",
  });
  await library
    .getByRole("button", { name: "Support-Pilot", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "„Hilfreich“ reicht als Anforderung nicht.",
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Löschen", exact: true }).click();
  await page.getByRole("button", { name: "Behalten" }).click();
  await expect(
    library.getByRole("button", { name: "Support-Pilot", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Löschen", exact: true }).click();
  await page
    .getByRole("button", { name: "Geschichte endgültig löschen" })
    .click();
  await expect(
    library.getByRole("button", { name: "Support-Pilot", exact: true }),
  ).toHaveCount(0);
  await expect(page.getByRole("heading", { name: firstTitle })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("finishes an unlocked path and keeps its history after learning marks are removed", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "lernluchs.learning-progress.v1",
      JSON.stringify({
        version: 1,
        learnedTopicIds: [
          "tdd-for-domain-behavior",
          "agent-tool-and-mcp-permissions",
          "coding-harness-design",
        ],
      }),
    ),
  );
  await page.reload();
  await page.evaluate(() =>
    localStorage.setItem(
      "lernluchs.architecture-adventure.v1",
      JSON.stringify({
        version: 1,
        treeVersion: 1,
        stories: [
          { id: "legacy", name: "Bisherige Geschichte", decisions: [] },
        ],
      }),
    ),
  );
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  for (const name of [
    "Den Fehler zuerst reproduzierbar machen",
    "Vor dem Ticket-Tool die Rechte begrenzen",
    "Längere Arbeit nachvollziehbar wiederaufnehmen",
  ])
    await page.getByRole("button", { name }).click();
  await expect(
    page.getByRole("heading", { name: "Diese Geschichte ist abgeschlossen." }),
  ).toBeVisible();
  await page.evaluate(() =>
    localStorage.removeItem("lernluchs.learning-progress.v1"),
  );
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await expect(
    page.getByRole("heading", {
      name: "Nach dem Abbruch weißt du, wo es weitergeht.",
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Vorheriger Schritt" }).click();
  await expect(
    page.getByRole("heading", { name: "Deine Entscheidung" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "Längere Arbeit nachvollziehbar wiederaufnehmen",
    }),
  ).toHaveCount(0);
});

test("reads a complete longer path and preserves its history through a setback and reload", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(
    (ids) =>
      localStorage.setItem(
        "lernluchs.learning-progress.v1",
        JSON.stringify({ version: 1, learnedTopicIds: ids }),
      ),
    topicReferences.map((topic) => topic.id),
  );
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await page.getByRole("button", { name: "Neue Geschichte" }).click();
  const titles: string[] = [];
  const decisions: boolean[] = [];
  let eventBackChecked = false;
  for (let step = 0; step < 24; step++) {
    const reader = page.getByRole("article");
    titles.push(await reader.getByRole("heading", { level: 2 }).innerText());
    decisions.push(
      (await reader
        .getByRole("region", { name: "Deine nächste Entscheidung" })
        .count()) > 0,
    );
    if (
      await reader
        .getByRole("heading", { name: "Diese Geschichte ist abgeschlossen." })
        .count()
    )
      break;
    const choices = reader.locator(".adventure-select");
    await expect(choices.first()).toBeEnabled();
    const event =
      (await reader.getByRole("button", { name: "Weiterlesen" }).count()) > 0;
    await choices.first().click();
    if (event && !eventBackChecked) {
      const after = await reader.getByRole("heading", { level: 2 }).innerText();
      await page.goBack();
      await expect(reader.getByRole("heading", { level: 2 })).toHaveText(
        titles.at(-1)!,
      );
      await expect(
        reader.getByRole("button", { name: "Weiterlesen" }),
      ).toHaveCount(0);
      await page.goForward();
      await expect(reader.getByRole("heading", { level: 2 })).toHaveText(after);
      eventBackChecked = true;
    }
  }
  expect(titles.length).toBeGreaterThanOrEqual(12);
  expect(titles.length).toBeLessThanOrEqual(24);
  expect(eventBackChecked).toBe(true);
  await expect(
    page.getByRole("heading", { name: "Diese Geschichte ist abgeschlossen." }),
  ).toBeVisible();
  await page.evaluate(() =>
    localStorage.removeItem("lernluchs.learning-progress.v1"),
  );
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 2 }),
  ).toHaveText(titles.at(-1)!);
  for (let index = titles.length - 2; index >= 0; index--) {
    await page.getByRole("button", { name: "Vorheriger Schritt" }).click();
    await expect(
      page.getByRole("article").getByRole("heading", { level: 2 }),
    ).toHaveText(titles[index]);
    if (decisions[index]) {
      await expect(
        page.getByRole("heading", { name: "Deine Entscheidung" }),
      ).toBeVisible();
    } else {
      await expect(
        page.getByText("Dieser Abschnitt gehört zu deinem bisherigen Weg."),
      ).toBeVisible();
    }
    await expect(page.locator(".adventure-select")).toHaveCount(0);
  }
});

test("reopens, reloads and continues an old edition beside an unassignable story", async ({
  page,
}) => {
  const stored = {
    id: "old",
    name: "Frühe Fassung",
    decisions: ["clarify-behavior"],
  };
  const unassignable = {
    id: "desert",
    name: "Vergessene Geschichte",
    adventureId: "desert",
    contentVersion: 1,
    decisions: [],
  };
  await page.goto("/");
  await page.evaluate(
    ({ ids, legacy, orphan }) => {
      localStorage.setItem(
        "lernluchs.learning-progress.v1",
        JSON.stringify({ version: 1, learnedTopicIds: ids }),
      );
      localStorage.setItem(
        "lernluchs.architecture-adventure.v1",
        JSON.stringify({
          version: 1,
          treeVersion: 1,
          stories: [legacy, orphan],
        }),
      );
    },
    {
      ids: topicReferences.map((topic) => topic.id),
      legacy: stored,
      orphan: unassignable,
    },
  );
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await expect(page.getByText(/nicht mehr zuordnen/)).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Vergessene Geschichte", exact: true }),
  ).toHaveCount(0);
  const reader = page.getByRole("article");
  const heading = reader.getByRole("heading", { level: 2 });
  const titles: string[] = [];
  for (let step = 0; step < 30; step++) {
    titles.push(await heading.innerText());
    if (
      await reader
        .getByRole("heading", { name: "Diese Geschichte ist abgeschlossen." })
        .count()
    )
      break;
    await reader.locator(".adventure-select").first().click();
  }
  // Die gespeicherte Fassung endet nach vier Schritten, läuft also von Schritt
  // zwei in drei Schritten aus. Die aktuelle Fassung wäre mit ihren eingefügten
  // Schritten deutlich länger.
  expect(titles).toHaveLength(3);
  await expect(reader.getByText("4 Schritte, abgeschlossen")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Diese Geschichte ist abgeschlossen." }),
  ).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await expect(heading).toHaveText(titles.at(-1)!);
  await expect(
    page.getByRole("heading", { name: "Diese Geschichte ist abgeschlossen." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Vorheriger Schritt" }).click();
  await expect(
    page.getByRole("heading", { name: "Deine Entscheidung" }),
  ).toBeVisible();
  await expect(page.locator(".adventure-select")).toHaveCount(0);
  await page
    .getByRole("button", { name: "Nächster besuchter Schritt" })
    .click();
  await expect(heading).toHaveText(titles.at(-1)!);
  const saved = await page.evaluate(() =>
    localStorage.getItem("lernluchs.architecture-adventure.v1")!,
  );
  const stories = (
    JSON.parse(saved) as {
      stories: { id: string; name: string; decisions: string[] }[];
    }
  ).stories;
  expect(stories.at(-1)).toEqual(unassignable);
  expect(
    stories.find((story) => story.id === "old")?.decisions.length,
  ).toBeGreaterThan(1);
});
