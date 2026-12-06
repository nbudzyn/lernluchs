import { expect, test } from "@playwright/test";
import { topicReferences } from "../../src/verticals/topics/data";

const key = "lernluchs.source-completion.v1";
const learnedKey = "lernluchs.learning-progress.v1";
const topicTitle = topicReferences.find(
  (topic) => topic.id === "human-ai-responsibility",
)!.title;

test("manually marks all media, persists and resets without changing learned topics or opening links", async ({
  page,
  context,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.evaluate(
    ({ key, learnedKey }) => {
      localStorage.setItem(
        key,
        JSON.stringify({
          version: 1,
          completedSourceUrls: ["https://example.test/removed-source"],
        }),
      );
      localStorage.setItem(
        learnedKey,
        JSON.stringify({
          version: 1,
          learnedTopicIds: ["human-ai-responsibility"],
        }),
      );
    },
    { key, learnedKey },
  );
  await page.reload();
  await page.getByRole("button", { name: topicTitle, exact: true }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  const article = page.getByRole("article");
  await expect(
    article.getByText("Häkchen für gelesen / gehört / gesehen", {
      exact: true,
    }),
  ).toBeVisible();
  const firstLink = article.getByRole("link").first();
  const linkUrl = (await firstLink.getAttribute("href"))!;
  await context.route(linkUrl, (route) =>
    route.fulfill({ contentType: "text/html", body: "Source fixture" }),
  );
  const beforeOpening = await page.evaluate(
    (key) => localStorage.getItem(key),
    key,
  );
  const opened = page.waitForEvent("popup");
  await firstLink.click();
  const popup = await opened;
  await popup.waitForLoadState();
  await popup.close();
  expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBe(
    beforeOpening,
  );
  for (const label of ["Gelesen", "Gehört", "Gesehen"]) {
    const box = article
      .getByRole("checkbox", { name: new RegExp(`^${label}:`) })
      .first();
    await expect(box).not.toBeChecked();
    await expect(box).toHaveAttribute("title", label);
    const row = box.locator("xpath=ancestor::li");
    const sourceBounds = await row
      .locator(
        ".source-description > button.source-play, .source-description > a:not([download])",
      )
      .boundingBox();
    const boxBounds = await box.boundingBox();
    expect(sourceBounds).not.toBeNull();
    expect(boxBounds).not.toBeNull();
    expect(boxBounds!.x + boxBounds!.width).toBeLessThanOrEqual(
      sourceBounds!.x,
    );
    expect(Math.abs(boxBounds!.y - sourceBounds!.y)).toBeLessThan(8);
    expect(
      await row.evaluate((element) => getComputedStyle(element).listStyleType),
    ).toBe("none");
    await box.focus();
    await page.keyboard.press("Space");
    await expect(box).toBeChecked();
  }
  expect(context.pages()).toHaveLength(1);
  const saved = await page.evaluate((key) => localStorage.getItem(key), key);
  expect(JSON.parse(saved!).completedSourceUrls).toHaveLength(4);
  await page.reload();
  await page.getByRole("button", { name: topicTitle, exact: true }).click();
  for (const label of ["Gelesen", "Gehört", "Gesehen"]) {
    const box = article
      .getByRole("checkbox", { name: new RegExp(`^${label}:`) })
      .first();
    await expect(box).toBeChecked();
    await box.uncheck();
    await expect(box).not.toBeChecked();
  }
  expect(
    await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), key),
  ).toEqual({
    version: 1,
    completedSourceUrls: ["https://example.test/removed-source"],
  });
  expect(
    await page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key)!),
      learnedKey,
    ),
  ).toEqual({ version: 1, learnedTopicIds: ["human-ai-responsibility"] });
  expect(errors).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("shares a source mark across topics using the same URL", async ({
  page,
}) => {
  const first = topicReferences.find(
    (topic) => topic.id === "human-ai-responsibility",
  )!;
  const other = topicReferences.find(
    (topic) =>
      topic.id !== first.id &&
      topic.sources.some((source) =>
        first.sources.some(({ url }) => url === source.url),
      ),
  )!;
  expect(other).toBeDefined();
  const sharedUrl = first.sources.find((source) =>
    other.sources.some(({ url }) => url === source.url),
  )!.url;
  await page.goto("/");
  await page.getByRole("button", { name: first.title, exact: true }).click();
  const source = page
    .getByRole("article")
    .locator("li")
    .filter({ has: page.locator(`a[href="${sharedUrl}"]`) });
  await source.getByRole("checkbox").check();
  if ((page.viewportSize()?.width ?? 0) < 800)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await page.getByRole("button", { name: other.title, exact: true }).click();
  await expect(source.getByRole("checkbox")).toBeChecked();
  await source.getByRole("checkbox").uncheck();
  if ((page.viewportSize()?.width ?? 0) < 800)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await page.getByRole("button", { name: first.title, exact: true }).click();
  await expect(source.getByRole("checkbox")).not.toBeChecked();
});
