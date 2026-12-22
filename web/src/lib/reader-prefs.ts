import { useSyncExternalStore } from "react";

/** Lesson text size, remembered on the visitor's device. */
export const TEXT_SIZES = ["normal", "buyuk", "cok-buyuk"] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

const KEY = "uaos:okuyucu:v1";
const listeners = new Set<() => void>();
let cache: TextSize | undefined;

export function isTextSize(value: unknown): value is TextSize {
  return typeof value === "string" && (TEXT_SIZES as readonly string[]).includes(value);
}

/** One step larger or smaller, staying inside the available sizes. */
export function stepTextSize(size: TextSize, step: 1 | -1): TextSize {
  const index = Math.min(Math.max(TEXT_SIZES.indexOf(size) + step, 0), TEXT_SIZES.length - 1);
  return TEXT_SIZES[index] ?? size;
}

function read(): TextSize {
  if (cache) return cache;
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(KEY);
  } catch {
    // Storage blocked: the default size is used.
  }
  cache = isTextSize(stored) ? stored : "normal";
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setTextSize(size: TextSize) {
  cache = size;
  try {
    window.localStorage.setItem(KEY, size);
  } catch {
    // The choice then lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

/** "normal" on the server and during hydration, the stored choice right after. */
export function useTextSize(): TextSize {
  return useSyncExternalStore(subscribe, read, () => "normal");
}
