import { describe, expect, it } from "vitest";
import { profileSchema } from "@/lib/profile";
const base = { username: "", displayName: "", bio: "" };
describe("editable profile", () => {
  it("trims entered profile fields", () => { expect(profileSchema.parse({ username: " bahattin ", displayName: " Bahattin ", bio: " Merhaba " })).toEqual({ username: "bahattin", displayName: "Bahattin", bio: "Merhaba" }); });
  it("limits the handle to 30 characters", () => { expect(profileSchema.safeParse({ ...base, username: "a".repeat(30) }).success).toBe(true); expect(profileSchema.safeParse({ ...base, username: "a".repeat(31) }).success).toBe(false); });
  it("limits the name to 80 characters", () => { expect(profileSchema.safeParse({ ...base, displayName: "a".repeat(80) }).success).toBe(true); expect(profileSchema.safeParse({ ...base, displayName: "a".repeat(81) }).success).toBe(false); });
  it("limits the bio to 500 characters", () => { expect(profileSchema.safeParse({ ...base, bio: "a".repeat(500) }).success).toBe(true); expect(profileSchema.safeParse({ ...base, bio: "a".repeat(501) }).success).toBe(false); });
});
