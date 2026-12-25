import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { removeAccountData } from "@/lib/account-store.server";

/** Removes everything the signed-in visitor stored in their account: progress, cards, assistant chat and profile text. */
export const deleteAccountData = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => removeAccountData(context.supabase, context.userId));
