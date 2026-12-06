export function isBundledAudioPath(url: string): boolean {
  return /^podcasts\/[a-z0-9-]+\.m4a$/.test(url);
}

export function bundledAudioUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base.endsWith("/") ? base : `${base}/`}${path}`;
}
