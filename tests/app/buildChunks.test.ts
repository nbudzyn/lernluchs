// @vitest-environment node
import { build } from "vite";
import { expect, it, vi } from "vitest";

it("separates adventure stories from the reader and keeps production chunks acyclic and below the size limit", async ({
  onTestFinished,
}) => {
  // Vite würde sonst Reacts Entwicklungsfassung in die Größenmessung einbeziehen.
  vi.stubEnv("NODE_ENV", "production");
  onTestFinished(() => {
    vi.unstubAllEnvs();
  });
  const result = await build({ build: { write: false }, logLevel: "silent" });
  if (Array.isArray(result) || !("output" in result)) {
    throw new Error("Expected one production build output.");
  }
  const chunks = result.output.filter((item) => item.type === "chunk");
  const topicChunk = chunks.find((chunk) =>
    Object.keys(chunk.modules).some((id) =>
      /[\\/]verticals[\\/]topics[\\/]topics\.ts$/.test(id),
    ),
  );
  expect(topicChunk).toBeDefined();
  expect(topicChunk?.isEntry).toBe(false);
  expect(Object.keys(topicChunk?.modules ?? {})).not.toEqual(
    expect.arrayContaining([expect.stringMatching(/[\\/]app[\\/]App\.tsx$/)]),
  );
  const adventureChunk = (file: string) =>
    chunks.find((chunk) =>
      Object.keys(chunk.modules).some((id) =>
        id.replaceAll("\\", "/").endsWith("/architecture-adventure/" + file),
      ),
    );
  const stories = adventureChunk("chapters.ts");
  const reader = adventureChunk("AdventureStudio.tsx");
  expect(stories).toBeDefined();
  expect(reader).toBeDefined();
  expect(stories?.fileName).not.toBe(reader?.fileName);
  // Ein Zyklus kann die Kapitel vor ihren Hilfsfunktionen initialisieren.
  const imports = new Map(
    chunks.map((chunk) => [chunk.fileName, chunk.imports]),
  );
  const checked = new Set<string>();
  function visit(file: string, path: string[]) {
    if (checked.has(file)) return;
    if (path.includes(file)) throw new Error([...path, file].join(" -> "));
    for (const dependency of imports.get(file) ?? [])
      visit(dependency, [...path, file]);
    checked.add(file);
  }
  for (const chunk of chunks) {
    visit(chunk.fileName, []);
    expect
      .soft(new TextEncoder().encode(chunk.code).byteLength, chunk.fileName)
      .toBeLessThan(500_000);
  }
}, 30_000);
