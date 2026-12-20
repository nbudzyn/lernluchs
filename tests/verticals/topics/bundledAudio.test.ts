import { afterEach, expect, it, vi } from "vitest";
import { bundledAudioUrl } from "../../../src/verticals/topics/bundledAudio";
it("resolves a stable episode key independently of Pages base", () => {
  expect(bundledAudioUrl("podcasts/context7-spring-boot.m4a")).toMatch(
    /^https:\/\/github\.com\/nbudzyn\/lernluchs\/releases\/download\/podcasts-\d{3,}\/context7-spring-boot-[a-f0-9]{64}\.m4a$/,
  );
});

afterEach(() => vi.unstubAllEnvs());
it("previews only the selected local recording", () => {
  vi.stubEnv("VITE_PODCAST_PREVIEW", "podcasts/demo.m4a");
  expect(bundledAudioUrl("podcasts/demo.m4a")).toBe(
    "/podcast-preview/demo.m4a",
  );
  expect(bundledAudioUrl("podcasts/context7-spring-boot.m4a")).toContain(
    "https://github.com/",
  );
});
