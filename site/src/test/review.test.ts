import { describe, expect, it } from "vitest";
import {
  EMPTY_REVIEW,
  MAX_BOX,
  advanceQueue,
  answerCard,
  daysUntil,
  isDue,
  nextDueAt,
  normalizeReview,
  reviewStats,
  sessionCards,
  type Review,
} from "@/lib/review";
const DAY = 24 * 60 * 60 * 1000;
const now = new Date(2026, 11, 23, 12).getTime();
describe("concept answers", () => {
  it("asks a new known card again after one day", () => {
    const r = answerCard(EMPTY_REVIEW, "a", true, now);
    expect(r["a"]).toEqual({ box: 1, due: now + DAY });
    expect(isDue(r, "a", now)).toBe(false);
    expect(isDue(r, "a", now + DAY)).toBe(true);
  });
  it("spaces right answers by 1, 3, 7, 14, 30 days and caps at box 5", () => {
    let r: Review = {};
    const waits: number[] = [];
    for (let i = 0; i < 6; i++) {
      r = answerCard(r, "a", true, now);
      waits.push(((r["a"]?.due ?? 0) - now) / DAY);
    }
    expect(waits).toEqual([1, 3, 7, 14, 30, 30]);
    expect(r["a"]?.box).toBe(MAX_BOX);
  });
  it("returns a wrong answer to box 1 due now", () => {
    const r = answerCard({ a: { box: 4, due: now + DAY } }, "a", false, now);
    expect(r["a"]).toEqual({ box: 1, due: now });
    expect(isDue(r, "a", now)).toBe(true);
  });
});
describe("sessions", () => {
  const review: Review = {
    a: { box: 2, due: now - DAY },
    b: { box: 1, due: now - 3 * DAY },
    c: { box: 3, due: now + 2 * DAY },
    d: { box: MAX_BOX, due: now + 20 * DAY },
  };
  const ids = ["new1", "a", "b", "c", "d", "new2"];
  it("asks oldest overdue then new cards", () => {
    expect(sessionCards(ids, review, now)).toEqual(["b", "a", "new1", "new2"]);
  });
  it("caps a session at ten", () => {
    expect(
      sessionCards(
        Array.from({ length: 20 }, (_, i) => String(i)),
        {},
        now,
      ),
    ).toHaveLength(10);
  });
  it("returns a missed card to the end of the session", () => {
    expect(advanceQueue(["a", "b"], false)).toEqual(["b", "a"]);
    expect(advanceQueue(["a", "b"], true)).toEqual(["b"]);
  });
  it("counts new, overdue, waiting and mastered", () => {
    expect(reviewStats(ids, review, now)).toEqual({ fresh: 2, due: 2, waiting: 2, mastered: 1 });
  });
  it("tells when next card is due", () => {
    expect(nextDueAt(ids, review, now)).toBe(now + 2 * DAY);
    expect(daysUntil(now + 2 * DAY, now)).toBe(2);
    expect(nextDueAt(["new1"], review, now)).toBeUndefined();
  });
});
describe("stored answers", () => {
  it("drops invalid states and clamps box", () => {
    expect(normalizeReview({ a: { box: 9, due: 5 }, b: "x", c: { box: 1 }, d: null })).toEqual({
      a: { box: 5, due: 5 },
    });
    expect(normalizeReview("bad")).toEqual({});
  });
});
