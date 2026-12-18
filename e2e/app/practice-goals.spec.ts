import { expect, test } from "@playwright/test";

const title = "Mensch und KI: Verantwortung bleibt menschlich";
const key = "lernluchs.practice-goal-completion.v1";

test("marks practice goals with keyboard, restores them and leaves other learning state unchanged", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem(
      "lernluchs.learning-progress.v1",
      JSON.stringify({
        version: 1,
        learnedTopicIds: ["human-ai-responsibility"],
      }),
    );
    localStorage.setItem(
      "lernluchs.source-completion.v1",
      JSON.stringify({
        version: 1,
        completedSourceUrls: ["https://example.test/keep"],
      }),
    );
    localStorage.setItem(
      "lernluchs.practice-goal-completion.v1",
      JSON.stringify({
        version: 1,
        completedPracticeGoals: [
          { topicId: "human-ai-responsibility", subtopicId: "removed" },
          { topicId: "other", subtopicId: "human-control" },
        ],
      }),
    );
  });
  await page.reload();
  await expect(
    page
      .getByRole("navigation", { name: "Themen" })
      .getByRole("img", { name: /^Praxisziele:/ }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: title, exact: true }).click();
  const goals = page
    .getByRole("article")
    .locator("section")
    .filter({
      has: page.getByRole("heading", { name: "Praxisziele", exact: true }),
    });
  const boxes = goals.getByRole("checkbox");
  await expect(boxes).toHaveCount(2);
  await boxes.first().focus();
  await page.keyboard.press("Space");
  await expect(boxes.first()).toBeChecked();
  if ((page.viewportSize()?.width ?? 0) < 800)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await expect(
    page.getByRole("img", { name: "Praxisziele: 1 von 2 erreicht" }),
  ).toBeVisible();
  await page.getByRole("button", { name: title, exact: true }).click();
  await boxes.last().check();
  if ((page.viewportSize()?.width ?? 0) < 800)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  const complete = page.getByRole("img", {
    name: "Praxisziele: alle 2 erreicht",
  });
  await expect(complete).toBeVisible();
  const row = complete.locator("xpath=ancestor::li");
  const icons = await row
    .locator(
      '[aria-label="Gelernt"], .practice-goal-indicator, .learning-check-start-button',
    )
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("aria-label")),
    );
  expect(icons).toEqual([
    "Gelernt",
    "Praxisziele: alle 2 erreicht",
    `Lerncheck starten: ${title}`,
  ]);
  await page.reload();
  await expect(
    page.getByRole("img", { name: "Praxisziele: alle 2 erreicht" }),
  ).toBeVisible();
  await page.getByRole("button", { name: title, exact: true }).click();
  await expect(boxes.first()).toBeChecked();
  await expect(boxes.last()).toBeChecked();
  await boxes.first().uncheck();
  await boxes.last().uncheck();
  const saved = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    key,
  );
  expect(saved.completedPracticeGoals).toHaveLength(2);
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("lernluchs.source-completion.v1")!),
    ),
  ).toEqual({ version: 1, completedSourceUrls: ["https://example.test/keep"] });
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("lernluchs.learning-progress.v1")!),
    ),
  ).toEqual({ version: 1, learnedTopicIds: ["human-ai-responsibility"] });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("keeps the retired UI tick and counts only the newly checked usability goal", async ({
  page,
}) => {
  const topicId = "ui-design-system-workflow";
  const old = { topicId, subtopicId: "visual-review" };
  await page.goto("/");
  await page.evaluate(
    ({ key, old }) =>
      localStorage.setItem(
        key,
        JSON.stringify({ version: 1, completedPracticeGoals: [old] }),
      ),
    { key, old },
  );
  await page.reload();
  await page
    .getByRole("button", {
      name: "UI-Komponenten entwerfen und visuell prüfen",
      exact: true,
    })
    .click();
  const goals = page
    .getByRole("article")
    .getByRole("checkbox", { name: /Die KI-erstellte Oberfläche/ });
  await expect(goals).toHaveCount(3);
  for (const box of await goals.all()) await expect(box).not.toBeChecked();
  await page
    .getByRole("checkbox", { name: /auf Bedienbarkeit geprüft/ })
    .check();
  await expect(
    page.getByRole("checkbox", {
      name: /auf Darstellung und Lesbarkeit geprüft/,
    }),
  ).not.toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: /auf Barrierefreiheit geprüft/ }),
  ).not.toBeChecked();
  if ((page.viewportSize()?.width ?? 0) < 800)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await expect(
    page.getByRole("img", { name: "Praxisziele: 1 von 5 erreicht" }),
  ).toBeVisible();
  const saved = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    key,
  );
  expect(saved.completedPracticeGoals).toEqual(
    expect.arrayContaining([old, { topicId, subtopicId: "usability" }]),
  );
});
