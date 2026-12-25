import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { readStudyState, writeStudyState } from "@/lib/account-store.server";
import { SavedStudyState, StudyStateBody } from "@/lib/api-schemas/account";
import { apiError, apiGet, apiHandlers, apiPut } from "@/lib/api-route";
import { studyStateSchema } from "@/lib/study-state";

export const Route = createFileRoute("/api/public/study-state")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getStudyState",
        summary: "The signed-in caller's saved progress; state is null when nothing was saved yet.",
        output: z.object({ state: SavedStudyState.nullable() }),
        handler: async ({ supabase, userId }) => ({ state: await readStudyState(supabase, userId) }),
      }),
      apiPut({
        name: "saveStudyState",
        summary: "Replaces the signed-in caller's saved progress.",
        input: StudyStateBody,
        output: z.object({ updatedAt: z.number() }),
        handler: async ({ input, supabase, userId }) => {
          const state = studyStateSchema.safeParse(input);
          if (!state.success) throw apiError(413, "Study state is too large");
          return writeStudyState(supabase, userId, state.data);
        },
      }),
    ),
  },
});
