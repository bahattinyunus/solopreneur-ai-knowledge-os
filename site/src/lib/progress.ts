import { useSyncExternalStore } from "react";

/** What a visitor has read, kept on their own device (no account needed). */
export type LastVisit = { path: string; title: string; context: string; at: number };
export type SavedLesson = { title: string; context: string; at: number };
export type LessonNote = { text: string; title: string; context: string; at: number };
/** Longest note kept for one lesson; longer text is cut so storage cannot fill up from one page. */
export const NOTE_LIMIT = 4000;
/** Highest weekly lesson target a visitor can set. */
export const GOAL_LIMIT = 50;
export type Progress = {
  /** Finished lessons: repo path -> time it was marked. */
  done: Record<string, number>;
  last: LastVisit | null;
  /** Lessons kept for later: repo path -> what to show in the list. */
  saved: Record<string, SavedLesson>;
  /** The visitor's own notes: repo path -> note. */
  notes: Record<string, LessonNote>;
  /** Lessons the visitor wants to finish each week; 0 when no target is set. */
  goal: number;
};

export const EMPTY_PROGRESS: Progress = { done: {}, last: null, saved: {}, notes: {}, goal: 0 };
const KEY = "uaos:ilerleme:v1";
/** Marks a backup file as ours, so another JSON file is refused on import. */
export const BACKUP_FORMAT = "uaos-ilerleme";

/** Marks a lesson as finished, or clears the mark when it is already finished. */
export function toggleDone(progress: Progress, path: string, now: number): Progress {
  const done = { ...progress.done };
  if (done[path]) delete done[path];
  else done[path] = now;
  return { ...progress, done };
}

/** Keeps a lesson for later, or drops it from the list when it is already kept. */
export function toggleSaved(progress: Progress, path: string, lesson: Omit<SavedLesson, "at">, now: number): Progress {
  const saved = { ...progress.saved };
  if (saved[path]) delete saved[path];
  else saved[path] = { ...lesson, at: now };
  return { ...progress, saved };
}

/** Writes the note of a lesson; an empty note removes it. */
export function setNote(progress: Progress, path: string, text: string, lesson: Omit<LessonNote, "text" | "at">, now: number): Progress {
  const notes = { ...progress.notes };
  const trimmed = text.trim().slice(0, NOTE_LIMIT);
  if (trimmed) notes[path] = { ...lesson, text: trimmed, at: now };
  else delete notes[path];
  return { ...progress, notes };
}

/** Sets the weekly lesson target, kept between 0 (no target) and the limit. */
export function setGoal(progress: Progress, goal: number): Progress {
  const value = Number.isFinite(goal) ? Math.min(Math.max(Math.round(goal), 0), GOAL_LIMIT) : 0;
  return { ...progress, goal: value };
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
  const saved: Record<string, SavedLesson> = {};
  for (const [path, lesson] of Object.entries(progress.saved)) {
    const next = map(path);
    if (next && next !== path) changed = true;
    const key = next ?? path;
    const existing = saved[key];
    if (!existing || existing.at < lesson.at) saved[key] = lesson;
  }
  const notes: Record<string, LessonNote> = {};
  for (const [path, note] of Object.entries(progress.notes)) {
    const next = map(path);
    if (next && next !== path) changed = true;
    const key = next ?? path;
    const existing = notes[key];
    if (!existing || existing.at < note.at) notes[key] = note;
  }
  const lastPath = progress.last ? map(progress.last.path) : undefined;
  if (progress.last && lastPath && lastPath !== progress.last.path) {
    return { ...progress, done, saved, notes, last: { ...progress.last, path: lastPath } };
  }
  return changed ? { ...progress, done, saved, notes } : progress;
}

