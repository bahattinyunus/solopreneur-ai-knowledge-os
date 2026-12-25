import { describe, expect, it } from "vitest";
import { EMPTY_PROGRESS } from "@/lib/progress";
import { mergeReview } from "@/lib/review";
import { reconcile, type StudyState } from "@/lib/study-sync";

const study = (done: string[], cards: Record<string, { box: number; due: number }> = {}): StudyState => ({
  progress: { ...EMPTY_PROGRESS, done: Object.fromEntries(done.map((p, i) => [p, i + 1])) },
  review: cards,
});

describe("account sync", () => {
  it("adds progress made without an account to the account on first sign-in", () => {
    const result = reconcile(study(["a"]), study(["b"]), { owner: null, dirty: false }, "u1");
    expect(Object.keys(result.state.progress.done).sort()).toEqual(["a", "b"]);
    expect(result.push).toBe(true);
  });

  it("saves the device's progress when the account is empty", () => {
    const result = reconcile(study(["a"]), null, { owner: null, dirty: false }, "u1");
    expect(result).toEqual({ state: study(["a"]), push: true });
  });

  it("never mixes another account's progress into the signed-in account", () => {
    const result = reconcile(study(["someone-else"]), study(["mine"]), { owner: "u2", dirty: true }, "u1");
    expect(result).toEqual({ state: study(["mine"]), push: false });
    expect(reconcile(study(["someone-else"]), null, { owner: "u2", dirty: false }, "u1").state.progress.done).toEqual({});
  });

  it("takes the account's copy on a device with nothing unsaved, so removals made elsewhere arrive", () => {
    const result = reconcile(study(["a", "b"]), study(["a"]), { owner: "u1", dirty: false }, "u1");
    expect(result).toEqual({ state: study(["a"]), push: false });
  });

  it("combines both copies when the device has unsaved changes", () => {
    const result = reconcile(study(["a", "c"]), study(["a", "b"]), { owner: "u1", dirty: true }, "u1");
    expect(Object.keys(result.state.progress.done).sort()).toEqual(["a", "b", "c"]);
    expect(result.push).toBe(true);
  });

  it("keeps the more recent answer of a card answered on two devices", () => {
    expect(mergeReview({ x: { box: 1, due: 10 }, y: { box: 3, due: 50 } }, { x: { box: 2, due: 30 }, y: { box: 1, due: 5 } })).toEqual({
      x: { box: 2, due: 30 },
      y: { box: 3, due: 50 },
    });
  });
});
