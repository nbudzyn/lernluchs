import { access, readFile, readdir, lstat } from "node:fs/promises";
import { constants } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function checkPagesSize(bytes) {
  const message = "Pages: " + bytes + " bytes";
  if (bytes >= 1_000_000_000) throw Error(message);
  if (bytes >= 900_000_000) return message;
}
export async function verifyBuild(directory) {
  let bytes = 0;
  for (const name of await readdir(directory, { recursive: true })) {
    const file = await lstat(resolve(directory, name));
    if (file.isDirectory()) continue;
    if (!file.isFile() || /\.m4a$/i.test(name))
      throw Error("Unexpected Pages asset: " + name);
    bytes += file.size;
  }
  const warning = checkPagesSize(bytes);
  if (warning) console.warn("::warning::" + warning);
  const builtIndex = resolve(directory, "index.html");

  await access(builtIndex, constants.R_OK);

  const html = await readFile(builtIndex, "utf8");
  if (!html.includes('<div id="root"></div>')) {
    throw new Error("The static build does not contain the application root.");
  }

  if (/https?:\/\//.test(html)) {
    throw new Error(
      "The static entry must not load external runtime resources.",
    );
  }

  const manifest = JSON.parse(
    await readFile(
      new URL("../src/verticals/topics/semanticModel.json", import.meta.url),
      "utf8",
    ),
  );
  const modelDirectory = resolve(directory, manifest.directory);
  const modelDirectories = await readdir(resolve(directory, "ai-search"));
  if (
    modelDirectories.length !== 1 ||
    modelDirectories[0] !== basename(modelDirectory)
  )
    throw new Error("Unexpected AI assets in release");
  for (const name of [
    ...Object.keys(manifest.files),
    "index.json",
    "ort-wasm-simd-threaded.mjs",
    "ort-wasm-simd-threaded.wasm",
    "onnxruntime-LICENSE",
    "tokenizers-LICENSE",
    "NOTICE.txt",
  ])
    await access(resolve(modelDirectory, name), constants.R_OK);
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await verifyBuild(fileURLToPath(new URL("../dist/", import.meta.url)));
