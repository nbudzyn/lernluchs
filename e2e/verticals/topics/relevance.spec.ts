import { expect, test } from "@playwright/test";

test("explains relevance with keyboard and touch without loading external evidence", async ({
  page,
  context,
  baseURL,
}, testInfo) => {
  const externalRequests: string[] = [];
  context.on("request", (request) => {
    if (new URL(request.url()).origin !== new URL(baseURL!).origin)
      externalRequests.push(request.url());
  });
  await page.goto("/");
  await page
    .getByRole("button", {
      name: "Fachverhalten mit TDD absichern",
      exact: true,
    })
    .click();
  const article = page.getByRole("article");
  const indicators = article.getByLabel(
    "Relevanz: Grundlagenwissen – Test-Driven Development",
    { exact: true },
  );
  // Ein Relevanzsymbol je Quelle des Themas „Fachverhalten mit TDD absichern“.
  await expect(indicators).toHaveCount(9);
  const first = indicators.first();
  const details = first.locator("..");
  const explanation = details.getByText(
    "Fachverhalten in Java-/Webprojekten schrittweise durch Tests und Refactoring entwickeln.",
    { exact: true },
  );
  await expect(explanation).toBeHidden();
  if (testInfo.project.use.isMobile) {
    await first.tap();
  } else {
    await first.focus();
    await page.keyboard.press("Enter");
  }
  await expect(explanation).toBeVisible();
  await expect(details.getByText("Geprüft:", { exact: false })).toBeVisible();
  await expect(details.getByRole("link", { name: "Beleg 1" })).toHaveAttribute(
    "target",
    "_blank",
  );
  await details.screenshot({ path: testInfo.outputPath("relevance-open.png") });
  await first.click();
  await expect(explanation).toBeHidden();
  await article
    .getByText("Was bedeuten die Relevanzsymbole?", { exact: true })
    .click();
  for (const label of [
    "Grundlagenwissen",
    "Bewährt",
    "Im Aufwind",
    "Experimentell",
    "Verliert an Bedeutung",
    "Noch offen",
  ]) {
    await expect(
      article.locator(".relevance-legend").getByText(label, { exact: true }),
    ).toBeVisible();
  }
  expect(externalRequests).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
