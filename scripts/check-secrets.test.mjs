// @vitest-environment node
import { afterEach, describe, expect, it } from "vitest";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, sep } from "node:path";

import {
  GITLEAKS_CHECKSUMS_URL,
  GITLEAKS_LINUX_ASSET,
  GITLEAKS_VERSION,
  buildGitleaksArgs,
  checkSecrets,
} from "./check-secrets.mjs";

const directories = [];
const scratch = () => {
  const directory = mkdtempSync(join(tmpdir(), "lernluchs-secrets-test-"));
  directories.push(directory);
  return directory;
};
const track = (directory) => {
  directories.push(directory);
  return directory;
};
afterEach(() => {
  for (const directory of directories.splice(0)) {
    if (!resolve(directory).startsWith(resolve(tmpdir()) + sep))
      throw new Error("Unsafe cleanup path.");
    rmSync(directory, { recursive: true, force: true });
  }
});

const ok = { status: 0, stdout: "", stderr: "" };
const commit = "c".repeat(40);

function harness({ version, count = "3", scan, git = () => ok }) {
  const calls = [];
  const run = (command, args, options) => {
    calls.push({ command, args, options });
    if (command === "git") {
      if (args[0] === "rev-list")
        return { status: 0, stdout: `${count}\n`, stderr: "" };
      return git(command, args);
    }
    if (args[0] === "version")
      return version === undefined
        ? { status: 0, stdout: GITLEAKS_VERSION, stderr: "" }
        : version;
    return scan(command, args);
  };
  return { calls, run };
}

const reportPathFrom = (args) => {
  const index = args.indexOf("--report-path");
  return index === -1 ? undefined : args[index + 1];
};
const scannerCalls = (calls) =>
  calls.filter((call) => call.command !== "git" && call.args[0] !== "version");
const text = (result) => result.output.join("\n");

const writeReport = (path, entries) =>
  writeFileSync(path, JSON.stringify(entries));

