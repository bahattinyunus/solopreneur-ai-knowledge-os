import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { readStudyState, writeStudyState } from "@/lib/account-store.server";
import { studyStateSchema } from "@/lib/study-state";

/** The signed-in visitor's progress kept in their account, or null when nothing was saved yet. */
export const getStudyState = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => readStudyState(context.supabase, context.userId));

/** Replaces the signed-in visitor's saved progress with what their device holds now. */
export const saveStudyState = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => studyStateSchema.parse(data))
  .handler(async ({ data, context }) => writeStudyState(context.supabase, context.userId, data));
