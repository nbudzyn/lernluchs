import { topics } from "../../../src/verticals/topics/topics";
import { expect, test } from "@playwright/test";
import { checkCases } from "./checkCases";

test("zeigt einen Lernpfad und ein quellengebundenes Thema", async ({
  page,
}) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Themen" });
  await expect(navigation.locator("li")).toHaveCount(51);

  await page
    .getByRole("button", {
      name: `Lernpfade von ${topicTitle("domain-language-and-complexity")} filtern`,
    })
    .click();
  await page
    .getByRole("button", {
      name: pathName(5),
      exact: true,
    })
    .click();

  await expect(navigation.locator("li")).toHaveCount(7);
  await page
    .getByRole("button", {
      name: topicTitle("open-knowledge-format"),
      exact: true,
    })
    .click();
  const article = page.getByRole("article", {
    name: topicTitle("open-knowledge-format"),
  });
  await expect(article).toBeVisible();
  await expect(
    article.getByRole("link", {
      name: sourceTitle("open-knowledge-format", 0),
    }),
  ).toBeVisible();
  // Exakte Redaktionstermine prüft topics.test.ts; hier ihre Anzeige.
  const topic = topics.items.find(
    (item) => item.id === "open-knowledge-format",
  )!;
  await expect(article.getByText(topic.editorial.reviewDueAt)).toBeVisible();
  if ((page.viewportSize()?.width ?? 0) < 800) {
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  }
  await expect(
    page.getByRole("button", {
      name: `Lerncheck starten: ${topicTitle("open-knowledge-format")}`,
    }),
  ).toBeVisible();
});

function topicTitle(id: string) {
  return topics.items.find((item) => item.id === id)!.title;
}

