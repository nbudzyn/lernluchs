import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { startDiagnostics } from "./diagnostics";

test("preserves page, navigation, request and resource evidence without hiding an action failure", async ({
  page,
}, testInfo) => {
  const diagnostics = startDiagnostics(page, testInfo);
  try {
    await page.route("**/diagnostic-page", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: `<html><body><h1>Diagnostic fixture</h1>
          <script>console.error('diagnostic console'); throw Error('diagnostic script');</script>
          <script src="/diagnostic-broken.js"></script></body></html>`,
      }),
    );
    await page.route("**/diagnostic-broken.js", (route) => route.abort());
    await page.goto("/diagnostic-page");
    await diagnostics.checkpoint("before missing button");
    await expect(
      page.getByRole("button", { name: "missing" }).click({ timeout: 100 }),
    ).rejects.toThrow(/Timeout/);
  } finally {
    await diagnostics.stop();
  }
  const report = JSON.parse(
    await readFile(testInfo.outputPath("diagnostics.json"), "utf8"),
  );
  expect(report.events).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ type: "navigation" }),
      expect.objectContaining({ type: "requestfailed" }),
      expect.objectContaining({
        type: "pageerror",
        detail: "diagnostic script",
      }),
      expect.objectContaining({
        type: "console",
        detail: "diagnostic console",
      }),
    ]),
  );
  expect(report.checkpoints).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        label: "before missing button",
        state: expect.objectContaining({
          url: expect.stringContaining("/diagnostic-page"),
          readyState: "complete",
          text: expect.stringContaining("Diagnostic fixture"),
        }),
      }),
    ]),
  );
  expect(report.resources.length).toBeGreaterThanOrEqual(2);
  expect(report.resources[0]).toMatchObject({
    freeMemoryBytes: expect.any(Number),
    totalMemoryBytes: expect.any(Number),
    systemCpu: expect.any(Array),
    workerCpu: expect.any(Object),
    workerMemory: expect.any(Object),
  });
  expect(testInfo.attachments).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        name: "diagnostics",
        contentType: "application/json",
      }),
    ]),
  );
});
