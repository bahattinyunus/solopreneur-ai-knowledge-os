import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

import { EMPTY_PROGRESS, normalizeProgress, toggleDone, type LastVisit, type Progress } from "./progress-core";

const KEY = "zehra:ilerleme:v1";
let current: Progress = EMPTY_PROGRESS;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

// Read once at launch; screens draw with the empty state until it answers.
AsyncStorage.getItem(KEY)
  .then((raw) => {
    if (raw) current = normalizeProgress(JSON.parse(raw));
  })
  .catch(() => {})
  .finally(() => {
    loaded = true;
    emit();
  });

function write(next: Progress) {
  current = next;
  emit();
  AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => current, () => EMPTY_PROGRESS);
}

export function useProgressLoaded(): boolean {
  return useSyncExternalStore(subscribe, () => loaded, () => false);
}

export function toggleLessonDone(path: string) {
  write(toggleDone(current, path, Date.now()));
}

export function recordVisit(visit: Omit<LastVisit, "at">) {
  write({ ...current, last: { ...visit, at: Date.now() } });
}
