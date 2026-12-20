import { expect, test } from "@playwright/test";

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

// A seekable mono WAV for offline CI. Real release checks opt in explicitly.
function silentAudio() {
  const bytes = 8000 * 150;
  const wav = Buffer.alloc(44 + bytes, 128);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + bytes, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(8000, 24);
  wav.writeUInt32LE(8000, 28);
  wav.writeUInt16LE(1, 32);
  wav.writeUInt16LE(8, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(bytes, 40);
  return wav;
}

test("plays a release source while navigating and offers the same audio as a download", async ({
  page,
  isMobile,
}) => {
  const title = "Die Context7 Versionsfalle bei Spring Boot";
  const fileName = "context7-spring-boot.m4a";
  const live = process.env.LERNLUCHS_LIVE_PODCAST === "1";
  const release =
    /^https:\/\/github\.com\/nbudzyn\/lernluchs\/releases\/download\/podcasts-\d{3,}\/context7-spring-boot-([a-f0-9]{64})\.m4a$/;
  if (!live) {
    const data = silentAudio();
    await page.context().route(release, (route) => {
      const range = route
        .request()
        .headers()
        ["range"]?.match(/^bytes=(\d+)-(\d*)$/);
      const start = Number(range?.[1] ?? 0);
      const end = Number(range?.[2] || data.length - 1);
      const headers: Record<string, string> = {
        "Accept-Ranges": "bytes",
        "Content-Disposition": "attachment",
      };
      if (range)
        headers["Content-Range"] = `bytes ${start}-${end}/${data.length}`;
      return route.fulfill({
        status: range ? 206 : 200,
        headers,
        contentType: "audio/wav",
        body: data.subarray(start, end + 1),
      });
    });
  }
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
    if (release.test(request.url())) mediaRequests.push(request.url());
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
  await expect(downloadLink).toHaveAttribute("href", release);
  await expect(downloadLink).toHaveAttribute("download", fileName);
  await expect(row.locator(`[href="${previousUrl}"]`)).toHaveCount(0);
  await expect(downloadLink).toHaveAttribute("target", "_blank");
  expect(mediaRequests).toEqual([]);

  const url = await downloadLink.getAttribute("href");
  await row.getByRole("button", { name: `${title} [DE] abspielen` }).click();
  const player = page.locator("audio[controls]");
  const bottomPanel = page.locator(".app-bottom-panel");
  await expect(bottomPanel).toBeVisible();
  await expect
    .poll(() => player.evaluate((audio: HTMLAudioElement) => audio.currentTime))
    .toBeGreaterThan(0);

  expect(mediaRequests).toContain(url);
  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 15000 }),
    downloadLink.click(),
  ]);
  expect(await download.failure()).toBeNull();
  const expected = live
    ? url?.match(release)?.[1]
    : createHash("sha256").update(silentAudio()).digest("hex");
  expect(
    createHash("sha256")
      .update(await readFile(await download.path()))
      .digest("hex"),
  ).toBe(expected);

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
  await player.evaluate(async (audio: HTMLAudioElement) => {
    audio.currentTime = 20;
    await audio.play();
  });
  await expect
    .poll(() => player.evaluate((audio: HTMLAudioElement) => audio.currentTime))
    .toBeGreaterThan(20);
  await expect
    .poll(() => player.evaluate((audio: HTMLAudioElement) => audio.currentTime))
    .toBeLessThan(120);
  await page.getByRole("button", { name: "Podcast-Player schließen" }).click();
  await expect(bottomPanel).toBeHidden();
  await expect(page.getByText("Frage 1 von 5")).toBeVisible();
});

test("a missing release leaves the topic list usable", async ({
  page,
  isMobile,
}) => {
  const release =
    /https:\/\/github\.com\/nbudzyn\/lernluchs\/releases\/download\/.+/;
  await page.context().route(release, (route) =>
    route.fulfill({
      status: 404,
      contentType: "text/plain",
      body: "Missing",
    }),
  );
  await page.goto("/");
  await page
    .getByRole("button", {
      name: "Context7 für versionsbezogene Bibliotheksdokumentation",
      exact: true,
    })
    .click();
  const row = page.getByRole("listitem").filter({
    has: page.getByRole("checkbox", {
      name: /Gehört: Die Context7 Versionsfalle/,
    }),
  });
  await row.getByRole("button", { name: /abspielen/ }).click();
  await expect(
    page.getByRole("button", { name: "App neu laden" }),
  ).toBeVisible();
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    row.getByRole("link", { name: /Download/ }).click(),
  ]);
  await expect(popup.locator("body")).toContainText("Missing");
  await popup.close();
  if (isMobile) await page.goBack();
  await expect(
    page.getByRole("button", { name: "Hilfe öffnen" }),
  ).toBeVisible();
});
