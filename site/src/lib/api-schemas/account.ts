import { z } from "zod/v4";

/** Schemas of the account operations the github.io copy and the mobile app call. */
export const StudyStateBody = z.object({ progress: z.unknown(), review: z.unknown() });

export const SavedStudyState = z.object({ progress: z.unknown(), review: z.unknown(), updatedAt: z.number() });

export const AccountProfile = z.object({
  username: z.string().trim().max(30),
  displayName: z.string().trim().max(80),
  bio: z.string().trim().max(500),
});
