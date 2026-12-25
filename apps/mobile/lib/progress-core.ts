// The same shape the site keeps, so one account can hold both.
export type LastVisit = { path: string; title: string; context: string; at: number };
export type Progress = {
  /** Finished lessons: repo path -> time it was marked. */
  done: Record<string, number>;
  last: LastVisit | null;
  saved: Record<string, unknown>;
  notes: Record<string, unknown>;
  goal: number;
};

export const EMPTY_PROGRESS: Progress = { done: {}, last: null, saved: {}, notes: {}, goal: 0 };

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

export function normalizeProgress(value: unknown): Progress {
  const raw = record(value);
  const done: Record<string, number> = {};
  for (const [path, at] of Object.entries(record(raw["done"]))) {
    if (typeof at === "number" && Number.isFinite(at)) done[path] = at;
  }
  const lastRaw = record(raw["last"]);
  const last =
    typeof lastRaw["path"] === "string" && typeof lastRaw["title"] === "string"
      ? {
          path: lastRaw["path"],
          title: lastRaw["title"],
          context: typeof lastRaw["context"] === "string" ? lastRaw["context"] : "",
          at: typeof lastRaw["at"] === "number" ? lastRaw["at"] : 0,
        }
      : null;
  return {
    done,
    last,
    saved: record(raw["saved"]),
    notes: record(raw["notes"]),
    goal: typeof raw["goal"] === "number" ? raw["goal"] : 0,
  };
}

export function toggleDone(progress: Progress, path: string, now: number): Progress {
  const done = { ...progress.done };
  if (done[path]) delete done[path];
  else done[path] = now;
  return { ...progress, done };
}

/** Finished lessons of one department: every lesson path starts with "faculty/dept/". */
export function countDoneIn(progress: Progress, faculty: string, dept: string): number {
  const prefix = `${faculty}/${dept}/`;
  return Object.keys(progress.done).filter((path) => path.startsWith(prefix)).length;
}

export function nextUnfinished(progress: Progress, paths: string[]): string | undefined {
  return paths.find((path) => !progress.done[path]);
}
