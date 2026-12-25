import { useSyncExternalStore } from "react";
import type { SyncMeta } from "@/lib/study-sync";

/** How the account copy of the visitor's progress is doing, shown on the panel. */
export type SyncStatus = { phase: "off" | "loading" | "saving" | "saved" | "error"; at: number | null };

const OFF: SyncStatus = { phase: "off", at: null };
let status: SyncStatus = OFF;
const listeners = new Set<() => void>();

export function setSyncStatus(phase: SyncStatus["phase"], at: number | null = null) {
  status = { phase, at: at ?? (phase === "saved" ? status.at : null) };
  listeners.forEach((l) => l());
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    () => status,
    () => OFF,
  );
}

const META_KEY = "zehra:hesap-esitleme:v1";

export function readSyncMeta(): SyncMeta {
  try {
    const raw = JSON.parse(window.localStorage.getItem(META_KEY) ?? "null") as Partial<SyncMeta> | null;
    return { owner: typeof raw?.owner === "string" ? raw.owner : null, dirty: raw?.dirty === true };
  } catch {
    return { owner: null, dirty: false };
  }
}

export function writeSyncMeta(meta: SyncMeta) {
  try {
    window.localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch {
    // Blocked storage: the next visit treats this device as new and combines both copies.
  }
}
