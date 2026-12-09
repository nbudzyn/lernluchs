import { expect, test } from "@playwright/test";
import { topicReferences } from "../../src/verticals/topics/data";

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
  await expect(
    page.getByRole("button", { name: "Zur Geschichte" }),
  ).toBeVisible();
  if (isMobile)
    await page.getByRole("button", { name: "← Zur Themenliste" }).click();
  const check = page
    .getByRole("button", { name: /^Lerncheck starten:/ })
    .first();
  await check.click();
  await expect(page.getByText("Frage 1 von 5")).toBeVisible();
  await page.goBack();
  await expect(page.getByText("Frage 1 von 5")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Zur Geschichte" }),
  ).toBeVisible();
  await page.goBack();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 2 }),
  ).toHaveText(secondHeading);
  await expect(topic).toBeFocused();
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
      name: "Anforderungen mit passenden EARS-Satzmustern präzisiert",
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
