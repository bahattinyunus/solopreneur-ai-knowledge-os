import { z } from "zod";
import { normalizeProgress } from "@/lib/progress";
import { normalizeReview } from "@/lib/review";

/** Largest study record one account may store, as JSON text. */
const MAX_BYTES = 1_500_000;

/** What a device sends to keep in the account: cleaned to the known shape, refused when it is too large. */
export const studyStateSchema = z.object({ progress: z.unknown(), review: z.unknown() }).transform((value, ctx) => {
  const state = { progress: normalizeProgress(value.progress), review: normalizeReview(value.review) };
  if (JSON.stringify(state).length > MAX_BYTES) {
    ctx.addIssue({ code: "custom", message: "Study state is too large" });
    return z.NEVER;
  }
  return state;
});
export type StudyStateInput = z.output<typeof studyStateSchema>;
