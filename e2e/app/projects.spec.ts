import { test, expect } from "@playwright/test";
import { topicReferences } from "../../src/verticals/topics/data";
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
  const aiQuery = "jetzt baut der Agent alles um";
  const aiChip = page.getByText(`Suche mit KI: ${aiQuery}`);
  await button("Suche mit KI").click();
  await page
    .getByRole("textbox", { name: "Deine Frage oder Stichwörter" })
    .fill(aiQuery);
  await page.keyboard.press("Enter");
  await expect(aiChip).toBeVisible({ timeout: 20000 });
  await expect(page.getByText(/^Treffer · \d+$/)).toBeVisible();
  await expect(planned.first()).toBeChecked();
  await page.getByRole("button", { name: /^Info: Umfang/ }).click();
  await expect(
    page.getByText(/Ich wollte einen kleinen Fehler/).first(),
  ).toBeVisible();
  await button("Zum Thema →").click();
  const manual = page.getByRole("checkbox", { name: /^Umfang, Nicht-Ziele/ });
  await expect(manual).toBeInViewport();
  // Beim Themenbesuch bleibt die Projektansicht eingehängt und darf hier nicht mitzählen.
  await expect(
    page.locator(".topic-browser").getByText(/^Umgesetzt in /),
  ).toHaveCount(0);
  await expect(manual).not.toBeChecked();
  await manual.check();
  await expect(manual).toBeChecked();
  await expect(button("← Zurück zum Thema")).toHaveCount(0);
  await page.goBack();
  await expect(aiChip).toBeVisible();
  await done.first().check();
  await button("Zum Thema →").click();
  await expect(manual).toBeChecked();
  await expect(manual).toBeDisabled();
  await button("Portal").click();
  await expect(aiChip).toBeVisible();
  await button("Zum Thema →").click();
  const topic = await page
    .getByRole("article")
    .getByRole("heading", { level: 2 })
    .innerText();
  await button("← Zurück zum Projekt").click();
  await expect(aiChip).toBeVisible();
  await button("Kurzinfo schließen").click();
  await button(`Suche mit KI: ${aiQuery} entfernen`).click();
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
  await expect(manual).toBeEnabled();
  await expect(button("Portal")).toHaveCount(0);
  await button("Projekte").click();
  await button("Portal").click();
  await done.nth(1).uncheck();
  await expect(done).toHaveCount(2);
  await expect(page.getByText("1 offen · 0 umgesetzt")).toBeVisible();
  await page
    .getByRole("button", { name: /^Info:/ })
    .first()
    .click();
  await button("Zum Thema →").click();
  await button("Impressum öffnen").click();
  await expect(page.getByRole("region", { name: "Impressum" })).toBeVisible();
  await button("Projekte").click();
  await button("Portal").click();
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

test("updates pending adventure choices while keeping a committed decision", async ({
  page,
}) => {
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  const implemented = page.getByRole("checkbox", {
    name: /^Umgesetzt: Anforderungen für den Agenten mit passenden EARS/,
  });
  const choice = button(
    "Festlegen, was bei einer Mengenabweichung passieren muss",
  );
  await page.goto("/");
  await button("Projekte").click();
  await page.getByLabel("Name", { exact: true }).fill("Lager");
  await button("Projekt anlegen").click();
  await page
    .getByRole("checkbox", {
      name: /^Vorgesehen: Anforderungen für den Agenten mit passenden EARS/,
    })
    .check();
  await button("Architektur-Abenteuer").click();
  await page
    .getByRole("combobox", { name: "Abenteuer", exact: true })
    .selectOption("warehouse");
  await button("Neue Geschichte").click();
  await expect(choice).toBeDisabled();
  async function setLagerImplemented(value: boolean) {
    await button("Projekte").click();
    await button("Lager").click();
    await implemented.setChecked(value);
    await button("Architektur-Abenteuer").click();
  }
  await setLagerImplemented(true);
  await expect(choice).toBeEnabled();
  await button("Projekte").click();
  await button("Neues Projekt").click();
  await page.getByLabel("Name", { exact: true }).fill("Halle");
  await button("Projekt anlegen").click();
  await implemented.check();
  await button("Architektur-Abenteuer").click();
  await setLagerImplemented(false);
  await expect(choice).toBeEnabled();
  await button("Projekte").click();
  page.once("dialog", (dialog) => dialog.accept());
  await button("Löschen: Halle").click();
  await button("Architektur-Abenteuer").click();
  await expect(choice).toBeDisabled();
  await setLagerImplemented(true);
  await choice.click();
  const next = page.getByRole("heading", {
    name: "Cem zählt. Die App fragt nach.",
  });
  await expect(next).toBeVisible();
  await button("Projekte").click();
  page.once("dialog", (dialog) => dialog.accept());
  await button("Löschen: Lager").click();
  await button("Architektur-Abenteuer").click();
  await expect(next).toBeVisible();
  expect(
    await page.evaluate(() =>
      localStorage.getItem("lernluchs.practice-goal-completion.v1"),
    ),
  ).toBeNull();
});

test("keeps the practice-goal return through an internal topic visit", async ({
  page,
}) => {
  const topic = topicReferences[0];
  const goal = topic.subtopics[0];
  await page.addInitScript(
    (assignment: { topicId: string; subtopicId: string }) => {
      window.localStorage.setItem(
        "lernluchs.projects.v1",
        JSON.stringify([
          {
            id: "0",
            name: "Nordkai",
            start: "2026-01-01",
            assignments: [{ ...assignment, planned: true, implemented: true }],
          },
        ]),
      );
    },
    { topicId: topic.id, subtopicId: goal.id },
  );
  await page.goto("/");
  await expect
    .poll(() =>
      page.evaluate(() => localStorage.getItem("lernluchs.projects.v1")),
    )
    .toContain("Nordkai");
  await page.getByRole("button", { name: topic.title, exact: true }).click();
  const goalRow = page
    .locator("li")
    .filter({ has: page.getByRole("checkbox", { name: goal.practiceGoal }) })
    .first();
  const chip = goalRow.getByRole("button", { name: "Nordkai", exact: true });
  const topicReturn = page.getByRole("button", {
    name: "← Zurück zum Thema",
    exact: true,
  });
  const projectReturn = page.getByRole("button", {
    name: "← Zurück zum Projekt",
    exact: true,
  });
  await expect(chip).toBeVisible();
  await expect(topicReturn).toHaveCount(0);

  await chip.click();
  await expect(topicReturn).toBeVisible();
  await page
    .getByRole("button", { name: `Info: ${goal.practiceGoal}` })
    .click();
  await page.getByRole("button", { name: "Zum Thema →", exact: true }).click();
  await expect(projectReturn).toBeVisible();
  await projectReturn.click();
  await expect(topicReturn).toBeVisible();

  await topicReturn.click();
  await expect(chip).toBeVisible();
  await expect(topicReturn).toHaveCount(0);
});
