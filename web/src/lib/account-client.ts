import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { ACCOUNT_AUTH_URL, ACCOUNT_PUBLIC_KEY } from "@/lib/account-config";

let client: SupabaseClient | undefined;

/** Keeps the visitor's session in this browser and renews it; used for sign-in state only, never to read data. */
export function accountClient(): SupabaseClient {
  client ??= createClient(ACCOUNT_AUTH_URL, ACCOUNT_PUBLIC_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: "zehra-hesap" },
  });
  return client;
}
