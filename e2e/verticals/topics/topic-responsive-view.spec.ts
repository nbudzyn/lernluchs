import { topics } from "../../../src/verticals/topics/topics";
import { expect, test } from "@playwright/test";

const firstTitle = topicTitle("human-ai-responsibility");
const otherTitle = topicTitle("spec-driven-development-openspec");
const supplementaryViews = [
  { button: "Hilfe öffnen", region: "Hilfe" },
  { button: "Impressum öffnen", region: "Impressum" },
];
const invitation = "Wähle links ein Thema aus, um mehr darüber zu erfahren.";

test("editorial topic design adapts to color scheme and mobile touch", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page).toHaveTitle("Lernluchs KI");
  const stage = page.locator(".topic-stage");
  const topic = page.getByRole("button", { name: firstTitle, exact: true });
  const light = await stage.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    color: getComputedStyle(element).color,
  }));
  expect(light.background).not.toBe("rgba(0, 0, 0, 0)");
  expect((await topic.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  for (const view of supplementaryViews) {
    const box = await page
      .getByRole("button", { name: view.button })
      .boundingBox();
    expect(box?.height, view.button).toBeGreaterThanOrEqual(44);
    expect(box?.width, view.button).toBeGreaterThanOrEqual(44);
  }

  await page.emulateMedia({ colorScheme: "dark" });
  const dark = await stage.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    color: getComputedStyle(element).color,
  }));
  expect(dark.background).not.toBe(light.background);
  expect(dark.color).not.toBe(light.color);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});

test("the list switch stays beside the title and reflects the filtered view", async ({
  page,
}) => {
  await page.goto("/");
  const views = page.getByRole("group", { name: "Listenansicht" });
  const heading = page.getByRole("heading", { name: "Themen", exact: true });
  const filter = page.getByRole("textbox", { name: "Schnellfilter" });
  await filter.fill("Verantwortung");
  const rows = page
    .getByRole("navigation", { name: "Themen" })
    .getByRole("listitem");
  const count = await rows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThan(topics.items.length);
  const anchors = "Kommt mir bekannt vor";
  await views.getByRole("button", { name: anchors }).click();
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 740 });
    await expect(views.getByRole("button", { pressed: true })).toHaveText(
      anchors,
    );
    const title = await heading.boundingBox();
    const group = await views.boundingBox();
    if (!title || !group) throw new Error("Missing list header");
    expect(group.x).toBeGreaterThanOrEqual(title.x + title.width);
    expect(group.y).toBeLessThan(title.y + title.height);
    expect(group.x + group.width).toBeLessThanOrEqual(width);
    for (const name of ["Themen", anchors]) {
      await views.getByRole("button", { name }).click();
      await expect(views.getByRole("button", { pressed: true })).toHaveText(
        name,
      );
      await expect(filter).toHaveValue("Verantwortung");
      await expect(rows).toHaveCount(count);
      await expect(page.locator(".topic-list-count")).toHaveText(
        `${count} / ${topics.items.length} Themen`,
      );
      const label =
        name === "Themen"
          ? firstTitle
          : topics.items.find((item) => item.title === firstTitle)!
              .everydayAnchor;
      await expect(
        page.getByRole("button", { name: label, exact: true }),
      ).toBeVisible();
    }
  }
});

