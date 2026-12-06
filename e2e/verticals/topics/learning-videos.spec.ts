import { topics } from "../../../src/verticals/topics/topics";
import { expect, test } from "@playwright/test";

test("shows learning videos without external loading and opens one on request", async ({
  page,
  context,
  baseURL,
}) => {
  const appOrigin = new URL(baseURL!).origin;
  const externalRequests: string[] = [];
  context.on("request", (request) => {
    if (new URL(request.url()).origin !== appOrigin)
      externalRequests.push(request.url());
  });
  await context.route("https://www.youtube.com/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<h1>Videoziel</h1>",
    }),
  );
  await page.goto("/");
  await page
    .getByRole("button", {
      name: topicTitle("human-ai-responsibility"),
      exact: true,
    })
    .click();
  const article = page.getByRole("article");
  await expect(
    article.getByRole("img", { name: "Video", exact: true }),
  ).toHaveCount(4);
  const germanVideoUrl = "https://www.youtube.com/watch?v=sNHZjpXlZl8";
  const germanVideoTitle = videoTitle(
    "human-ai-responsibility",
    germanVideoUrl,
  );
  const german = article.getByRole("link", {
    name: germanVideoTitle + " [DE]",
    exact: true,
  });
  await expect(german.locator("..")).toContainText(
    `${germanVideoTitle} [DE] 19:43`,
  );
  await expect(german).toHaveAttribute("target", "_blank");
  await expect(page.locator("iframe, video, img[src*='youtube']")).toHaveCount(
    0,
  );
  expect(externalRequests).toEqual([]);
  const popupReady = page.waitForEvent("popup");
  await german.click();
  const popup = await popupReady;
  await popup.waitForLoadState();
  expect(popup.url()).toBe(germanVideoUrl);
  await popup.close();

  if ((page.viewportSize()?.width ?? 0) < 800)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await page
    .getByRole("button", {
      name: topicTitle("ears-requirements"),
      exact: true,
    })
    .click();
  await expect(
    article.getByRole("img", { name: "Video", exact: true }),
  ).toHaveCount(3);
  await expect(
    article
      .locator("li")
      .filter({ has: page.getByRole("img", { name: "Video", exact: true }) })
      .filter({ hasText: "[DE]" }),
  ).toHaveCount(0);

  if ((page.viewportSize()?.width ?? 0) < 800)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await page
    .getByRole("button", {
      name: topicTitle("agent-tool-and-mcp-permissions"),
      exact: true,
    })
    .click();
  const longVideo = article.getByRole("link", {
    name:
      videoTitle(
        "agent-tool-and-mcp-permissions",
        "https://www.youtube.com/watch?v=n9OiWOeyU-E&t=600s",
      ) + " [DE]",
    exact: true,
  });
  await expect(longVideo.locator("..")).not.toContainText("Gesamtlänge:");
  await expect(longVideo.locator("..")).toContainText("[DE] 96:14");
  await expect(longVideo.locator("..")).toContainText(
    "Lernabschnitt: 10:00–52:36",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

function topicTitle(id: string) {
  return topics.items.find((item) => item.id === id)!.title;
}
function videoTitle(id: string, url: string) {
  const source = topics.items
    .find((item) => item.id === id)
    ?.sources.find((item) => item.mediaType === "video" && item.url === url);
  expect(source, `Videoquelle für Thema ${id}: ${url}`).toBeDefined();
  return source!.title;
}
