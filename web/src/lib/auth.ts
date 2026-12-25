import { useSyncExternalStore } from "react";
import type { User } from "@supabase/supabase-js";
import { accountClient } from "@/lib/account-client";

/** The signed-in visitor, as the pages show them. */
export type AccountUser = { id: string; email: string | null; name: string; avatar: string | null };
export type AuthState = { user: AccountUser | null; /** False until the browser has checked for a session. */ ready: boolean };

const PENDING: AuthState = { user: null, ready: false };
let state: AuthState = PENDING;
let started = false;
const listeners = new Set<() => void>();

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export function toAccountUser(user: User): AccountUser {
  const meta = user.user_metadata as Record<string, unknown>;
  const email = user.email ?? null;
  return {
    id: user.id,
    email,
    name: text(meta["full_name"]) ?? text(meta["name"]) ?? email ?? "Hesabım",
    avatar: text(meta["avatar_url"]) ?? text(meta["picture"]),
  };
}

function start() {
  if (started) return;
  started = true;
  accountClient().auth.onAuthStateChange((_event, session) => {
    const user = session?.user ? toAccountUser(session.user) : null;
    if (state.ready && state.user?.id === user?.id && state.user?.name === user?.name && state.user?.avatar === user?.avatar) return;
    state = { user, ready: true };
    listeners.forEach((l) => l());
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

/** Who is signed in; not ready in the prerendered page and during hydration, the real answer right after. */
export function useAuth(): AuthState {
  return useSyncExternalStore(subscribe, () => state, () => PENDING);
}

/** Signs this browser in with the session the sign-in bridge handed over; false when it was not accepted. */
export async function acceptSession(tokens: { access_token: string; refresh_token: string }): Promise<boolean> {
  const { error } = await accountClient().auth.setSession(tokens);
  if (error) console.error("bridge session refused", error);
  return !error;
}

export async function signOut(): Promise<void> {
  await accountClient().auth.signOut();
}
