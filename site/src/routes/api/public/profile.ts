import { createFileRoute } from "@tanstack/react-router";

import { readProfile, writeProfile } from "@/lib/account-store.server";
import { AccountProfile } from "@/lib/api-schemas/account";
import { apiGet, apiHandlers, apiPut } from "@/lib/api-route";

export const Route = createFileRoute("/api/public/profile")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getProfile",
        summary: "The signed-in caller's own profile text.",
        output: AccountProfile,
        handler: async ({ supabase, userId }) => readProfile(supabase, userId),
      }),
      apiPut({
        name: "saveProfile",
        summary: "Saves the signed-in caller's own profile text.",
        input: AccountProfile,
        output: AccountProfile,
        handler: async ({ input, supabase, userId }) => writeProfile(supabase, userId, input),
      }),
    ),
  },
});
