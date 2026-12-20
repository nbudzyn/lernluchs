import assets from "./podcastAssets.json";

export function isBundledAudioPath(url: string): boolean {
  return /^podcasts\/[a-z0-9-]+\.m4a$/.test(url);
}

export function bundledAudioUrl(path: string): string {
  if (import.meta.env.DEV && import.meta.env.VITE_PODCAST_PREVIEW === path)
    return "/podcast-preview/" + path.slice(9);
  const asset = assets[path as keyof typeof assets];
  if (!asset) return "";
  return `https://github.com/nbudzyn/lernluchs/releases/download/${asset.tag}/${asset.filename}`;
}
