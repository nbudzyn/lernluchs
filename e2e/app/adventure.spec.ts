import { expect, test } from "@playwright/test";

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
      name: "‚Hilfreich‘ reicht als Anforderung nicht.",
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
      name: "‚Hilfreich‘ reicht als Anforderung nicht.",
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
      name: "‚Hilfreich‘ reicht als Anforderung nicht.",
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
      name: "‚Hilfreich‘ reicht als Anforderung nicht.",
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
  await page.getByRole("button", { name: "Architektur-Abenteuer" }).click();
  await page.getByRole("button", { name: "Neue Geschichte" }).click();
  for (const name of [
    "Den Fehler zuerst reproduzierbar machen",
    "Vor dem Ticket-Werkzeug die Rechte begrenzen",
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
