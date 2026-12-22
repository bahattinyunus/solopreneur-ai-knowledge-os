import { describe, expect, it } from "vitest";
import { FACULTIES } from "@/data/catalog.generated";
import {
  activityWeeks, dayNumber, deptOfTheDay, deptProgress, doneThisWeek, facultyProgress, lessonCount, locateLesson,
  recentlyFinished, routeProgress, studyStreak, weekStart,
} from "@/lib/desk";
import {
  EMPTY_PROGRESS, GOAL_LIMIT, NOTE_LIMIT, exportProgress, importProgress, mergeProgress, setGoal, setNote, toggleDone,
  toggleSaved, type Progress,
} from "@/lib/progress";
import { readingStats } from "@/lib/reading";
import { stepTextSize } from "@/lib/reader-prefs";

const faculty = FACULTIES[0];
const dept = faculty?.depts[0];
const base = `${faculty?.slug}/${dept?.slug}`;
const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).getTime();

describe("saved lessons", () => {
  it("keeps a lesson for later and drops it on a second press", () => {
    const lesson = { title: "Sinyaller", context: "Elektrik" };
    const once = toggleSaved(EMPTY_PROGRESS, "a/b/02_x/ders.md", lesson, 7);
    expect(once.saved).toEqual({ "a/b/02_x/ders.md": { ...lesson, at: 7 } });
    expect(toggleSaved(once, "a/b/02_x/ders.md", lesson, 9).saved).toEqual({});
  });
});

describe("backup files", () => {
  it("restores exactly what was exported", () => {
    const progress: Progress = {
      done: { "a/b/00_x/d.md": 5 },
      last: { path: "a/b/00_x/d.md", title: "D", context: "B", at: 5 },
      saved: { "a/b/01_x/e.md": { title: "E", context: "B", at: 6 } },
      notes: { "a/b/00_x/d.md": { text: "Tekrar et", title: "D", context: "B", at: 7 } },
      goal: 4,
    };
    expect(importProgress(exportProgress(progress, 100))).toEqual(progress);
  });

  it("refuses a file that is not a UAOS backup", () => {
    expect(importProgress('{"done":{"a.md":1}}')).toBeNull();
    expect(importProgress("bu json değil")).toBeNull();
  });

  it("merges a backup without losing progress from either device", () => {
    const here: Progress = {
      done: { "x.md": 10, "y.md": 4 },
      last: { path: "x.md", title: "X", context: "C", at: 10 },
      saved: {},
      notes: { "x.md": { text: "eski", title: "X", context: "C", at: 5 } },
      goal: 0,
    };
    const there: Progress = {
      done: { "y.md": 8, "z.md": 2 },
      last: { path: "z.md", title: "Z", context: "C", at: 2 },
      saved: { "k.md": { title: "K", context: "C", at: 1 } },
      notes: { "x.md": { text: "yeni", title: "X", context: "C", at: 20 } },
      goal: 3,
    };
    expect(mergeProgress(here, there)).toEqual({
      done: { "x.md": 10, "y.md": 8, "z.md": 2 },
      last: { path: "x.md", title: "X", context: "C", at: 10 },
      saved: { "k.md": { title: "K", context: "C", at: 1 } },
      notes: { "x.md": { text: "yeni", title: "X", context: "C", at: 20 } },
      goal: 3,
    });
  });
});

describe("study desk", () => {
  it("places a lesson path in its faculty, department and tier", () => {
    const found = locateLesson(`${base}/02_Alan_Dersleri/ders.md`);
    expect(found?.dept.slug).toBe(dept?.slug);
    expect(found?.tier?.code).toBe("02");
    expect(locateLesson("olmayan_fakulte/bolum/00_x/d.md")).toBeUndefined();
  });

  it("counts finished lessons per department and faculty, most recent department first", () => {
    const other = faculty?.depts[1];
    let progress = toggleDone(EMPTY_PROGRESS, `${base}/00_a/d.md`, 1);
    progress = toggleDone(progress, `${base}/01_b/d.md`, 2);
    progress = toggleDone(progress, `${faculty?.slug}/${other?.slug}/00_a/d.md`, 9);
    progress = toggleDone(progress, "silinmis/bolum/00_a/d.md", 3);
    const depts = deptProgress(progress);
    expect(depts.map((d) => [d.dept.slug, d.done])).toEqual([[other?.slug, 1], [dept?.slug, 2]]);
    expect(depts[1]?.total).toBe(7);
    expect(facultyProgress(depts)).toEqual([
      { faculty, done: 3, total: faculty?.depts.reduce((n, d) => n + lessonCount(d), 0) },
    ]);
    expect(recentlyFinished(progress, 2).map((r) => r.at)).toEqual([9, 2]);
  });

  it("counts consecutive study days and lets yesterday keep the streak alive", () => {
    const done = { "a.md": at(2026, 3, 10), "b.md": at(2026, 3, 11, 23), "c.md": at(2026, 3, 12, 1), "d.md": at(2026, 3, 7) };
    const progress: Progress = { done, last: null, saved: {}, notes: {}, goal: 0 };
    expect(studyStreak(progress, at(2026, 3, 12, 20))).toBe(3);
    expect(studyStreak(progress, at(2026, 3, 13, 9))).toBe(3);
    expect(studyStreak(progress, at(2026, 3, 14, 9))).toBe(0);
    expect(studyStreak(EMPTY_PROGRESS, at(2026, 3, 14))).toBe(0);
  });
});