test("reads current integration and eval topics through their paths without learning checks", async ({
  page,
}) => {
  const javaTitle = "KI-Funktionen in Java-Webanwendungen bauen";
  const navigation = page.getByRole("navigation", { name: "Themen" });
  async function openIntegrationPath() {
    await page.goto("/");
    await page
      .getByRole("button", { name: `Lernpfade von ${javaTitle} filtern` })
      .click();
    await page
      .getByRole("button", { name: javaTitle, exact: true })
      .first()
      .click();
    await expect(navigation.locator("li")).toHaveCount(12);
  }
  await checkCases(
    [
      [
        "Modellwechsel und API-Lebenszyklen absichern",
        "Gemini API – Abkündigungen und Ersatzmodelle",
      ],
      [
        "Agentensysteme über MCP, A2A und ACP verbinden",
        "Agent Client Protocol – Overview",
      ],
      [javaTitle, "LangChain4j – Introduction"],
      [
        "Agenten mit Evals und Traces systematisch prüfen",
        "Google ADK – Ergebnisse und Toolabläufe getrennt evaluieren",
      ],
    ],
    ([title]) => title,
    async ([title, source]) => {
      await openIntegrationPath();
      await navigation
        .getByRole("button", { name: title, exact: true })
        .click();
      const article = page.getByRole("article", { name: title });
      await expect(
        article.getByRole("link", { name: source, exact: true }),
      ).toBeVisible();
      // Exakte Redaktionstermine prüft topics.test.ts; hier ihre Anzeige.
      const topic = topics.items.find((item) => item.title === title)!;
      await expect(
        article.getByText(topic.editorial.reviewDueAt),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: `Lerncheck starten: ${title}` }),
      ).toHaveCount(0);
    },
  );
  await openIntegrationPath();
  await page.getByRole("button", { name: "Filter aufheben" }).click();
  const evalTitle = "Agenten mit Evals und Traces systematisch prüfen";
  await page
    .getByRole("button", { name: `Lernpfade von ${evalTitle} filtern` })
    .click();
  await page
    .getByRole("button", {
      name: "Wiederkehrende Entwicklungsarbeit kontrolliert automatisieren",
      exact: true,
    })
    .click();
  await expect(navigation.locator("li")).toHaveCount(9);
  await navigation
    .getByRole("button", { name: evalTitle, exact: true })
    .click();
  const evalArticle = page.getByRole("article", { name: evalTitle });
  await expect(
    evalArticle.getByRole("link", {
      name: "Build Trustworthy AI Agents Powered by Evals – Testμ-Konferenzbericht, September 2026",
      exact: true,
    }),
  ).toHaveAttribute(
    "href",
    "https://www.testmuai.com/blog/build-trustworthy-ai-agents/",
  );
  await expect(evalArticle.getByText("2026-10-07").first()).toBeVisible();
  if ((page.viewportSize()?.width ?? 0) < 800) {
    await page.getByRole("button", { name: "Zur Themenliste" }).click();
  }
  await expect(
    page.getByRole("button", {
      name: `Lerncheck starten: ${topicTitle("review-and-accept-ai-generated-changes")}`,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Filter aufheben" }).click();
  const tokenTitle = topicTitle("token-efficiency-tools");
  await navigation
    .getByRole("button", { name: tokenTitle, exact: true })
    .click();
  const tokenArticle = page.getByRole("article", { name: tokenTitle });
  for (const source of [
    "Headroom – Kontextkompression und Originalabruf",
    "Ponytail – unnötigen Code vermeiden",
  ]) {
    await expect(
      tokenArticle.getByRole("link", { name: source, exact: true }),
    ).toBeVisible();
  }
  const videoRow = tokenArticle
    .getByRole("link", {
      name: "How to Cut Token Use in an AI Agent System – Julian Goldie",
      exact: true,
    })
    .locator("..");
  await expect(videoRow).toContainText("6:57");
  await expect(
    videoRow.getByRole("img", { name: "Video", exact: true }),
  ).toBeVisible();
});
test("opens the three approved new topics through their paths with goals and sources but no learning checks", async ({
  page,
}) => {
  await checkCases(
    [
      "rag-pipelines",
      "test-strength-and-assertions",
      "efficient-model-inference",
    ],
    (id) => id,
    async (id) => {
      const topic = topics.items.find((item) => item.id === id)!;
      await page.goto("/");
      const clearFilters = page.getByRole("button", {
        name: "Filter aufheben",
        exact: true,
      });
      if (await clearFilters.isVisible()) await clearFilters.click();
      await page
        .getByRole("button", { name: `Lernpfade von ${topic.title} filtern` })
        .click();
      await page
        .getByRole("navigation", { name: "Themen" })
        .getByRole("button", { name: topic.title, exact: true })
        .click();
      const article = page.getByRole("article", { name: topic.title });
      await expect(
        article.getByRole("heading", { name: "Praxisziele", exact: true }),
      ).toBeVisible();
      for (const goal of topic.subtopics)
        await expect(
          article.getByRole("checkbox", {
            name: goal.practiceGoal,
            exact: true,
          }),
        ).toBeVisible();
      await expect(
        article.getByRole("link", {
          name: topic.sources[0].title,
          exact: true,
        }),
      ).toHaveAttribute("href", topic.sources[0].url);
      await expect(
        page.getByRole("button", { name: `Lerncheck starten: ${topic.title}` }),
      ).toHaveCount(0);
    },
  );
});

function sourceTitle(id: string, index: number) {
  return topics.items.find((item) => item.id === id)!.sources[index].title;
}
function pathName(index: number) {
  return topics.paths![index].name;
}
const pathCases = [
  {
    name: pathName(3),
    startingTopic: topicTitle("git-worktrees-for-isolated-changes"),
    titles: [
      topicTitle("design-and-legacy-specification"),
      topicTitle("module-boundaries-and-public-interfaces"),
      topicTitle("tdd-for-domain-behavior"),
      topicTitle("test-strength-and-assertions"),
      topicTitle("archunit-for-java-architecture"),
      topicTitle("git-worktrees-for-isolated-changes"),
      topicTitle("versioned-library-docs-with-context7"),
      topicTitle("refactorings-and-migrations-with-openrewrite"),
      topicTitle("playwright-for-web-flows"),
    ],
    source: sourceTitle("git-worktrees-for-isolated-changes", 0),
  },
  {
    name: pathName(4),
    startingTopic: topicTitle("parallel-agent-task-boundaries"),
    titles: [
      topicTitle("parallel-agent-task-boundaries"),
      topicTitle("git-worktrees-for-isolated-changes"),
      topicTitle("agent-context-handoffs"),
      topicTitle("agent-tool-and-mcp-permissions"),
      topicTitle("deterministic-agent-verification-gates"),
      topicTitle("review-and-accept-ai-generated-changes"),
      topicTitle("compare-parallel-and-serial-agent-work"),
    ],
    source: sourceTitle("agent-context-handoffs", 1),
  },
] as const;

test("shows paths with sourced topics and a learning check", async ({
  page,
}) => {
  // Independent catalog cases start without the previous case's saved filter.
  await page.addInitScript(() => {
    localStorage.removeItem("lernluchs.learning-path-filter.v1");
  });
  await checkCases(
    pathCases,
    (path) => path.name,
    async (path) => {
      await page.goto("/");
      const navigation = page.getByRole("navigation", { name: "Themen" });
      await expect(navigation.locator("li")).toHaveCount(51);
      await expect(
        page.getByRole("button", {
          name: topicTitle("focused-git-commits"),
          exact: true,
        }),
      ).toBeVisible();

      await page
        .getByRole("button", {
          name: `Lernpfade von ${path.startingTopic} filtern`,
        })
        .click();
      await page.getByRole("button", { name: path.name, exact: true }).click();
      await expect(
        navigation.locator(
          "li .topic-actions > button:not(.path-filter-button):not(.learning-check-start-button)",
        ),
      ).toHaveText(path.titles);

      await page
        .getByRole("button", { name: path.startingTopic, exact: true })
        .click();
      const article = page.getByRole("article", { name: path.startingTopic });
      await expect(article).toBeVisible();
      await expect(
        article.getByRole("link", { name: path.source }),
      ).toBeVisible();
      await expect(article.getByText("2026-09-27").first()).toBeVisible();
      if ((page.viewportSize()?.width ?? 0) < 800) {
        await page.getByRole("button", { name: "Zur Themenliste" }).click();
      }
      await expect(
        page.getByRole("button", {
          name: `Lerncheck starten: ${path.startingTopic}`,
        }),
      ).toHaveCount(1);
    },
  );
});
