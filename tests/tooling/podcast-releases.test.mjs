// @vitest-environment node
import { it, expect, vi } from "vitest";
import { publish } from "../../scripts/podcast-releases.mjs";
function catalog(count = 0, immutable = false) {
  const releases = [
    {
      tag_name: "podcasts-001",
      immutable,
      assets: Array.from({ length: count }, (_, i) => ({ name: String(i) })),
    },
  ];
  const bytes = new Map();
  return {
    releases,
    create: async (tag_name) => {
      const release = { tag_name, assets: [] };
      releases.push(release);
      return release;
    },
    upload: vi.fn(async (release, name, data) => {
      release.assets.push({ name, state: "uploaded", size: data.length });
      bytes.set(name, data);
    }),
    download: vi.fn(async (_tag, name) => bytes.get(name)),
  };
}
const key = "podcasts/demo.m4a";
const audio = Buffer.from("one");
it("resumes a lost upload response and keeps old versions through failed deployments", async () => {
  const api = catalog();
  api.releases.length = 0;
  const send = api.upload.getMockImplementation();
  api.upload.mockImplementationOnce(async (...args) => {
    await send(...args);
    throw Error("interrupted");
  });
  await expect(publish(api, key, audio)).rejects.toThrow("interrupted");
  const first = await publish(api, key, audio);
  expect(api.upload).toHaveBeenCalledTimes(1);
  expect(first).toMatchObject({
    tag: "podcasts-001",
    size: 3,
    filename: "demo-" + first.sha256 + ".m4a",
  });
  const next = await publish(api, key, Buffer.from("two"));
  expect(next.filename).not.toBe(first.filename);
  expect(await publish(api, key, audio)).toEqual(first);
  expect(api.releases[0].assets).toHaveLength(2);
});
it("places episodes 900 and 901 in consecutive releases", async () => {
  const api = catalog(899);
  expect((await publish(api, key, audio)).tag).toBe("podcasts-001");
  expect((await publish(api, "podcasts/new.m4a", audio)).tag).toBe(
    "podcasts-002",
  );
});
it("skips immutable releases", async () => {
  expect((await publish(catalog(1, true), key, audio)).tag).toBe(
    "podcasts-002",
  );
});
it.each([undefined, Buffer.from("bad")])(
  "rejects missing or corrupt anonymous bytes %s",
  async (bad) => {
    const api = catalog();
    api.download.mockResolvedValue(bad);
    await expect(publish(api, key, audio)).rejects.toThrow(key);
  },
);

it("adds only bounded metadata for another recording regardless of audio size", async () => {
  const api = catalog();
  const assets = { [key]: await publish(api, key, audio) };
  const before = JSON.stringify(assets).length;
  assets["podcasts/extra.m4a"] = await publish(
    api,
    "podcasts/extra.m4a",
    Buffer.alloc(50000),
  );
  expect(JSON.stringify(assets).length - before).toBeLessThan(350);
  expect(Object.keys(assets[key]).sort()).toEqual([
    "filename",
    "sha256",
    "size",
    "tag",
  ]);
});