describe("reader", () => {
  it("estimates reading time from prose only, not from code or formulas", () => {
    const prose = Array.from({ length: 360 }, () => "kelime").join(" ");
    const source = `# Başlık\n\n${prose}\n\n\`\`\`python\n${"x = 1\n".repeat(500)}\`\`\`\n\n$$\nE = mc^2\n$$`;
    expect(readingStats(source)).toEqual({ words: 361, minutes: 2 });
    expect(readingStats("")).toEqual({ words: 0, minutes: 0 });
  });

  it("steps the text size within its limits", () => {
    expect(stepTextSize("normal", 1)).toBe("buyuk");
    expect(stepTextSize("cok-buyuk", 1)).toBe("cok-buyuk");
    expect(stepTextSize("normal", -1)).toBe("normal");
  });
});

describe("lesson notes and weekly goal", () => {
  const lesson = { title: "Sinyaller", context: "Elektrik" };

  it("keeps a trimmed note and removes it when the text is emptied", () => {
    const noted = setNote(EMPTY_PROGRESS, "a.md", "  Fourier'yi tekrar et  ", lesson, 3);
    expect(noted.notes).toEqual({ "a.md": { ...lesson, text: "Fourier'yi tekrar et", at: 3 } });
    expect(setNote(noted, "a.md", "   ", lesson, 4).notes).toEqual({});
  });

  it("cuts a note at the length limit", () => {
    const long = "x".repeat(NOTE_LIMIT + 50);
    expect(setNote(EMPTY_PROGRESS, "a.md", long, lesson, 1).notes["a.md"]?.text.length).toBe(NOTE_LIMIT);
  });

  it("keeps the weekly goal between zero and the limit", () => {
    expect(setGoal(EMPTY_PROGRESS, 5).goal).toBe(5);
    expect(setGoal(EMPTY_PROGRESS, -3).goal).toBe(0);
    expect(setGoal(EMPTY_PROGRESS, 999).goal).toBe(GOAL_LIMIT);
    expect(setGoal(EMPTY_PROGRESS, Number.NaN).goal).toBe(0);
  });
});

describe("weekly activity", () => {
  // 11 March 2026 is a Wednesday; its week starts on Monday 9 March.
  const now = at(2026, 3, 11, 15);
  const progress: Progress = {
    ...EMPTY_PROGRESS,
    done: { "a.md": at(2026, 3, 9, 0), "b.md": at(2026, 3, 11, 9), "c.md": at(2026, 3, 8, 23), "d.md": at(2026, 3, 11, 10) },
  };

  it("starts the week on Monday", () => {
    expect(weekStart(dayNumber(now))).toBe(dayNumber(at(2026, 3, 9)));
    expect(weekStart(dayNumber(at(2026, 3, 15)))).toBe(dayNumber(at(2026, 3, 9)));
  });

  it("counts only the lessons finished since Monday", () => {
    expect(doneThisWeek(progress, now)).toBe(3);
  });

  it("lays finished lessons out as Monday-first weeks ending with the current week", () => {
    const weeks = activityWeeks(progress, now, 2);
    expect(weeks.map((w) => w.map((d) => d.count))).toEqual([
      [0, 0, 0, 0, 0, 0, 1],
      [1, 0, 2, 0, 0, 0, 0],
    ]);
    expect(weeks[1]?.map((d) => d.future)).toEqual([false, false, false, true, true, true, true]);
  });
});

describe("learning routes and daily suggestion", () => {
  it("adds up finished lessons over the stops of a route", () => {
    const other = faculty?.depts[1];
    let progress = toggleDone(EMPTY_PROGRESS, `${base}/00_a/d.md`, 1);
    progress = toggleDone(progress, `${base}/01_b/d.md`, 2);
    const stops = [
      { faculty: faculty?.slug ?? "", dept: dept?.slug ?? "" },
      { faculty: faculty?.slug ?? "", dept: other?.slug ?? "" },
      { faculty: "olmayan", dept: "bolum" },
    ];
    const result = routeProgress(stops, progress);
    expect(result.stops.map((s) => s.done)).toEqual([2, 0]);
    expect(result.done).toBe(2);
    expect(result.total).toBe(14);
  });

  it("suggests the same department all day and a valid one every day", () => {
    const entries = ["a", "b", "c", "d", "e"];
    expect(deptOfTheDay(entries, at(2026, 3, 11, 1))).toBe(deptOfTheDay(entries, at(2026, 3, 11, 23)));
    for (let d = 1; d <= 28; d++) expect(entries).toContain(deptOfTheDay(entries, at(2026, 2, d)));
    expect(deptOfTheDay([], at(2026, 3, 11))).toBeUndefined();
  });
});
