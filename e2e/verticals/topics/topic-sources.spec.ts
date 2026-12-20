import { topics } from "../../../src/verticals/topics/topics";
import { expect } from "@playwright/test";
import { test } from "../../shared/diagnostics";
import { checkCases } from "./checkCases";

test.use({ trace: "on", screenshot: "only-on-failure" });

test("shows the curated sources of topics outside the foundation path", async ({
  page,
  diagnose,
}) => {
  await checkCases(
    [
      [
        "Aufgaben mit Modell-Routing an passende Modelle verteilen",
        ["Building Effective Agents – Routing und Evaluator-Optimizer"],
        null,
      ],
      [
        "KI-Inhalte mit Herkunftsnachweisen und Kennzeichnung veröffentlichen",
        ["C2PA FAQ – Herkunftsnachweise und ihre Grenzen"],
        null,
      ],
      [
        topicTitle("coding-agent-context-and-trust-boundaries"),
        [
          sourceTitle("coding-agent-context-and-trust-boundaries", 0),
          sourceTitle("coding-agent-context-and-trust-boundaries", 1),
        ],
        sourceByUrl(
          "coding-agent-context-and-trust-boundaries",
          "https://notebook.google.com/notebook/b48701c3-1b7f-47f7-9725-242e0a8f22e8/artifact/eb2c1bae-2423-483a-b5ad-2289bd1afca4",
        ).title,
      ],
      [
        topicTitle("module-boundaries-and-public-interfaces"),
        [
          sourceTitle("module-boundaries-and-public-interfaces", 0),
          sourceTitle("module-boundaries-and-public-interfaces", 1),
          sourceTitle("module-boundaries-and-public-interfaces", 2),
        ],
        null,
      ],
      [
        topicTitle("playwright-for-web-flows"),
        [
          sourceTitle("playwright-for-web-flows", 0),
          sourceTitle("playwright-for-web-flows", 1),
        ],
        null,
      ],
    ] as const,
    ([topic]) => topic,
    async ([topic, expectedLinks, audioTitle]) => {
      await page.goto("/");
      await diagnose(`before opening ${topic}`);
      await page.getByRole("button", { name: topic, exact: true }).click();
      await diagnose(`after opening ${topic}`);
      const article = page.getByRole("article", { name: topic });
      expect(
        (await article.locator("section > h3").allTextContents()).slice(-3),
      ).toEqual(["Quellen", "Praxisziele", "Redaktionelle Metadaten"]);
      await expect(
        article.getByRole("heading", { name: "Primärquellen" }),
      ).toBeVisible();
      await expect(
        article.getByRole("heading", { name: "Sekundärquellen" }),
      ).toHaveCount(1);
      if (
        topic === "Aufgaben mit Modell-Routing an passende Modelle verteilen" ||
        topic ===
          "KI-Inhalte mit Herkunftsnachweisen und Kennzeichnung veröffentlichen"
      ) {
        await expect(
          page.getByRole("button", {
            name: `Lerncheck starten: ${topic}`,
            exact: true,
          }),
        ).toHaveCount(0);
        const secondary = article
          .getByRole("heading", { name: "Sekundärquellen" })
          .locator("..");
        await expect(secondary.getByRole("link").first()).toBeVisible();
      }
      expect(
        (await article.getByRole("link").allTextContents()).slice(
          0,
          expectedLinks.length,
        ),
      ).toEqual([...expectedLinks]);
      if (audioTitle) {
        const audioRow = article.locator("li").filter({ hasText: audioTitle });
        await expect(
          audioRow.getByRole("button", {
            name: `${audioTitle} [DE] abspielen`,
          }),
        ).toBeVisible();
        await expect(audioRow).toContainText("23:50");
        await expect(
          audioRow.locator(".source-description > time"),
        ).toHaveAttribute("datetime", /^\d{4}-\d{2}-\d{2}$/);
        await expect(audioRow.locator("a[download]")).toHaveAttribute(
          "href",
          /\/releases\/download\/podcasts-\d{3,}\/[a-z0-9-]+-[a-f0-9]{64}\.m4a$/,
        );
        await expect(audioRow.locator("svg[aria-label='Audio']")).toHaveCount(
          1,
        );
      }
      for (const link of await article.locator("a:not([download])").all()) {
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("href", /^https:\/\//);
      }
    },
  );
});

function topicTitle(id: string) {
  return topics.items.find((item) => item.id === id)!.title;
}
function sourceTitle(id: string, index: number) {
  return topics.items.find((item) => item.id === id)!.sources[index].title;
}

function sourceByUrl(id: string, url: string) {
  return topics.items
    .find((item) => item.id === id)!
    .sources.find(
      (source) => (source.previousCompletionUrl ?? source.url) === url,
    )!;
}
