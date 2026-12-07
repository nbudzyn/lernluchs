import { expect, test } from "@playwright/test";

test("plays a bundled source while navigating and offers the same audio as a download", async ({
  page,
  isMobile,
}) => {
  const title = "Die Context7 Versionsfalle bei Spring Boot";
  const fileName = "context7-spring-boot.m4a";
  const audioPath = `/podcasts/${fileName}`;
  const previousUrl =
    "https://notebook.google.com/notebook/0d96e3fa-020b-410b-8a4f-625e6351cfc5/artifact/e9e9fa64-45a8-4be7-852d-dddf96096736";
  await page.addInitScript((url) => {
    localStorage.setItem(
      "lernluchs.source-completion.v1",
      JSON.stringify({ version: 1, completedSourceUrls: [url] }),
    );
  }, previousUrl);
  const mediaRequests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === audioPath)
      mediaRequests.push(request.url());
  });

  await page.goto("/");
  await page
    .getByRole("button", {
      name: "Context7 für versionsbezogene Bibliotheksdokumentation",
      exact: true,
    })
    .click();
  const row = page.getByRole("listitem").filter({
    has: page.getByRole("checkbox", { name: `Gehört: ${title}` }),
  });
  await expect(row.getByRole("checkbox")).toBeChecked();
  await expect(row.locator(".source-description > time")).toHaveText("Nov. 26");
  await expect(row.locator(".source-description > time")).toHaveAttribute(
    "datetime",
    "2026-11-29",
  );
  const downloadLink = row.getByRole("link", { name: /Download/ });
  await expect(downloadLink).toHaveAttribute("href", audioPath);
  await expect(downloadLink).toHaveAttribute("download", fileName);
  await expect(row.locator(`[href="${previousUrl}"]`)).toHaveCount(0);
  expect(mediaRequests).toEqual([]);

  const [audioResponse] = await Promise.all([
    page.waitForResponse(
      (response) => new URL(response.url()).pathname === audioPath,
      { timeout: 5000 },
    ),
    row.getByRole("button", { name: `${title} [DE] abspielen` }).click(),
  ]);
  expect(audioResponse.ok()).toBe(true);
  const player = page.locator("audio[controls]");
  const bottomPanel = page.locator(".app-bottom-panel");
  await expect(bottomPanel).toBeVisible();
  await expect
    .poll(() => player.evaluate((audio: HTMLAudioElement) => audio.currentTime))
    .toBeGreaterThan(0);

  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 5000 }),
    downloadLink.click(),
  ]);
  expect(download.suggestedFilename()).toBe(fileName);
  expect(await download.failure()).toBeNull();

  if (isMobile) await page.goBack();
  await page.getByRole("button", { name: "Hilfe öffnen" }).click();
  await expect(player).toBeVisible();
  await expect(player).toHaveJSProperty("paused", false);

  if (isMobile)
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await page
    .getByRole("button", {
      name: "Lerncheck starten: Mensch und KI: Verantwortung bleibt menschlich",
    })
    .click();
  await expect(page.getByText("Frage 1 von 5")).toBeVisible();
  await expect(player).toBeVisible();
  await expect(player).toHaveJSProperty("paused", false);
  await player.evaluate((audio: HTMLAudioElement) => {
    audio.currentTime = 120;
    audio.pause();
  });
  await expect(player).toHaveJSProperty("paused", true);
  await expect
    .poll(() => player.evaluate((audio: HTMLAudioElement) => audio.currentTime))
    .toBeGreaterThanOrEqual(120);
  await page.getByRole("button", { name: "Podcast-Player schließen" }).click();
  await expect(bottomPanel).toBeHidden();
  await expect(page.getByText("Frage 1 von 5")).toBeVisible();
});
