import { afterEach, expect, it, vi } from "vitest";
import { bundledAudioUrl } from "../../../src/verticals/topics/bundledAudio";

afterEach(() => vi.unstubAllEnvs());

it.each([
  ["/", "/podcasts/open-knowledge-format-1.m4a"],
  ["/lernluchs", "/lernluchs/podcasts/open-knowledge-format-1.m4a"],
  ["/lernluchs/", "/lernluchs/podcasts/open-knowledge-format-1.m4a"],
])("resolves bundled audio below base %s", (basePath, expectedUrl) => {
  vi.stubEnv("BASE_URL", basePath);
  expect(bundledAudioUrl("podcasts/open-knowledge-format-1.m4a")).toBe(
    expectedUrl,
  );
});
