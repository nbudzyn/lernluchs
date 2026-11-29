import { defineConfig, devices } from "@playwright/test";
import { localServers } from "./local-servers";
import { tmpdir } from "node:os";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const { e2ePort, e2eOrigin } = localServers();

function diagnosticsOutputDirectory() {
  const target =
    process.env.LERNLUCHS_E2E_OUTPUT_DIR ??
    join(tmpdir(), `lernluchs-e2e-${process.pid}`);
  const root = fileURLToPath(new URL(".", import.meta.url));
  const outside = (relation: string) =>
    relation === ".." ||
    relation.startsWith(`..${sep}`) ||
    isAbsolute(relation);
  if (
    !isAbsolute(target) ||
    !outside(relative(root, target)) ||
    !outside(relative(target, root))
  )
    throw new Error(
      "E2E artifacts require an absolute directory outside the repository, without containing it",
    );
  return resolve(target);
}

export default defineConfig({
  testDir: "./e2e",
  outputDir: diagnosticsOutputDirectory(),
  fullyParallel: false,
  reporter: "list",
  use: {
    baseURL: e2eOrigin,
    // Existing title workflows represent a returning user's explicit choice.
    storageState: {
      cookies: [],
      origins: [
        {
          origin: e2eOrigin,
          localStorage: [
            { name: "lernluchs.topic-list-view.v1", value: "topics" },
          ],
        },
      ],
    },
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
    {
      name: "ai-firefox",
      testMatch: "**/ai-search.spec.ts",
      use: { ...devices["Desktop Firefox"] },
    },
  ],
  webServer: {
    command: `node node_modules/vite/bin/vite.js --host 127.0.0.1 --port ${e2ePort} --strictPort`,
    url: e2eOrigin,
    reuseExistingServer: false,
  },
});