test("wide view restores the same filter, scroll and independent detail after a check", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const list = page.getByRole("navigation", { name: "Themen" });
  await expect(page.getByRole("region", { name: "Hilfe" })).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Hilfe öffnen" }),
  ).toBeVisible();
  const invitationText = page.getByText(invitation);
  await expect(invitationText).toBeVisible();
  const detailBox = await page.locator(".topic-browser-detail").boundingBox();
  const listBox = await list.boundingBox();
  expect(
    listBox && detailBox && listBox.x + listBox.width <= detailBox.x,
  ).toBeTruthy();

  await page
    .getByRole("button", { name: `Lerncheck starten: ${firstTitle}` })
    .click();
  for (let answer = 0; answer < 5; answer += 1) {
    await page
      .getByRole("group", { name: "Antwortoptionen" })
      .getByRole("button")
      .first()
      .click();
  }
  await page.getByRole("button", { name: "Zur Themenliste" }).click();
  await expect(invitationText).toBeVisible();
  await expect(page.getByRole("region", { name: "Hilfe" })).toHaveCount(0);

  const filter = page.getByRole("button", {
    name: `Lernpfade von ${firstTitle} filtern`,
  });
  await filter.click();
  await page.getByRole("button", { name: firstTitle, exact: true }).click();
  const detail = page.getByRole("article", { name: firstTitle });
  await expect(detail).toBeVisible();
  const check = page.getByRole("button", {
    name: `Lerncheck starten: ${otherTitle}`,
  });
  for (const returnMode of ["button", "browser back"]) {
    await test.step(returnMode, async () => {
      await check.scrollIntoViewIfNeeded();
      const scrollBefore = await page.evaluate(() => window.scrollY);
      await check.click();
      if (returnMode === "button") {
        await page.getByRole("button", { name: "Abbrechen" }).click();
      } else {
        await page.goBack();
      }
      await expect(filter).toHaveAttribute("aria-pressed", "true");
      await expect(detail).toBeVisible();
      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBe(scrollBefore);
    });
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("wide information pages fill the page and return to topic and filters", async ({
  page,
}) => {
  for (const view of supplementaryViews) {
    await test.step(view.region, async () => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.goto("/");
      const browser = await page.locator(".topic-browser").boundingBox();
      const list = await page.locator(".topic-browser-list").boundingBox();
      if (!browser || !list) throw new Error("Missing wide layout");
      const viewport = await page.evaluate(
        () => document.documentElement.clientWidth,
      );
      expect(browser.x).toBe(0);
      expect(browser.width).toBe(viewport);
      const edges = await page.evaluate(() => {
        const title = document.querySelector("h1")!;
        const heading = document.querySelector(".topic-list-header")!;
        const empty = document.querySelector(".topic-detail-empty")!;
        return {
          title:
            title.getBoundingClientRect().left +
            parseFloat(getComputedStyle(title).paddingLeft),
          list: heading.getBoundingClientRect().left,
          right:
            document.documentElement.clientWidth -
            empty.getBoundingClientRect().right,
        };
      });
      expect(edges.title).toBeGreaterThan(0);
      expect(edges.title).toBeLessThanOrEqual(40);
      expect(edges.list).toBe(edges.title);
      expect(edges.right).toBeCloseTo(edges.title, 0);
      expect(list.width / browser.width).toBeCloseTo(0.42, 2);
      const icon = page.getByRole("button", {
        name: `Lernpfade von ${firstTitle} filtern`,
      });
      await icon.click();
      await page
        .getByRole("textbox", { name: "Schnellfilter" })
        .fill("Verantwortung");
      await page.getByRole("button", { name: firstTitle, exact: true }).click();
      await expect(
        page.getByRole("article", { name: firstTitle }),
      ).toBeVisible();
      const open = page.getByRole("button", { name: view.button });
      await expect(open).toBeVisible();
      await expect(
        page
          .getByRole("group", { name: "Lernbereiche" })
          .getByRole("button", { name: view.button }),
      ).toBeVisible();
      await open.click();
      await expect(
        page.getByRole("region", { name: view.region }),
      ).toBeVisible();
      const information = await page
        .locator(".topic-browser-information")
        .boundingBox();
      const pane = await page.evaluate(() => {
        const box = document
          .querySelector(".topic-browser-supplementary")!
          .getBoundingClientRect();
        return { left: box.left, width: box.width };
      });
      expect(information?.x).toBe(0);
      expect(information?.width).toBe(viewport);
      expect(pane.left).toBeCloseTo(edges.title, 0);
      // Das Lesemaß füllt die Seite bis zu seiner Obergrenze von 47 rem.
      expect(Math.abs(pane.width - 47 * 16)).toBeLessThan(1);
      // Von der Themenübersicht bleibt in diesen Bereichen nichts im Baum.
      await expect(
        page.getByRole("navigation", { name: "Themen" }),
      ).toHaveCount(0);
      await expect(
        page.getByRole("textbox", { name: "Schnellfilter" }),
      ).toHaveCount(0);
      await expect(page.getByRole("article")).toHaveCount(0);
      await expect(
        page.getByRole("button", { name: /^Lerncheck starten:/ }),
      ).toHaveCount(0);
      await page.getByRole("button", { name: "Zur Themenübersicht" }).click();
      await expect(
        page.getByRole("article", { name: firstTitle }),
      ).toBeVisible();
      await expect(icon).toHaveAttribute("aria-pressed", "true");
      await expect(
        page.getByRole("textbox", { name: "Schnellfilter" }),
      ).toHaveValue("Verantwortung");
      await page.setViewportSize({ width: 390, height: 740 });
      await expect(
        page.getByRole("article", { name: firstTitle }),
      ).toBeVisible();
      await page.getByRole("button", { name: "Zur Themenliste" }).click();
      await expect(
        page.getByRole("navigation", { name: "Themen" }),
      ).toBeVisible();
      await page.setViewportSize({ width: 1920, height: 1080 });
      // Die Liste war in der Themenansicht nur zugedeckt, das Thema bleibt gewählt.
      await expect(
        page.getByRole("article", { name: firstTitle }),
      ).toBeVisible();
      await expect(page.getByText(invitation)).toHaveCount(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(1920);
    });
  }
});

test("mobile supplementary views and topics return to the list at its former position", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.goto("/");
  const help = page.getByRole("button", { name: "Hilfe öffnen" });
  for (const view of supplementaryViews) {
    for (const returnMode of ["button", "browser back"]) {
      await test.step(`${view.region}, ${returnMode}`, async () => {
        const open = page.getByRole("button", { name: view.button });
        await expect(open).toBeVisible();
        await open.focus();
        await page.evaluate(() => window.scrollTo(0, 40));
        const scrollBefore = await page.evaluate(() => window.scrollY);
        await page.keyboard.press("Enter");
        await expect(
          page.getByRole("region", { name: view.region }),
        ).toBeVisible();
        await expect(
          page.getByRole("navigation", { name: "Themen" }),
        ).toBeHidden();
        await expect(
          page.getByRole("button", { name: /^Lerncheck starten:/ }),
        ).toHaveCount(0);
        if (returnMode === "button") {
          await page
            .getByRole("button", { name: "Zur Themenübersicht" })
            .click();
        } else {
          await page.goBack();
        }
        await expect(
          page.getByRole("navigation", { name: "Themen" }),
        ).toBeVisible();
        await expect
          .poll(() => page.evaluate(() => window.scrollY))
          .toBe(scrollBefore);
      });
    }
  }

  const filter = page.getByRole("button", {
    name: `Lernpfade von ${firstTitle} filtern`,
  });
  await filter.click();
  const topic = page.getByRole("button", { name: firstTitle, exact: true });
  for (const returnMode of ["button", "browser back"]) {
    await test.step(`topic, ${returnMode}`, async () => {
      await topic.scrollIntoViewIfNeeded();
      const scrollBeforeTopic = await page.evaluate(() => window.scrollY);
      await topic.click();
      await expect(
        page.getByRole("article", { name: firstTitle }),
      ).toBeVisible();
      await expect(help).toBeVisible();
      if (returnMode === "button") {
        await page.getByRole("button", { name: "Zur Themenliste" }).click();
      } else {
        await page.goBack();
      }
      await expect(filter).toHaveAttribute("aria-pressed", "true");
      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBe(scrollBeforeTopic);
    });
  }

  const check = page.getByRole("button", {
    name: `Lerncheck starten: ${otherTitle}`,
  });
  for (const returnMode of ["button", "browser back"]) {
    await test.step(`check, ${returnMode}`, async () => {
      await check.scrollIntoViewIfNeeded();
      const scrollBeforeCheck = await page.evaluate(() => window.scrollY);
      await check.click();
      if (returnMode === "button") {
        await page.getByRole("button", { name: "Abbrechen" }).click();
      } else {
        await page.goBack();
      }
      await expect(filter).toHaveAttribute("aria-pressed", "true");
      await expect(
        page.getByRole("navigation", { name: "Themen" }),
      ).toBeVisible();
      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBe(scrollBeforeCheck);
    });
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

function topicTitle(id: string) {
  return topics.items.find((item) => item.id === id)!.title;
}
