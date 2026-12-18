import { spawnSync } from "node:child_process";

function git(args, allowEmpty = false) {
  const result = spawnSync("git", args, {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  if (
    result.error ||
    (result.status !== 0 && !(allowEmpty && result.status === 1))
  ) {
    throw new Error("Git");
  }
  return result.stdout;
}

function localPath(text) {
  const normalized = text.replace(/\\+/g, "/");
  return /(?:\b[a-z]:\/(?!(?:users|home|projects)\/)|\/(?:users|home|projects)\/)(?!<[^>]+>|\$|%|\{)[^\s"'<>/]+/i.test(
    normalized,
  );
}

function stripPublicUrls(text) {
  return text.replace(/https?:\/\/(?:(?!,[a-z]:[\\/])[^\s"'<>`\\])+/gi, "");
}
function checkIndex() {
  for (const entry of git(["ls-files", "--stage", "-z"]).split("\0")) {
    if (!entry) continue;
    const tab = entry.indexOf("\t");
    if (localPath("/" + entry.slice(tab + 1))) return true;
    const [mode, oid] = entry.slice(0, tab).split(" ");
    if (mode === "120000" && localPath(git(["cat-file", "blob", oid])))
      return true;
  }
  // Git filters binary blobs and unrelated lines before Node inspects the text.
  const lines = git(
    [
      "grep",
      "--cached",
      "-I",
      "-h",
      "-i",
      "-E",
      "-e",
      String.raw`[a-z]:[/\\]|[/\\](home|users|projects)[/\\]`,
    ],
    true,
  );
  return localPath(stripPublicUrls(lines));
}

try {
  if (checkIndex()) {
    console.error("Lokale Pfade im Git-Index.");
    process.exitCode = 1;
  }
} catch {
  console.error("Git-Index konnte nicht geprüft werden.");
  process.exitCode = 2;
}
