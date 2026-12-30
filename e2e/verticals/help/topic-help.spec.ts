import { expect, test } from "@playwright/test";

const invitation = "Wähle links ein Thema aus, um mehr darüber zu erfahren.";
const areas = [
  "Symbole, die mehrfach auftauchen",
  "Themenübersicht",
  "Projekte",
  "Architektur-Abenteuer",
];

test("opens the guidance as its own area with nothing left of the topics", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Hilfe" })).toHaveCount(0);
  await page.getByRole("button", { name: "Hilfe öffnen" }).click();
  const help = page.getByRole("region", { name: "Hilfe" });
  await expect(help).toBeVisible();
  for (const area of areas)
    await expect(help.getByRole("heading", { name: area })).toBeVisible();
  await expect(
    help.locator("section").first().getByText("startet einen Lerncheck"),
  ).toBeVisible();
  await expect(
    help.getByText("„Neues Projekt“ braucht nur Namen und Startdatum."),
  ).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Themen" })).toHaveCount(0);
  await expect(
    page.getByRole("textbox", { name: "Schnellfilter" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Zur Themenübersicht" }).click();
  await expect(page.getByRole("navigation", { name: "Themen" })).toBeVisible();
  await expect(page.getByText(invitation)).toBeVisible();
});

test("mobile returns from the guidance with its own back button and with browser back", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.goto("/");
  const help = page.getByRole("region", { name: "Hilfe" });
  for (const returnMode of ["button", "browser back"]) {
    await test.step(returnMode, async () => {
      await page.getByRole("button", { name: "Hilfe öffnen" }).click();
      await expect(
        help.getByRole("heading", { name: "Projekte" }),
      ).toBeVisible();
      await expect(
        page.getByRole("navigation", { name: "Themen" }),
      ).toHaveCount(0);
      const back = page.getByRole("button", { name: "Zur Themenübersicht" });
      await expect(back).toBeVisible();
      if (returnMode === "button") await back.click();
      else await page.goBack();
      await expect(help).toHaveCount(0);
      await expect(
        page.getByRole("navigation", { name: "Themen" }),
      ).toBeVisible();
    });
  }
});
