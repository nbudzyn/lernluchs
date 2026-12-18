import { readFile } from "node:fs/promises";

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
  "needs: dependency-security",
  "if: always()",
  "if: needs.dependency-security.result != 'success'",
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
