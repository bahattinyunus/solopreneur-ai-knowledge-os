import { EMPTY_PROGRESS, mergeProgress, type Progress } from "@/lib/progress";
import { EMPTY_REVIEW, mergeReview, type Review } from "@/lib/review";

/** Everything a visitor's study leaves behind: reading progress and concept-card answers. */
export type StudyState = { progress: Progress; review: Review };
export const EMPTY_STUDY: StudyState = { progress: EMPTY_PROGRESS, review: EMPTY_REVIEW };

/** What this device knows about its copy: whose account it belongs to and whether it has unsaved changes. */
export type SyncMeta = { owner: string | null; dirty: boolean };

/**
 * Decides what a device shows right after sign-in or a page load, and whether the account must be updated.
 * - A device used without an account adds its progress to the account.
 * - A device that held another account's copy shows only the signed-in account's copy.
 * - A device already tied to this account takes the account's copy, so removals made elsewhere arrive;
 *   only when it has changes that were never saved are the two combined.
 */
export function reconcile(local: StudyState, remote: StudyState | null, meta: SyncMeta, userId: string): { state: StudyState; push: boolean } {
  if (meta.owner !== null && meta.owner !== userId) return { state: remote ?? EMPTY_STUDY, push: false };
  if (meta.owner === userId && !meta.dirty) return remote ? { state: remote, push: false } : { state: local, push: true };
  if (!remote) return { state: local, push: true };
  return {
    state: { progress: mergeProgress(remote.progress, local.progress), review: mergeReview(remote.review, local.review) },
    push: true,
  };
}
