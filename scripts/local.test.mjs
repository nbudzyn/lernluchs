// @vitest-environment node
import { expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";

it.runIf(process.platform === "win32")(
  "runs only local checks with isolated Node, npm and SWC settings",
  () => {
    const root = mkdtempSync(join(tmpdir(), "local checks "));
    try {
      mkdirSync(join(root, "scripts"));
      for (const script of ["local.ps1", "local-node.ps1"]) {
        copyFileSync(join("scripts", script), join(root, "scripts", script));
      }
      writeFileSync(
        join(root, "package.json"),
        JSON.stringify({
          scripts: { check: "node probe.cjs", nested: "node nested.cjs" },
        }),
      );
      writeFileSync(
        join(root, "nested.cjs"),
        `require("node:assert").equal(process.env.npm_node_execpath.toLowerCase(), process.execPath.toLowerCase());
         console.log(process.version);`,
      );
      writeFileSync(
        join(root, "probe.cjs"),
        `
        const { execSync } = require("node:child_process");
        console.log(JSON.stringify({
          cache: process.env.SWC_NATIVE_BINDING_CACHE,
          nested: execSync("npm run --silent nested").toString().trim(),
          temp: require("node:path").dirname(execSync("where.exe npm.cmd").toString().split(/\\r?\\n/)[0]),
        }));
        process.exitCode = 17;
      `,
      );
      const run = (...args) =>
        spawnSync(
          "powershell.exe",
          ["-NoProfile", "-File", "./local.ps1", ...args],
          {
            cwd: join(root, "scripts"),
            encoding: "utf8",
            env: {
              ...process.env,
              SWC_NATIVE_BINDING_CACHE: "wrong",
              LERNLUCHS_NODE_BIN: relative(
                join(root, "scripts"),
                dirname(process.execPath),
              ),
            },
          },
        );
      const result = run("check");
      expect(result.status, result.stderr).toBe(17);
      const info = JSON.parse(result.stdout);

      expect(info.nested).toMatch(/^v24\./);
      expect(info.cache).toMatch(/\\\.swc-cache$/);
      expect(existsSync(info.temp)).toBe(false);
      expect(run("install").status).toBe(1);
      expect(run("unit", "-File", "--config").status).toBe(1);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  },
  20000,
);
