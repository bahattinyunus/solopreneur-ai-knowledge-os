import { describe, expect, it } from "vitest";
import { longestStreak, studyBadges } from "@/lib/badges";
import { EMPTY_PROGRESS, type Progress } from "@/lib/progress";

const DAY = 86_400_000;
const at = (day: number) => day * DAY + 12 * 3_600_000;

function withDone(days: number[]): Progress {
  return { ...EMPTY_PROGRESS, done: Object.fromEntries(days.map((d, i) => [`x/y/${i}.md`, at(d)])) };
}

describe("study badges", () => {
  it("counts the longest run of consecutive days, not the total", () => {
    expect(longestStreak(withDone([10, 11, 12, 20, 21]))).toBe(3);
    expect(longestStreak(withDone([10, 10, 10]))).toBe(1);
    expect(longestStreak(EMPTY_PROGRESS)).toBe(0);
  });

  it("earns nothing with no activity", () => {
    expect(studyBadges(EMPTY_PROGRESS, {}).filter((b) => b.earned)).toEqual([]);
  });

  it("earns the week badge after 7 days in a row and caps the shown value at the target", () => {
    const week = studyBadges(withDone([1, 2, 3, 4, 5, 6, 7, 8, 9]), {}).find((b) => b.id === "seri-7");
    expect(week).toMatchObject({ earned: true, value: 7, target: 7 });
    expect(studyBadges(withDone([1, 2, 3, 4, 5, 6]), {}).find((b) => b.id === "seri-7")?.earned).toBe(false);
  });

  it("earns the card badge at 50 answered cards", () => {
    const review = Object.fromEntries(Array.from({ length: 50 }, (_, i) => [`k${i}`, { box: 1, due: 0 }]));
    expect(studyBadges(EMPTY_PROGRESS, review as never).find((b) => b.id === "kart-50")?.earned).toBe(true);
  });
});
