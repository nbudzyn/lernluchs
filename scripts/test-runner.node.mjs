import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

import {
  parseArguments,
  summarizeResult,
  removeSuccessProgress,
} from "./test-runner.mjs";

const unitReport = {
  numTotalTests: 3,
  numPassedTests: 2,
  numFailedTests: 0,
  numPendingTests: 1,
  numTodoTests: 0,
  numFailedTestSuites: 0,
  success: true,
};

void test("selects a unit vertical and forwards an individual test name", () => {
  const result = parseArguments([
    "unit",
    "--vertical",
    "topics",
    "--",
    "-t",
    "audio sources",
  ]);
  assert.equal(result.type, "unit");
  assert.deepEqual(result.args, [
    "tests/verticals/topics",
    "-t",
    "audio sources",
  ]);
});

void test("selects E2E files, a project and a test name without a shell", () => {
  const result = parseArguments([
    "e2e",
    "e2e/verticals/topics/quick-filter.spec.ts",
    "--project=desktop-chromium",
    "--grep",
    "filters",
  ]);
  assert.deepEqual(result.args, [
    "e2e/verticals/topics/quick-filter.spec.ts",
    "--project=desktop-chromium",
    "--grep",
    "filters",
  ]);
  assert.deepEqual(parseArguments(["unit"]).args, []);
  assert.deepEqual(parseArguments(["e2e", "--vertical", "topics"]).args, [
    "e2e/verticals/topics",
  ]);
});

void test("rejects unknown types, unsafe verticals and reporter/watch overrides", () => {
  for (const args of [
    [],
    ["other"],
    ["toString"],
    ["unit", "--vertical", "../app"],
    ["unit", "--vertical"],
    ["unit", "--reporter=json"],
    ["unit", "--watch"],
    ["e2e", "--list"],
    ["unit", "--outputFile=old.json"],
  ]) {
    assert.throws(() => parseArguments(args));
  }
});

void test("reports passed and skipped tests separately in one successful line", () => {
  const result = summarizeResult("unit", unitReport, 0, 1250);
  assert.equal(result.exitCode, 0);
  assert.equal(result.showDetails, false);
  assert.match(
    result.summary,
    /^PASS Unit\/Komponenten: 2 bestanden, 1 übersprungen/,
  );
  assert.match(result.summary, /1,25 s; Exitcode 0$/);
});

void test("never describes a completely skipped suite as passed", () => {
  const result = summarizeResult(
    "unit",
    {
      ...unitReport,
      numPassedTests: 0,
      numPendingTests: 3,
    },
    0,
    5,
  );
  assert.match(result.summary, /^SKIP /);
});

void test("keeps a process failure even when the report contains only passing tests", () => {
  const result = summarizeResult("unit", unitReport, 7, 20);
  assert.equal(result.exitCode, 7);
  assert.equal(result.showDetails, true);
  assert.match(result.summary, /^FAIL /);
});

void test("fails closed on absent, inconsistent or malformed successful reports", () => {
  for (const report of [
    null,
    {},
    { ...unitReport, numPassedTests: -1 },
    { ...unitReport, numTotalTests: 4 },
    { ...unitReport, numFailedTestSuites: 1 },
  ]) {
    const result = summarizeResult("unit", report, 0, 1);
    assert.equal(result.exitCode, 2);
    assert.equal(result.showDetails, true);
  }
  assert.equal(summarizeResult("unit", null, 1, 1).exitCode, 1);
});

void test("shows E2E flaky attempts and global errors even with exitcode zero", () => {
  const report = {
    stats: { expected: 2, unexpected: 0, skipped: 1, flaky: 1 },
    errors: [],
  };
  const flaky = summarizeResult("e2e", report, 0, 4000);
  assert.equal(flaky.exitCode, 0);
  assert.equal(flaky.showDetails, true);
  assert.match(flaky.summary, /^WARN E2E:.*1 flaky/);
  const globalError = summarizeResult(
    "e2e",
    { ...report, errors: [{ message: "setup" }] },
    0,
    5,
  );
  assert.equal(globalError.exitCode, 2);
  assert.equal(globalError.showDetails, true);
});

void test("keeps unhandled errors, console output, code frames and progress-like failure text", () => {
  const raw = [
    "Running 2 tests using 1 worker",
    "  ✓  1 [desktop] › passing.spec.ts:3:1 › passes (2ms)",
    "console diagnostic before failure",
    "  1) [desktop] › failing.spec.ts:8:1 › checks a value",
    "Expected: EXPECTED_SENTINEL",
    "Received: ACTUAL_SENTINEL",
    "  ✓  2 [desktop] › this is part of the error (3ms)",
    "    at failing.spec.ts:9:2",
    "Unhandled Rejection: UNHANDLED_SENTINEL",
  ].join("\n");
  const output = removeSuccessProgress(raw);
  assert.doesNotMatch(output, /passes \(2ms\)/);
  for (const text of [
    "console diagnostic",
    "EXPECTED_SENTINEL",
    "ACTUAL_SENTINEL",
    "this is part of the error",
    "failing.spec.ts:9:2",
    "UNHANDLED_SENTINEL",
  ]) {
    assert.ok(output.includes(text), text);
  }
});

void test("does not truncate long or unfamiliar error output", () => {
  const raw = "UNKNOWN_SETUP_FAILURE\n" + "x".repeat(120_000) + "\nLAST_DETAIL";
  assert.equal(removeSuccessProgress(raw), raw);
});

