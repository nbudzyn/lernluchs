import { test, expect } from "@playwright/test";
test("searches local practice goals and returns to a persistent project", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (localStorage.getItem("lernluchs.practice-focus-filter.v1")) return;
    localStorage.setItem(
      "lernluchs.learning-path-filter.v1",
      JSON.stringify({
        version: 1,
        pathNames: ["Grundlagen für KI-gestützte Softwareentwicklung"],
      }),
    );
    localStorage.setItem(
      "lernluchs.practice-focus-filter.v1",
      JSON.stringify(["BuildAIApplications"]),
    );
  });
  await page.goto("/");
  async function checkContrast(text: string) {
    const contrast = await (
      text === "Projekt anlegen"
        ? page.getByRole("button", { name: text, exact: true })
        : page.getByText(text, { exact: true })
    ).evaluate((el) => {
      const style = getComputedStyle(el);
      function luminance(rgb: string) {
        const [r, g, b] = rgb.match(/\d+/g)!.map((value) => {
          const channel = Number(value) / 255;
          return channel <= 0.04045
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
      const fg = luminance(style.color),
        bg = luminance(style.backgroundColor);
      return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
    });
    expect.soft(contrast, text).toBeGreaterThanOrEqual(4.5);
  }
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await button("Projekte").click();
  await page.getByLabel("Name", { exact: true }).fill("Portal");
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    await checkContrast("Projekt anlegen");
  }
  await button("Projekt anlegen").click();
  const planned = page.getByRole("checkbox", { name: /^Vorgesehen:/ });
  const done = page.getByRole("checkbox", { name: /^Umgesetzt:/ });
  await expect(planned).toHaveCount(116);
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    await checkContrast("Für dich vorgeschlagen · 6");
    await checkContrast("Weitere Praxisziele · 110");
  }
  await planned.first().check();
  await done.nth(1).check();
  await expect(done.nth(1)).toBeFocused();
  await expect(page.getByText("1 offen · 1 umgesetzt")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const search = page.getByRole("textbox", { name: "Mit lokaler KI suchen" });
  await search.fill("jetzt baut der Agent alles um");
  await expect(page.getByText("Lokale KI", { exact: true })).toBeVisible({
    timeout: 20000,
  });
  await expect(planned.first()).toBeChecked();
  await page.getByRole("button", { name: /^Info: Umfang/ }).click();
  await expect(
    page.getByText(/Ich wollte einen kleinen Fehler/).first(),
  ).toBeVisible();
  await button("Zum Thema →").click();
  const manual = page.getByRole("checkbox", { name: /^Umfang, Nicht-Ziele/ });
  await expect(manual).toBeInViewport();
  await expect(page.getByText(/^Umgesetzt in /)).toHaveCount(0);
  await expect(manual).not.toBeChecked();
  await manual.check();
  await expect(manual).toBeChecked();
  await expect(button("← Zurück")).toHaveCount(0);
  await page.goBack();
  await expect(search).toHaveValue("jetzt baut der Agent alles um");
  await done.first().check();
  await button("Zum Thema →").click();
  await expect(manual).toBeChecked();
  await button("Portal").click();
  await expect(search).toHaveValue("jetzt baut der Agent alles um");
  await button("Zum Thema →").click();
  const topic = await page
    .getByRole("article")
    .getByRole("heading", { level: 2 })
    .innerText();
  await button("← Zurück zum Projekt").click();
  await expect(search).toHaveValue("jetzt baut der Agent alles um");
  await button("Kurzinfo schließen").click();
  await button("Suche löschen").click();
  await expect(planned).toHaveCount(116);
  await page.reload();
  await expect(
    page.getByRole("region", { name: "Aktive Lernpfade" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() =>
      localStorage.getItem("lernluchs.practice-focus-filter.v1"),
    ),
  ).toBe(JSON.stringify(["BuildAIApplications"]));
  await button("Filter aufheben").click();
  await button("Themen").click();
  await button(topic).click();
  await expect(manual).toBeChecked();
  await button("Portal").click();
  await expect(planned).toHaveCount(2);
  await done.first().uncheck();
  await page.goBack();
  await expect(manual).toBeChecked();
  await expect(button("Portal")).toHaveCount(0);
  await button("Projekte").click();
  await button("Portal").click();
  await done.nth(1).uncheck();
  await expect(done).toHaveCount(2);
  await expect(page.getByText("1 offen · 0 umgesetzt")).toBeVisible();
  await button("Projekte anzeigen").click();
  await button("Bearbeiten: Portal").click();
  await page.getByLabel("Name", { exact: true }).fill("Portal 2");
  await button("Speichern").click();
  page.once("dialog", (d) => d.dismiss());
  await button("Löschen: Portal 2").click();
  await expect(button("Portal 2")).toBeVisible();
  page.once("dialog", (d) => d.accept());
  await button("Löschen: Portal 2").click();
  await expect(button("Projekt anlegen")).toBeVisible();
});
