import { useSyncExternalStore } from "react";
export type CardState = { box: number; due: number };
export type Review = Record<string, CardState>;
export const EMPTY_REVIEW: Review = {};
export const MAX_BOX = 5;
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];
export const SESSION_SIZE = 10;
const DAY = 24 * 60 * 60 * 1000;
const KEY = "zehra:tekrar:v1";
/** Right answers raise the box (1–5); wrong answers return to box 1, due at once. */
export function answerCard(review: Review, id: string, known: boolean, now: number): Review {
  const box = known ? Math.min((review[id]?.box ?? 0) + 1, MAX_BOX) : 1;
  return { ...review, [id]: { box, due: known ? now + (BOX_DAYS[box] ?? 0) * DAY : now } };
}
export function isDue(review: Review, id: string, now: number): boolean {
  return !review[id] || review[id].due <= now;
}
/** Oldest overdue cards first, then new cards, at most ten. */
export function sessionCards(ids: string[], review: Review, now: number): string[] {
  const overdue = ids
    .filter((id) => review[id] && isDue(review, id, now))
    .sort((a, b) => (review[a]?.due ?? 0) - (review[b]?.due ?? 0));
  return [...overdue, ...ids.filter((id) => !review[id])].slice(0, SESSION_SIZE);
}
/** A missed card returns at the end of the same session. */
export function advanceQueue(queue: string[], known: boolean): string[] {
  const first = queue[0];
  return known || !first ? queue.slice(1) : [...queue.slice(1), first];
}
export function reviewStats(ids: string[], review: Review, now: number) {
  const stats = { fresh: 0, due: 0, waiting: 0, mastered: 0 };
  for (const id of ids) {
    const state = review[id];
    if (!state) stats.fresh++;
    else if (state.due <= now) stats.due++;
    else stats.waiting++;
    if (state && state.box >= MAX_BOX) stats.mastered++;
  }
  return stats;
}
export function nextDueAt(ids: string[], review: Review, now: number): number | undefined {
  const times = ids
    .map((id) => review[id]?.due)
    .filter((t): t is number => t !== undefined && t > now);
  return times.length ? Math.min(...times) : undefined;
}
export function daysUntil(at: number, now: number): number {
  return Math.max(1, Math.ceil((at - now) / DAY));
}
export function normalizeReview(value: unknown): Review {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Review = {};
  for (const [id, raw] of Object.entries(value)) {
    const state = raw as Partial<CardState> | null;
    if (!state || typeof state.box !== "number" || typeof state.due !== "number") continue;
    if (!Number.isFinite(state.box) || !Number.isFinite(state.due)) continue;
    out[id] = { box: Math.min(Math.max(Math.round(state.box), 1), MAX_BOX), due: state.due };
  }
  return out;
}
let cache: Review | undefined;
const listeners = new Set<() => void>();
function read(): Review {
  if (cache) return cache;
  try {
    cache = normalizeReview(JSON.parse(window.localStorage.getItem(KEY) ?? "{}"));
  } catch {
    cache = EMPTY_REVIEW;
  }
  return cache;
}
function write(next: Review) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* Answers last for this visit if storage is blocked or full. */
  }
  listeners.forEach((l) => l());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    cache = undefined;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
export function useReview(): Review {
  return useSyncExternalStore(subscribe, read, () => EMPTY_REVIEW);
}
export function recordAnswer(id: string, known: boolean) {
  write(answerCard(read(), id, known, Date.now()));
}
export function resetCards(ids: string[]) {
  const next = { ...read() };
  for (const id of ids) delete next[id];
  write(next);
}
/** Combines two devices' card answers: for each card the answer that is due later, the more recent one, wins. */
export function mergeReview(current: Review, incoming: Review): Review {
  const out = { ...current };
  for (const [id, state] of Object.entries(incoming)) {
    const existing = out[id];
    if (!existing || existing.due < state.due) out[id] = state;
  }
  return out;
}
export function readReview(): Review {
  return read();
}
export function replaceReview(next: Review) {
  write(next);
}
export function onReviewChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
