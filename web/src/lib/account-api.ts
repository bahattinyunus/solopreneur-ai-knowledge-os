import { accountClient } from "@/lib/account-client";
import { ACCOUNT_SITE } from "@/lib/account-config";
import type { Profile } from "@/lib/profile";
import { normalizeProgress, type Progress } from "@/lib/progress";
import { normalizeReview, type Review } from "@/lib/review";

/** Calls the main site as the signed-in visitor; the account's data is only ever reached through it. */
async function call<T>(method: "GET" | "PUT" | "DELETE", path: string, body?: unknown): Promise<T> {
  const { data } = await accountClient().auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Sign-in required");
  const init: RequestInit = { method, headers: { Authorization: `Bearer ${token}` } };
  if (body !== undefined) {
    init.headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
    init.body = JSON.stringify(body);
  }
  const response = await fetch(`${ACCOUNT_SITE}/api/public/${path}`, init);
  if (!response.ok) throw new Error(`Account request failed: ${response.status}`);
  return (await response.json()) as T;
}

export async function getStudyState(): Promise<{ progress: Progress; review: Review; updatedAt: number } | null> {
  const { state } = await call<{ state: { progress: unknown; review: unknown; updatedAt: number } | null }>("GET", "study-state");
  return state ? { progress: normalizeProgress(state.progress), review: normalizeReview(state.review), updatedAt: state.updatedAt } : null;
}

export function saveStudyState({ data }: { data: { progress: Progress; review: Review } }): Promise<{ updatedAt: number }> {
  return call("PUT", "study-state", data);
}

export function getProfile(): Promise<Profile> {
  return call("GET", "profile");
}

export function saveProfile({ data }: { data: Profile }): Promise<Profile> {
  return call("PUT", "profile", data);
}

export function deleteAccountData(): Promise<{ ok: boolean }> {
  return call("DELETE", "account-data");
}
