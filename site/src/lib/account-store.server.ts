import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/integrations/supabase/types";
import type { Profile } from "@/lib/profile";
import { normalizeProgress } from "@/lib/progress";
import { normalizeReview } from "@/lib/review";
import type { StudyStateInput } from "@/lib/study-state";

/**
 * What one account stores, read and written as the caller so row-level security applies. Shared by the site's
 * server functions and by the operations the github.io copy and the phone call.
 */
type Db = SupabaseClient<Database>;

/** The account's saved progress, or null when nothing was saved yet. */
export async function readStudyState(db: Db, userId: string) {
  const { data, error } = await db.from("study_states").select("progress, review, updated_at").eq("user_id", userId).maybeSingle();
  if (error) {
    console.error("study state read failed", error);
    throw new Error("İlerleme okunamadı.");
  }
  if (!data) return null;
  return {
    progress: normalizeProgress(data.progress),
    review: normalizeReview(data.review),
    updatedAt: Date.parse(data.updated_at) || 0,
  };
}

/** Replaces the account's saved progress with what the device holds now. */
export async function writeStudyState(db: Db, userId: string, state: StudyStateInput) {
  const updatedAt = new Date();
  const { error } = await db.from("study_states").upsert({
    user_id: userId,
    progress: state.progress as unknown as Exclude<Json, null>,
    review: state.review as unknown as Exclude<Json, null>,
    updated_at: updatedAt.toISOString(),
  });
  if (error) {
    console.error("study state save failed", error);
    throw new Error("İlerleme kaydedilemedi.");
  }
  return { updatedAt: updatedAt.getTime() };
}

export async function readProfile(db: Db, userId: string): Promise<Profile> {
  const { data, error } = await db.from("profiles").select("username, display_name, bio").eq("id", userId).maybeSingle();
  if (error) {
    console.error("profile read failed", error);
    throw new Error("Profilin okunamadı.");
  }
  return data ? { username: data.username, displayName: data.display_name, bio: data.bio } : { username: "", displayName: "", bio: "" };
}

export async function writeProfile(db: Db, userId: string, profile: Profile): Promise<Profile> {
  const { error } = await db.from("profiles").upsert({
    id: userId,
    username: profile.username,
    display_name: profile.displayName,
    bio: profile.bio,
    updated_at: new Date().toISOString(),
  });
  if (error) {
    console.error("profile save failed", error);
    throw new Error("Profilin kaydedilemedi.");
  }
  return profile;
}

/** Removes everything the account stores: progress, cards, assistant chat and profile text. */
export async function removeAccountData(db: Db, userId: string) {
  const results = await Promise.all([
    db.from("study_states").delete().eq("user_id", userId),
    db.from("assistant_messages").delete().eq("user_id", userId),
    db.from("profiles").update({ username: "", display_name: "", bio: "", updated_at: new Date().toISOString() }).eq("id", userId),
  ]);
  const failed = results.find((r) => r.error);
  if (failed) {
    console.error("account data delete failed", failed.error);
    throw new Error("Hesap verilerin silinemedi.");
  }
  return { ok: true };
}
