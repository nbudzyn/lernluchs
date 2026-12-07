type LocalRead<T> =
  { status: "ready"; value: T } | { status: "damaged" | "unavailable" };

export function readLocalProgress<T>(
  key: string,
  empty: T,
  decode: (parsed: unknown) => T | null,
): LocalRead<T> {
  let value: string | null;
  try {
    value = localStorage.getItem(key);
  } catch {
    return { status: "unavailable" };
  }
  if (value === null) return { status: "ready", value: empty };
  try {
    const parsed: unknown = JSON.parse(value);
    const decoded = decode(parsed);
    if (decoded !== null) return { status: "ready", value: decoded };
  } catch {
    /* Invalid JSON or schema is isolated to the given key. */
  }
  return { status: "damaged" };
}

export function removeLocalProgress(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
