import { createHash } from "node:crypto";
import { readFile, readdir, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const repo = "nbudzyn/lernluchs";
const manifest = "src/verticals/topics/podcastAssets.json";
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
function metadata(key, data) {
  if (!/^podcasts\/[a-z0-9-]+\.m4a$/.test(key) || !data.length)
    throw Error(key);
  const sha256 = digest(data);
  return {
    filename: key.slice(9, -4) + "-" + sha256 + ".m4a",
    size: data.length,
    sha256,
  };
}

export async function publish(api, key, data) {
  const entry = metadata(key, data);
  const { filename, size, sha256 } = entry;
  let release = api.releases.find((r) =>
    r.assets.some((a) => a.name === filename && a.state === "uploaded"),
  );
  if (!release) {
    release = api.releases.at(-1);
    if (
      !release ||
      release.immutable ||
      release.assets.length >= 900 ||
      release.assets.some((a) => a.name === filename)
    ) {
      const number = release ? Number(release.tag_name.slice(9)) + 1 : 1;
      release = await api.create("podcasts-" + String(number).padStart(3, "0"));
    }
    await api.upload(release, filename, data);
  }
  const asset = release.assets.find((a) => a.name === filename);
  if (
    asset?.state !== "uploaded" ||
    asset.size !== size ||
    (asset.digest && asset.digest !== "sha256:" + sha256)
  )
    throw Error(key + " release metadata");
  const tag = release.tag_name;
  const bytes = await api.download(tag, filename);
  if (bytes?.length !== size || digest(bytes) !== sha256)
    throw Error(key + " anonymous verification");
  return { tag, ...entry };
}

async function github() {
  const token = process.env.GH_TOKEN;
  if (!token) throw Error("GH_TOKEN required for publish");
  async function request(path, body, upload = false) {
    const host = upload ? "uploads.github.com" : "api.github.com";
    const response = await fetch(
      "https://" + host + "/repos/" + repo + "/releases" + path,
      {
        method: body ? "POST" : "GET",
        redirect: "error",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": upload ? "audio/mp4" : "application/json",
        },
        body,
      },
    );
    if (!response.ok) throw Error(path + " HTTP " + response.status);
    return response.json();
  }
  async function list(path) {
    const items = [];
    for (let page = 1; ; page++) {
      const batch = await request(path + "?per_page=100&page=" + page);
      items.push(...batch);
      if (batch.length < 100) return items;
    }
  }
  const releases = (await list(""))
    .filter((r) => /^podcasts-\d{3,}$/.test(r.tag_name))
    .sort((a, b) => Number(a.tag_name.slice(9)) - Number(b.tag_name.slice(9)));
  for (const release of releases) {
    if (release.draft) throw Error("Check draft " + release.tag_name);
    release.assets = await list("/" + release.id + "/assets");
  }
  return {
    releases,
    async create(tag) {
      const release = await request(
        "",
        JSON.stringify({
          tag_name: tag,
          target_commitish: "main",
          name: tag,
          make_latest: "false",
        }),
      );
      if (release.immutable)
        throw Error("Cannot add files to immutable " + tag);
      releases.push(release);
      return release;
    },
    async upload(release, name, data) {
      const asset = await request(
        "/" + release.id + "/assets?name=" + name,
        data,
        true,
      );
      release.assets.push(asset);
    },
    async download(tag, name) {
      const response = await fetch(
        "https://github.com/" + repo + "/releases/download/" + tag + "/" + name,
      );
      if (!response.ok) throw Error(name + " HTTP " + response.status);
      return Buffer.from(await response.arrayBuffer());
    },
  };
}

async function run() {
  const [command, directory] = process.argv.slice(2);
  if (!directory || !["publish", "inspect"].includes(command))
    throw Error("inspect|publish <directory>");
  const names = (await readdir(directory))
    .filter((n) => n.endsWith(".m4a"))
    .sort();
  if (!names.length) throw Error("No recordings");
  const assets = JSON.parse(await readFile(manifest, "utf8"));
  const { runnerImport } = await import("vite");
  const {
    module: { topics },
  } = await runnerImport(resolve("src/verticals/topics/topics.ts"));
  const keys = topics.items.flatMap((topic) =>
    topic.sources
      .map((source) => source.url)
      .filter((url) => url.startsWith("podcasts/")),
  );
  const selected = names.map((name) => "podcasts/" + name);
  const available = new Set([...Object.keys(assets), ...selected]);
  if (
    new Set(keys).size !== keys.length ||
    keys.length !== available.size ||
    keys.some((key) => !available.has(key))
  )
    throw Error("Incomplete or ambiguous episode mapping");
  const api = command === "publish" ? await github() : null;
  for (const name of names) {
    const key = "podcasts/" + name;
    const data = await readFile(join(directory, name));
    if (api) assets[key] = await publish(api, key, data);
    else metadata(key, data);
  }
  if (api) {
    await writeFile(manifest + ".tmp", JSON.stringify(assets, null, 2) + "\n");
    await rename(manifest + ".tmp", manifest);
  }
  console.log(command + " OK: " + names.length);
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await run();
