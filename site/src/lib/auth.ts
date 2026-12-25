import { useSyncExternalStore } from "react";
import type { User } from "@supabase/supabase-js";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";

/** The signed-in visitor, as the pages show them. */
export type AccountUser = { id: string; email: string | null; name: string; avatar: string | null };
export type AuthState = { user: AccountUser | null; /** False until the browser has checked for a session. */ ready: boolean };

const PENDING: AuthState = { user: null, ready: false };
let state: AuthState = PENDING;
let started = false;
const listeners = new Set<() => void>();

/** Where to return after Google sends the visitor back to the home page. */
const RETURN_KEY = "zehra:giris-donus";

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
  supabase.auth.onAuthStateChange((_event, session) => {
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

/** Who is signed in; not ready on the server and during hydration, the real answer right after. */
export function useAuth(): AuthState {
  return useSyncExternalStore(subscribe, () => state, () => PENDING);
}

/** Starts Google sign-in; resolves with a message for the visitor when it fails. */
export async function signInWithGoogle(returnTo: string): Promise<string | null> {
  try {
    window.sessionStorage.setItem(RETURN_KEY, returnTo);
  } catch {
    // Without storage the visitor lands on the home page after signing in.
  }
  const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
  if (result.redirected) return null;
  takeReturnPath();
  if (result.error) {
    console.error("google sign-in failed", result.error);
    return "Google ile giriş tamamlanamadı. Yeniden dene.";
  }
  return null;
}

/** The page sign-in was started from, once. */
export function takeReturnPath(): string | null {
  try {
    const path = window.sessionStorage.getItem(RETURN_KEY);
    window.sessionStorage.removeItem(RETURN_KEY);
    return path && path.startsWith("/") && !path.startsWith("//") ? path : null;
  } catch {
    return null;
  }
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