describe("Secret-Scan", () => {
  it("scans only the given commit range", () => {
    const args = buildGitleaksArgs({
      scope: "range",
      base: "a".repeat(40),
      head: "b".repeat(40),
      reportPath: join(scratch(), "gitleaks.json"),
    });
    expect(args[0]).toBe("git");
    expect(args).toContain(`--log-opts=${"a".repeat(40)}..${"b".repeat(40)}`);
    expect(args).toContain("--no-banner");
    expect(args).toContain("--redact");
    expect(args).toContain("json");
  });

  it("scans the whole history without a log range", () => {
    const args = buildGitleaksArgs({
      scope: "history",
      reportPath: join(scratch(), "gitleaks.json"),
    });
    expect(args[0]).toBe("git");
    expect(args.some((arg) => arg.startsWith("--log-opts"))).toBe(false);
  });

  it("keeps the scan report outside the repository", () => {
    const repository = scratch();
    const { calls, run } = harness({ scan: () => ok });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(0);
    const report = reportPathFrom(scannerCalls(calls)[0].args);
    expect(resolve(report).startsWith(resolve(repository) + sep)).toBe(false);
    expect(resolve(report).startsWith(resolve(tmpdir()))).toBe(true);
  });

  it("runs the scanner in the checked-out working tree", () => {
    const repository = scratch();
    const { calls, run } = harness({ scan: () => ok });
    checkSecrets({ scope: "history", cwd: repository, env: {}, run });
    for (const call of calls) expect(call.options.cwd).toBe(repository);
  });

  it("names the counted commits so an empty scan cannot pass unseen", () => {
    const repository = scratch();
    const { run } = harness({ count: "12", scan: () => ok });
    const result = checkSecrets({
      scope: "range",
      base: "d".repeat(40),
      head: "e".repeat(40),
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(0);
    expect(text(result)).toContain("12 Commit(s) gezählt");
    expect(text(result)).toContain("keine Befunde");
  });

  it("fails on a missing scanner without downloading it", () => {
    const repository = scratch();
    const missing = {
      error: Object.assign(new Error("spawn ENOENT"), { code: "ENOENT" }),
    };
    const { calls, run } = harness({ version: missing, scan: () => ok });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(1);
    expect(text(result)).toContain(GITLEAKS_VERSION);
    expect(text(result)).toContain("ENOENT");
    expect(text(result)).toContain(GITLEAKS_CHECKSUMS_URL);
    expect(text(result)).toContain("LERNLUCHS_GITLEAKS");
    expect(
      calls.some(
        (call) =>
          /curl|wget/i.test(call.command) ||
          /https?:/i.test(call.args.join(" ")),
      ),
    ).toBe(false);
  });

  it("reports a scanner that cannot start as unreachable", () => {
    const repository = scratch();
    const blocked = {
      error: Object.assign(new Error("spawn EACCES"), { code: "EACCES" }),
    };
    const { run } = harness({ version: blocked, scan: () => ok });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(1);
    expect(text(result)).toContain("nicht erreichbar");
    expect(text(result)).toContain("EACCES");
  });

  it("rejects a scanner that is not the approved version", () => {
    const repository = scratch();
    const { run } = harness({
      version: { status: 0, stdout: "8.18.0", stderr: "" },
      scan: () => ok,
    });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(1);
    expect(text(result)).toContain(GITLEAKS_VERSION);
    expect(text(result)).toContain("8.18.0");
  });

  it("reports the published report schema without printing the secret", () => {
    const repository = scratch();
    const secret = "a1b2c3d4e5f6g7h8i9j0klmnop";
    const { run } = harness({
      scan: (_command, args) => {
        track(join(reportPathFrom(args), ".."));
        writeReport(reportPathFrom(args), [
          {
            RuleID: "generic-api-key",
            Description: "",
            StartLine: 7,
            EndLine: 7,
            StartColumn: 1,
            EndColumn: 20,
            Match: `apiKey = "${secret}"`,
            Secret: secret,
            File: "auth.py",
            SymlinkFile: "",
            Commit: commit,
            Entropy: 4.5,
            Author: "John Doe",
            Email: "johndoe@gmail.invalid",
            Date: "10-19-2003",
            Message: "opps",
            Tags: [],
            Fingerprint: "",
          },
        ]);
        return { status: 1, stdout: "", stderr: "" };
      },
    });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(1);
    expect(text(result)).toContain("generic-api-key");
    expect(text(result)).toContain("auth.py:7");
    expect(text(result)).toContain(`Commit ${commit.slice(0, 12)}`);
    expect(text(result)).not.toContain(secret);
  });

  it("accepts the camelCase schema of other builds", () => {
    const repository = scratch();
    const { run } = harness({
      scan: (_command, args) => {
        track(join(reportPathFrom(args), ".."));
        writeReport(reportPathFrom(args), [
          {
            ruleId: "generic-api-key",
            file: "src/app/config.ts",
            startLine: 7,
            match: 'apiKey = "a1b2c3d4e5f6g7h8i9j0"',
            commit,
          },
        ]);
        return { status: 1, stdout: "", stderr: "" };
      },
    });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(text(result)).toContain("generic-api-key");
    expect(text(result)).toContain("src/app/config.ts:7");
  });

  it("treats findings as findings even when the scanner exits successfully", () => {
    const repository = scratch();
    const { run } = harness({
      scan: (_command, args) => {
        track(join(reportPathFrom(args), ".."));
        writeReport(reportPathFrom(args), [
          { RuleID: "private-key", File: "id_ed25519", StartLine: 1 },
        ]);
        return ok;
      },
    });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(1);
    expect(text(result)).toContain("private-key");
    expect(text(result)).not.toContain("keine Befunde");
  });

  it("says so when a failed scan leaves no readable report", () => {
    const repository = scratch();
    const { run } = harness({
      scan: () => ({ status: 1, stdout: "", stderr: "fatal: bad revision" }),
    });
    const result = checkSecrets({
      scope: "history",
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(1);
    expect(text(result)).toContain("fehlgeschlagen");
    expect(text(result)).toContain(
      "Befunde können nicht ausgeschlossen werden",
    );
    expect(text(result)).toContain("bad revision");
  });

  it("rejects an unknown commit in the range", () => {
    const repository = scratch();
    const { run } = harness({
      git: (_command, args) => ({
        status: args[2].startsWith("f".repeat(40)) ? 128 : 0,
        stdout: "",
        stderr: "",
      }),
      scan: () => ok,
    });
    const result = checkSecrets({
      scope: "range",
      base: "f".repeat(40),
      head: "e".repeat(40),
      cwd: repository,
      env: {},
      run,
    });
    expect(result.exitCode).toBe(1);
    expect(text(result)).toContain("Commit");
    expect(text(result)).toContain("Historie");
  });

  it("reports usage for an unusable invocation", () => {
    const repository = scratch();
    const { run } = harness({ scan: () => ok });
    const missingRange = checkSecrets({
      scope: "range",
      cwd: repository,
      env: {},
      run,
    });
    const unknownScope = checkSecrets({
      scope: "everything",
      cwd: repository,
      env: {},
      run,
    });
    const historyWithRange = checkSecrets({
      scope: "history",
      base: "a".repeat(40),
      cwd: repository,
      env: {},
      run,
    });
    expect(missingRange.exitCode).toBe(2);
    expect(unknownScope.exitCode).toBe(2);
    expect(historyWithRange.exitCode).toBe(2);
    expect(text(missingRange)).toContain("range <base> <head>");
    expect(text(unknownScope)).toContain("history");
  });

  it("pins the approved version in a linux asset", () => {
    expect(GITLEAKS_LINUX_ASSET.file).toBe(
      `gitleaks_${GITLEAKS_VERSION}_linux_x64.tar.gz`,
    );
    expect(GITLEAKS_LINUX_ASSET.sha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it("offers the scan as an npm script", () => {
    expect(
      readFileSync(new URL("../package.json", import.meta.url), "utf8"),
    ).toContain('"check:secrets"');
  });
});
