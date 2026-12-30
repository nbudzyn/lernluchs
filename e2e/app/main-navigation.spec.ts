import { expect, test } from "@playwright/test";

test("keeps one current area through keyboard, project and history transitions", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const areas = page.getByRole("group", { name: "Lernbereiche" });
  const active = areas.getByRole("button", { pressed: true });
  const button = (name: string) =>
    areas.getByRole("button", { name, exact: true });
  await expect(active).toHaveText("Themenübersicht");
  await expect(page.locator(".topic-list-header button")).toHaveCount(2);
  if (isMobile) {
    const right = page.getByRole("button", { name: "Weitere Bereiche rechts" });
    await expect(right).toBeInViewport();
    await right.click();
    await expect(
      page.getByRole("button", { name: "Weitere Bereiche links" }),
    ).toBeVisible();
  }
  await page
    .getByRole("textbox", { name: "Schnellfilter" })
    .fill("Verantwortung");
  await button("Themenübersicht").press("End");
  await expect(active).toHaveText("Impressum");
  await expect(active).toBeInViewport();
  await expect(page.getByRole("region", { name: "Impressum" })).toBeVisible();
  await active.press("ArrowLeft");
  await expect(active).toHaveText("Hilfe");
  await expect(page.getByRole("region", { name: "Hilfe" })).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Schnellfilter" }),
  ).toHaveCount(0);
  await active.press("Home");
  await expect(active).toHaveText("Themenübersicht");
  await expect(
    page.getByRole("textbox", { name: "Schnellfilter" }),
  ).toHaveValue("Verantwortung");
  await button("Projekte").click();
  await expect(active).toHaveText("Projekte");
  await active.evaluate(
    (button) =>
      new Promise<void>((resolve) => {
        window.addEventListener(
          "popstate",
          () => requestAnimationFrame(() => resolve()),
          { once: true },
        );
        button.focus();
        for (const key of ["ArrowRight", "ArrowLeft"]) {
          document.activeElement?.dispatchEvent(
            new KeyboardEvent("keydown", { key, bubbles: true }),
          );
        }
      }),
  );
  await expect(active).toHaveText("Projekte");
  await active.press("ArrowRight");
  await expect(active).toHaveText("Architektur-Abenteuer");
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
  );
  await expect(active).toBeFocused();
  await expect(
    page.getByRole("button", { name: "Neue Geschichte" }),
  ).toBeVisible();
  await page.goBack();
  await expect(active).toHaveText("Themenübersicht");
  await page.goForward();
  await expect(active).toHaveText("Architektur-Abenteuer");
  await button("Hilfe öffnen").click();
  await expect(active).toHaveText("Hilfe");
  await expect(page.getByRole("region", { name: "Hilfe" })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
});
