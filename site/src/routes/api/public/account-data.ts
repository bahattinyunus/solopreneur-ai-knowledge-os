import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { removeAccountData } from "@/lib/account-store.server";
import { apiDelete, apiHandlers } from "@/lib/api-route";

export const Route = createFileRoute("/api/public/account-data")({
  server: {
    handlers: apiHandlers(
      apiDelete({
        name: "deleteAccountData",
        summary: "Removes everything the signed-in caller's account stores.",
        output: z.object({ ok: z.boolean() }),
        handler: async ({ supabase, userId }) => removeAccountData(supabase, userId),
      }),
    ),
  },
});
