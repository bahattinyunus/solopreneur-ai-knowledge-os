import { useSyncExternalStore } from "react";

/** What a visitor has read, kept on their own device (no account needed). */
export type LastVisit = { path: string; title: string; context: string; at: number };
export type Progress = { done: Record<string, number>; last: LastVisit | null };

export const EMPTY_PROGRESS: Progress = { done: {}, last: null };
const KEY = "uaos:ilerleme:v1";

/** Marks a lesson as finished, or clears the mark when it is already finished. */
export function toggleDone(progress: Progress, path: string, now: number): Progress {
  const done = { ...progress.done };
  if (done[path]) delete done[path];
  else done[path] = now;
  return { ...progress, done };
}

export function countDone(progress: Progress, paths: string[]): number {
  return paths.filter((p) => progress.done[p] !== undefined).length;
}

/** The first lesson of a department that is not finished yet, or undefined when all are. */
export function nextUnfinished(progress: Progress, paths: string[]): string | undefined {
  return paths.find((p) => progress.done[p] === undefined);
}

/** Rewrites remembered lesson paths after folders were renamed; paths without a new home stay as they are. */
export function migratePaths(progress: Progress, map: (path: string) => string | undefined): Progress {
  let changed = false;
  const done: Record<string, number> = {};
  for (const [path, at] of Object.entries(progress.done)) {
    const next = map(path);
    if (next && next !== path) changed = true;
    const key = next ?? path;
    done[key] = Math.max(done[key] ?? 0, at);
  }
  const lastPath = progress.last ? map(progress.last.path) : undefined;
  if (progress.last && lastPath && lastPath !== progress.last.path) {
    return { done, last: { ...progress.last, path: lastPath } };
  }
  return changed ? { done, last: progress.last } : progress;
}

function parse(raw: string | null): Progress {
  if (!raw) return EMPTY_PROGRESS;
  try {
    const value = JSON.parse(raw) as Partial<Progress> | null;
    if (!value || typeof value !== "object") return EMPTY_PROGRESS;
    const done: Record<string, number> = {};
    for (const [path, at] of Object.entries(value.done ?? {})) {
      if (typeof at === "number") done[path] = at;
    }
    const last = value.last;
    const validLast =
      last && typeof last.path === "string" && typeof last.title === "string" && typeof last.context === "string"
        ? { path: last.path, title: last.title, context: last.context, at: Number(last.at) || 0 }
        : null;
    return { done, last: validLast };
  } catch {
    return EMPTY_PROGRESS;
  }
}

let cache: Progress | undefined;
const listeners = new Set<() => void>();

function read(): Progress {
  if (cache) return cache;
  try {
    cache = parse(window.localStorage.getItem(KEY));
  } catch {
    cache = EMPTY_PROGRESS;
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be full or blocked; the mark then lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = undefined;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Reading progress; empty on the server and during hydration, the stored value right after. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY_PROGRESS);
}

/** Moves this device's saved progress to the current folder names, once. */
export async function migrateStoredProgress() {
  const current = read();
  if (!current.last && Object.keys(current.done).length === 0) return;
  const { mapLegacyPath } = await import("./legacy");
  const legacy = (await import("@/data/legacy-paths.json")).default;
  const next = migratePaths(current, (path) => mapLegacyPath(legacy, path));
  if (next !== current) write(next);
}

export function toggleLessonDone(path: string) {
  write(toggleDone(read(), path, Date.now()));
}

export function recordVisit(visit: Omit<LastVisit, "at">) {
  const current = read();
  if (current.last?.path === visit.path) return;
  write({ ...current, last: { ...visit, at: Date.now() } });
}
