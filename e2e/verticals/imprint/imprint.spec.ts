import { expect, test } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

async function checkTabAccess(page: Page, buttons: Locator[]) {
  const visited = await page.evaluateHandle(() => new Set<Element>());
  const remaining = new Set(buttons);
  try {
    while (remaining.size) {
      await page.keyboard.press("Tab");
      const repeated = await visited.evaluate((seen) => {
        const current = document.activeElement;
        if (!current || seen.has(current)) return true;
        seen.add(current);
        return false;
      });
      if (repeated)
        throw new Error(
          `Per Tab nicht erreichbar: ${[...remaining].join(", ")}`,
        );
      for (const button of remaining) {
        if (await button.evaluate((el) => el === document.activeElement))
          remaining.delete(button);
      }
    }
  } finally {
    await visited.dispose();
  }
}

async function presentation(region: Locator) {
  return region.evaluate((element) => {
    const selectors = ["h2", "ul", "li"];
    const properties = [
      "font-family",
      "font-size",
      "font-weight",
      "line-height",
      "color",
      "margin-top",
      "margin-bottom",
      "padding-top",
      "padding-bottom",
      "border-top",
      "border-bottom",
      "gap",
    ];
    return selectors.map((selector) => {
      const style = getComputedStyle(element.querySelector(selector)!);
      return properties.map((property) => style.getPropertyValue(property));
    });
  });
}

test("shows the approved imprint with the same presentation as help", async ({
  page,
}) => {
  const githubRequests: string[] = [];
  page.on("request", (request) => {
    if (/github/i.test(request.url())) githubRequests.push(request.url());
  });
  const scenarioFailures: string[] = [];
  for (const width of [390, 1280]) {
    for (const colorScheme of ["light", "dark"] as const) {
      const scenario = `${width}px, ${colorScheme}`;
      try {
        await test.step(scenario, async () => {
          await page.setViewportSize({ width, height: 800 });
          await page.emulateMedia({ colorScheme });
          await page.goto("/");
          const open = page.getByRole("button", { name: "Impressum öffnen" });
          const helpButton = page.getByRole("button", { name: "Hilfe öffnen" });
          await expect(helpButton).toBeVisible();
          await expect(open).toBeVisible();
          await checkTabAccess(page, [helpButton, open]);
          await helpButton.click();
          const help = page.getByRole("region", { name: "Hilfe" });
          await expect(help).toBeVisible();
          const helpPresentation = await presentation(help);
          const helpWidth = (await help.boundingBox())?.width;
          await page
            .getByRole("button", { name: "Zur Themenübersicht" })
            .click();
          await open.click();
          const imprint = page.getByRole("region", { name: "Impressum" });
          await expect(imprint).toBeVisible();
          await expect(
            imprint.getByRole("heading", { name: "Impressum" }),
          ).toBeVisible();
          await expect(
            imprint.getByText("Autor: N. Budzyn", { exact: true }),
          ).toBeVisible();
          await expect(
            imprint.getByText(/Inhalte mithilfe von KI erstellt/),
          ).toBeVisible();
          await expect(
            imprint.getByText(/Für die Inhalte verlinkter Websites/),
          ).toBeVisible();
          const source = imprint.getByRole("link", {
            name: "Quellcode auf GitHub",
          });
          await expect(source).toHaveAttribute(
            "href",
            "https://github.com/nbudzyn/lernluchs",
          );
          await expect(source).toHaveAttribute("target", "_blank");
          await expect(source).toHaveAttribute("rel", "noreferrer");
          await checkTabAccess(page, [source]);
          expect(await presentation(imprint)).toEqual(helpPresentation);
          expect((await imprint.boundingBox())?.width).toBe(helpWidth);
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(width);
        });
      } catch (error) {
        const details =
          error instanceof Error
            ? (error.stack ?? error.message)
            : String(error);
        scenarioFailures.push(`${scenario}: ${details}`);
      }
    }
  }
  expect(scenarioFailures, scenarioFailures.join("\n\n")).toEqual([]);
  expect(githubRequests, githubRequests.join(", ")).toEqual([]);
});
