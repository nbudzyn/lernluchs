import { readFile } from "node:fs/promises";

import { GITLEAKS_LINUX_ASSET, GITLEAKS_VERSION } from "./check-secrets.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [workflow, pages, npmConfig] = await Promise.all([
  read("../.github/workflows/ci.yml"),
  read("../.github/workflows/pages.yml"),
  read("../.npmrc").catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return "";
  }),
]);

for (const requiredSnippet of [
  "needs: [dependency-security, secret-scan]",
  "if: always()",
  "if: needs.dependency-security.result != 'success'",
  "if: needs.secret-scan.result != 'success'",
  "uses: actions/cache/restore@",
  "uses: actions/cache/save@",
  "osv-public-npm-v1-${{ steps.osv-day.outputs.date }}",
  "https://osv-vulnerabilities.storage.googleapis.com/npm/all.zip",
  "sha256sum --check",
  "scan source --offline -L package-lock.json",
  "node scripts/check-paths.mjs",
  "npm run typecheck",
  "npm run format:check",
  "npm run lint",
  "npm run --silent test:unit",
  "npm run --silent validate:content",
  "npm run check:architecture",
  "npm run check:vertical-scope",
  "fetch-depth: 0",
  "BASE_SHA:",
  "HEAD_SHA:",
  "npm run build",
  "npm run --silent test:e2e",
]) {
  if (!workflow.includes(requiredSnippet)) {
    throw new Error(`CI is missing required check: ${requiredSnippet}`);
  }
}

function jobBlock(name) {
  const lines = workflow.split("\n");
  const start = lines.findIndex((line) => line === `  ${name}:`);
  if (start === -1) throw new Error(`CI is missing the ${name} job.`);
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => /^ {2}\S/.test(line));
  return (
    end === -1 ? [lines[start], ...rest] : lines.slice(start, start + 1 + end)
  ).join("\n");
}

const secretScanJob = jobBlock("secret-scan");
for (const requiredSnippet of [
  "fetch-depth: 0",
  "persist-credentials: false",
  "node-version: 24.15.0",
  `https://github.com/gitleaks/gitleaks/releases/download/v${GITLEAKS_VERSION}/${GITLEAKS_LINUX_ASSET.file}`,
  GITLEAKS_LINUX_ASSET.sha256,
  "sha256sum --check",
  "scope=(history)",
  'scope=(range "$BASE_SHA" "$HEAD_SHA")',
  "-- scripts/check-secrets.mjs .gitleaksignore",
  'node scripts/check-secrets.mjs "${scope[@]}"',
  'cat "$RUNNER_TEMP/secret-scan.log"',
]) {
  if (!secretScanJob.includes(requiredSnippet)) {
    throw new Error(`The secret-scan job is missing: ${requiredSnippet}`);
  }
}
if (/^ +LERNLUCHS_GITLEAKS: \S/m.test(secretScanJob) === false) {
  throw new Error(
    "The secret-scan job must point LERNLUCHS_GITLEAKS at the verified binary",
  );
}

for (const [name, content] of [
  ["CI", workflow],
  ["Pages", pages],
]) {
  if (
    !content.includes("npm ci --no-audit") ||
    !content.includes("package-manager-cache: false") ||
    /\bnpm\s+audit\b|\bcache:\s*npm\b/.test(content)
  ) {
    throw new Error(
      `${name} must install without npm audit or npm cache upload`,
    );
  }
}

if (!/^audit\s*=\s*false\s*$/m.test(npmConfig)) {
  throw new Error("Project npm audit must be disabled in .npmrc");
}

if (/^\s*schedule:/m.test(workflow)) {
  throw new Error(
    "The OSV scan must run on existing CI events without a schedule",
  );
}
