// @vitest-environment node
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, it } from "vitest";

it("checks staged names and contents without disclosing matches", () => {
  const cwd = mkdtempSync(join(tmpdir(), "portable-"));
  const env = { ...process.env };
  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"])
    delete env[key];
  const git = (...args: string[]) => execFileSync("git", args, { cwd, env });
  const write = (value: string) => writeFileSync(join(cwd, "sample"), value);
  const check = (label: string, status: number) => {
    const run = spawnSync(
      process.execPath,
      [resolve("scripts/check-paths.mjs")],
      { cwd, env, encoding: "utf8" },
    );
    expect.soft(run.status, label).toBe(status);
    expect
      .soft(run.stdout + run.stderr, label)
      .toBe(status ? "Lokale Pfade im Git-Index.\n" : "");
  };
  try {
    git("init", "-q");
    const safe =
      "https://example.org/a(b)/users/test /home/<user>/repo $HOME/repo " +
      ["C:", "Users", "<user>", "repo"].join("/");
    const windows = ["E:", "Users", "private", "repo"].join("\\");
    for (const [label, value] of Object.entries({
      windows,
      json: JSON.stringify(windows),
      forward: windows.replaceAll("\\", "/"),
      posix: ["", "home", "private", "repo"].join("/"),
      adjacent: "https://example.org," + windows,
    })) {
      write(value);
      git("add", "sample");
      write(safe);
      check(label, 1);
    }
    git("add", "sample");
    write(windows);
    check("working copy only", 0);
    const target = git("hash-object", "-w", "sample").toString().trim();
    git("update-index", "--add", "--cacheinfo", "120000", target, "link");
    check("symlink", 1);
    git("update-index", "--force-remove", "link");
    write(safe);
    mkdirSync(join(cwd, "Users", "private"), { recursive: true });
    git("mv", "sample", ["Users", "private", "file"].join("/"));
    check("rename", 1);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}, 30000);