void test("removes colored success progress but keeps colored failure text", () => {
  const output = removeSuccessProgress(
    "\u001b[36m RUN \u001b[0m v5.0.1\n\u001b[32m ✓ passing.test.ts (1 test) 2ms\u001b[0m\n\u001b[31mError: LAST_DETAIL\u001b[0m",
  );
  assert.equal(output, "Error: LAST_DETAIL");
});

void test(
  "owns and closes the E2E server on success, failure and interruption without taking over an occupied port",
  { timeout: 90_000 },
  async () => {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
    const fixture = await mkdtemp(
      join(tmpdir(), "lernluchs-runner-lifecycle-"),
    );
    const occupied = createServer((_request, response) =>
      response.end("another server"),
    );
    await new Promise((done, reject) => {
      occupied.once("error", reject);
      occupied.listen(0, "127.0.0.1", done);
    });
    const address = occupied.address();
    assert.equal(typeof address, "object");
    const port = address.port;
    const origin = `http://127.0.0.1:${port}`;
    const playwright = pathToFileURL(
      resolve(root, "node_modules/@playwright/test/index.mjs"),
    ).href;
    const config = join(fixture, "playwright.config.mjs");
    await writeFile(
      config,
      `export default { testDir: ${JSON.stringify(fixture)}, testMatch: "**/*.spec.mjs", outputDir: ${JSON.stringify(join(fixture, "artifacts"))}, workers: 1, timeout: 5000, use: { baseURL: ${JSON.stringify(origin)} } };`,
    );
    await writeFile(
      join(fixture, "server.spec.mjs"),
      `import { test, expect } from ${JSON.stringify(playwright)};
import { writeFileSync } from "node:fs";
test("uses the runner-owned application server", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain('id="root"');
  if (process.env.LERNLUCHS_RUNNER_INTERRUPT) {
    writeFileSync(process.env.LERNLUCHS_RUNNER_INTERRUPT, "ready");
    await new Promise(resolve => setTimeout(resolve, 20_000));
  }
  expect(process.env.LERNLUCHS_RUNNER_FAILURE).not.toBe("1");
});`,
    );
    const runner = resolve(root, "scripts/test-runner.mjs");
    const signalMarker = join(fixture, "signal-ready");
    const signalDriver = join(fixture, "signal-driver.mjs");
    await writeFile(
      signalDriver,
      `import { existsSync } from "node:fs";
import { parseArguments, runTests } from ${JSON.stringify(pathToFileURL(runner).href)};
const timer = setInterval(() => {
  if (existsSync(${JSON.stringify(signalMarker)})) {
    clearInterval(timer);
    process.emit("SIGTERM");
  }
}, 20);
try { process.exitCode = await runTests(parseArguments(process.argv.slice(2))); }
finally { clearInterval(timer); }`,
    );
    const invoke = async (name) => {
      const logs = join(fixture, name);
      let result;
      try {
        const output = await promisify(execFile)(
          process.execPath,
          [
            name === "interrupted" ? signalDriver : runner,
            "e2e",
            "--config",
            config,
            "--log-dir",
            logs,
          ],
          {
            cwd: root,
            env: {
              ...process.env,
              LERNLUCHS_DEV_PORT: port === 5173 ? "5174" : "5173",
              LERNLUCHS_E2E_PORT: String(port),
              LERNLUCHS_RUNNER_FAILURE: name === "failing" ? "1" : "0",
              LERNLUCHS_RUNNER_INTERRUPT:
                name === "interrupted" ? signalMarker : "",
            },
            timeout: 25_000,
            maxBuffer: 2_000_000,
            windowsHide: true,
          },
        );
        result = { code: 0, ...output };
      } catch (error) {
        if (typeof error.code !== "number" || error.killed) throw error;
        result = error;
      }
      return { ...result, logs };
    };
    try {
      const result = await invoke("occupied");
      assert.equal(result.code, 2, `${result.stdout}\n${result.stderr}`);
      assert.match(
        result.stdout + result.stderr,
        /EADDRINUSE|Port \d+ is already in use/,
      );
      assert.ok((result.stdout + result.stderr).includes(String(port)));
      const metrics = JSON.parse(
        await readFile(join(result.logs, "metrics.json"), "utf8"),
      );
      assert.equal(metrics.testLaunches, 0);
      assert.equal(await (await fetch(origin)).text(), "another server");
    } finally {
      await new Promise((done, reject) =>
        occupied.close((error) => (error ? reject(error) : done())),
      );
    }
    for (const [name, expected] of [
      ["passing", 0],
      ["failing", 1],
    ]) {
      const result = await invoke(name);
      assert.equal(result.code, expected, `${result.stdout}\n${result.stderr}`);
      if (expected === 0) {
        assert.match(result.stdout, /^PASS E2E: 1 bestanden;[^\n]+\n$/);
        assert.equal(result.stderr, "");
      }
      const metrics = JSON.parse(
        await readFile(join(result.logs, "metrics.json"), "utf8"),
      );
      assert.equal(metrics.processExit, expected);
      assert.equal(metrics.testLaunches, 1);
      await assert.rejects(fetch(origin), /fetch failed/);
    }
    const interrupted = await invoke("interrupted");
    assert.notEqual(
      interrupted.code,
      0,
      `${interrupted.stdout}\n${interrupted.stderr}`,
    );
    const metrics = JSON.parse(
      await readFile(join(interrupted.logs, "metrics.json"), "utf8"),
    );
    assert.equal(metrics.interruptedSignal, "SIGTERM");
    assert.notEqual(metrics.processExit, 0);
    assert.equal(metrics.testLaunches, 1);
    await assert.rejects(fetch(origin), /fetch failed/);
  },
);
