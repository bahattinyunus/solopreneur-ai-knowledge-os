import { FACULTIES, type Dept, type Faculty } from "@/data/catalog.generated";
import { TIERS, type Tier } from "@/lib/catalog";
import type { Progress } from "@/lib/progress";

export type DeptProgress = { faculty: Faculty; dept: Dept; done: number; total: number; lastAt: number };
export type FacultyProgress = { faculty: Faculty; done: number; total: number };
export type FinishedLesson = { path: string; at: number; faculty: Faculty; dept: Dept; tier: Tier | undefined };

const DAY = 24 * 60 * 60 * 1000;

/** Lessons a department lists: one per tier, a research monograph standing in for a tier where there is one. */
export function lessonCount(dept: Dept): number {
  return Math.min(TIERS.length, dept.modules + dept.monographs);
}

/** The faculty, department and tier a lesson path belongs to, when it is still in the catalogue. */
export function locateLesson(path: string, faculties: Faculty[] = FACULTIES) {
  const [facultySlug, deptSlug, tierDir] = path.split("/");
  const faculty = faculties.find((f) => f.slug === facultySlug);
  const dept = faculty?.depts.find((d) => d.slug === deptSlug);
  if (!faculty || !dept) return undefined;
  const code = /^(\d{2})_/.exec(tierDir ?? "")?.[1];
  return { faculty, dept, tier: TIERS.find((t) => t.code === code) };
}

/** Departments with at least one finished lesson, the most recently studied first. */
export function deptProgress(progress: Progress, faculties: Faculty[] = FACULTIES): DeptProgress[] {
  const byDept = new Map<string, DeptProgress>();
  for (const [path, at] of Object.entries(progress.done)) {
    const found = locateLesson(path, faculties);
    if (!found) continue;
    const key = `${found.faculty.slug}/${found.dept.slug}`;
    const entry = byDept.get(key) ?? { faculty: found.faculty, dept: found.dept, done: 0, total: lessonCount(found.dept), lastAt: 0 };
    entry.done += 1;
    entry.lastAt = Math.max(entry.lastAt, at);
    byDept.set(key, entry);
  }
  return [...byDept.values()]
    .map((e) => ({ ...e, done: Math.min(e.done, e.total) }))
    .sort((a, b) => b.lastAt - a.lastAt);
}

/** Finished lessons per faculty, the busiest first; faculties with nothing finished are left out. */
export function facultyProgress(depts: DeptProgress[]): FacultyProgress[] {
  const byFaculty = new Map<string, FacultyProgress>();
  for (const d of depts) {
    const entry =
      byFaculty.get(d.faculty.slug) ??
      { faculty: d.faculty, done: 0, total: d.faculty.depts.reduce((n, x) => n + lessonCount(x), 0) };
    entry.done += d.done;
    byFaculty.set(d.faculty.slug, entry);
  }
  return [...byFaculty.values()].sort((a, b) => b.done - a.done);
}

/** The lessons finished most recently, newest first. */
export function recentlyFinished(progress: Progress, limit: number, faculties: Faculty[] = FACULTIES): FinishedLesson[] {
  return Object.entries(progress.done)
    .sort((a, b) => b[1] - a[1])
    .flatMap(([path, at]) => {
      const found = locateLesson(path, faculties);
      return found ? [{ path, at, ...found }] : [];
    })
    .slice(0, limit);
}

/** The visitor's local calendar day a moment falls on, as a day number. */
function dayNumber(at: number): number {
  const d = new Date(at);
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
}

/**
 * Days in a row with at least one finished lesson, counting back from today.
 * A streak is still alive when the last lesson was finished yesterday.
 */
export function studyStreak(progress: Progress, now: number): number {
  const days = new Set(Object.values(progress.done).map(dayNumber));
  const today = dayNumber(now);
  let day = days.has(today) ? today : today - 1;
  let streak = 0;
  while (days.has(day)) {
    streak += 1;
    day -= 1;
  }
  return streak;
}
