import { expect, test } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

function contentEdges(locator: Locator) {
  return locator.evaluate((element) => {
    const box = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return {
      left: box.left + Number.parseFloat(style.paddingLeft),
      right: box.right - Number.parseFloat(style.paddingRight),
    };
  });
}

function boxEdges(locator: Locator) {
  return locator.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return { left: box.left, right: box.right };
  });
}

async function withoutSideBreak(page: Page, view: string) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    `waagerechte Seitebrechung in: ${view}`,
  ).toBe(true);
}

test("aligns project views with the shared page gutters", async ({ page }) => {
  test.setTimeout(120_000);
  const failures: string[] = [];
  for (const width of [1920, 1440, 390, 320]) {
    const scenario = `${width}px`;
    try {
      await test.step(scenario, async () => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto("/");
        const button = (name: string) =>
          page.getByRole("button", { name, exact: true });
        const guide = await contentEdges(
          page.getByRole("heading", { name: "Lernluchs KI" }),
        );
        await button("Projekte").click();
        const overview = page.getByRole("region", { name: "Projekte" });
        await expect(overview).toBeVisible();
        const empty = await contentEdges(overview);
        expect(empty.left, "Übersicht links").toBeCloseTo(guide.left, 0);
        expect(empty.right, "Übersicht rechts").toBeCloseTo(guide.right, 0);
        await withoutSideBreak(page, "Projektübersicht");
        if (await button("Neues Projekt").count())
          await button("Neues Projekt").click();
        await page.getByLabel("Name", { exact: true }).fill("Ausrichtung");
        await page.getByLabel("Startdatum").fill("2026-01-01");
        await button("Projekt anlegen").click();
        const planning = await contentEdges(
          page.locator(".project-content .project-goals"),
        );
        expect(planning.left, "Planung links").toBeCloseTo(guide.left, 0);
        expect(planning.right, "Planung rechts").toBeCloseTo(guide.right, 0);
        const goals = await boxEdges(
          page.locator(".project-content .project-head"),
        );
        expect(goals.left, "Zielauswahl links").toBeCloseTo(guide.left, 0);
        const side = await boxEdges(
          page.locator(".project-content .goal-filter"),
        );
        expect(side.right, "Zielauswahl rechts").toBeCloseTo(guide.right, 0);
        await withoutSideBreak(page, "Planung mit Zielauswahl");
        await button("Projekte anzeigen").click();
        const filled = await contentEdges(overview);
        expect(filled.left, "Übersicht mit Projekt links").toBeCloseTo(
          guide.left,
          0,
        );
        expect(filled.right, "Übersicht mit Projekt rechts").toBeCloseTo(
          guide.right,
          0,
        );
        await withoutSideBreak(page, "Projektübersicht mit Projekt");
        await button("Architektur-Abenteuer").click();
        const adventure = await contentEdges(page.locator(".adventure-panel"));
        expect(adventure.left, "Abenteuer links").toBeCloseTo(guide.left, 0);
        expect(adventure.right, "Abenteuer rechts").toBeCloseTo(guide.right, 0);
        await withoutSideBreak(page, "Architektur-Abenteuer");
      });
    } catch (error) {
      const details =
        error instanceof Error ? (error.stack ?? error.message) : String(error);
      failures.push(`${scenario}: ${details}`);
    }
  }
  expect(failures, failures.join("\n\n")).toEqual([]);
});