/** Reads stored or imported data, dropping anything that is not in the expected shape. */
export function normalizeProgress(value: unknown): Progress {
  if (!value || typeof value !== "object") return EMPTY_PROGRESS;
  const input = value as { done?: unknown; last?: unknown; saved?: unknown; notes?: unknown; goal?: unknown };
  const done: Record<string, number> = {};
  if (input.done && typeof input.done === "object") {
    for (const [path, at] of Object.entries(input.done)) {
      if (typeof at === "number" && Number.isFinite(at)) done[path] = at;
    }
  }
  const saved: Record<string, SavedLesson> = {};
  if (input.saved && typeof input.saved === "object") {
    for (const [path, raw] of Object.entries(input.saved)) {
      const lesson = raw as Partial<SavedLesson> | null;
      if (lesson && typeof lesson.title === "string" && typeof lesson.context === "string") {
        saved[path] = { title: lesson.title, context: lesson.context, at: Number(lesson.at) || 0 };
      }
    }
  }
  const notes: Record<string, LessonNote> = {};
  if (input.notes && typeof input.notes === "object") {
    for (const [path, raw] of Object.entries(input.notes)) {
      const note = raw as Partial<LessonNote> | null;
      if (note && typeof note.text === "string" && note.text.trim() && typeof note.title === "string" && typeof note.context === "string") {
        notes[path] = { text: note.text.slice(0, NOTE_LIMIT), title: note.title, context: note.context, at: Number(note.at) || 0 };
      }
    }
  }
  const goal = typeof input.goal === "number" && Number.isFinite(input.goal) ? Math.min(Math.max(Math.round(input.goal), 0), GOAL_LIMIT) : 0;
  const last = input.last as Partial<LastVisit> | null | undefined;
  const validLast =
    last && typeof last.path === "string" && typeof last.title === "string" && typeof last.context === "string"
      ? { path: last.path, title: last.title, context: last.context, at: Number(last.at) || 0 }
      : null;
  return { done, last: validLast, saved, notes, goal };
}

/** Text of a backup file holding everything this device remembers. */
export function exportProgress(progress: Progress, now: number): string {
  return JSON.stringify({ format: BACKUP_FORMAT, version: 1, exportedAt: now, ...progress }, null, 2);
}

/** The progress inside a backup file, or null when the text is not a UAOS backup. */
export function importProgress(raw: string): Progress | null {
  try {
    const value = JSON.parse(raw) as { format?: unknown } | null;
    if (!value || typeof value !== "object" || value.format !== BACKUP_FORMAT) return null;
    return normalizeProgress(value);
  } catch {
    return null;
  }
}

/** Combines two devices' progress: nothing finished or saved on either side is lost. */
export function mergeProgress(current: Progress, incoming: Progress): Progress {
  const done = { ...current.done };
  for (const [path, at] of Object.entries(incoming.done)) done[path] = Math.max(done[path] ?? 0, at);
  const saved = { ...current.saved };
  for (const [path, lesson] of Object.entries(incoming.saved)) {
    const existing = saved[path];
    if (!existing || existing.at < lesson.at) saved[path] = lesson;
  }
  const notes = { ...current.notes };
  for (const [path, note] of Object.entries(incoming.notes)) {
    const existing = notes[path];
    if (!existing || existing.at < note.at) notes[path] = note;
  }
  const last =
    incoming.last && (!current.last || incoming.last.at > current.last.at) ? incoming.last : current.last;
  return { done, saved, notes, last, goal: current.goal || incoming.goal };
}

function parse(raw: string | null): Progress {
  if (!raw) return EMPTY_PROGRESS;
  try {
    return normalizeProgress(JSON.parse(raw));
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
  const stored = Object.keys(current.done).length + Object.keys(current.saved).length + Object.keys(current.notes).length;
  if (!current.last && stored === 0) return;
  const { mapLegacyPath } = await import("./legacy");
  const legacy = (await import("@/data/legacy-paths.json")).default;
  const next = migratePaths(current, (path) => mapLegacyPath(legacy, path));
  if (next !== current) write(next);
}

export function toggleLessonDone(path: string) {
  write(toggleDone(read(), path, Date.now()));
}

export function toggleLessonSaved(path: string, lesson: Omit<SavedLesson, "at">) {
  write(toggleSaved(read(), path, lesson, Date.now()));
}

export function saveLessonNote(path: string, text: string, lesson: Omit<LessonNote, "text" | "at">) {
  write(setNote(read(), path, text, lesson, Date.now()));
}

export function saveWeeklyGoal(goal: number) {
  write(setGoal(read(), goal));
}

export function recordVisit(visit: Omit<LastVisit, "at">) {
  const current = read();
  if (current.last?.path === visit.path) return;
  write({ ...current, last: { ...visit, at: Date.now() } });
}

/** Text for a backup file of what this device remembers now. */
export function currentBackup(): string {
  return exportProgress(read(), Date.now());
}

/** Adds a backup file's progress to this device; false when the file is not a UAOS backup. */
export function restoreBackup(raw: string): boolean {
  const incoming = importProgress(raw);
  if (!incoming) return false;
  write(mergeProgress(read(), incoming));
  return true;
}

export function clearProgress() {
  write(EMPTY_PROGRESS);
}

/** What this device holds now; for code outside React such as the account sync. */
export function readProgress(): Progress {
  return read();
}

/** Puts another copy (the one kept in the visitor's account) in place of this device's progress. */
export function replaceProgress(next: Progress) {
  write(next);
}

/** Calls back after every change made on this device. */
export function onProgressChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
