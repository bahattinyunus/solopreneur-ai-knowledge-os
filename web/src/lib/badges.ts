import { dayNumber, deptProgress } from "@/lib/desk";
import type { Progress } from "@/lib/progress";
import type { Review } from "@/lib/review";

export type Badge = { id: string; title: string; text: string; value: number; target: number; earned: boolean };

/** The longest run of consecutive days with at least one finished lesson. */
export function longestStreak(progress: Progress): number {
  const days = [...new Set(Object.values(progress.done).map(dayNumber))].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let previous: number | undefined;
  for (const day of days) {
    run = previous !== undefined && day === previous + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return best;
}

/** Study milestones and how far the visitor is toward each; a value never exceeds its target. */
export function studyBadges(progress: Progress, review: Review): Badge[] {
  const depts = deptProgress(progress);
  const lessons = depts.reduce((n, d) => n + d.done, 0);
  const finishedDepts = depts.filter((d) => d.total > 0 && d.done >= d.total).length;
  const notes = Object.keys(progress.notes).length;
  const cards = Object.keys(review).length;
  const rows: Omit<Badge, "earned">[] = [
    { id: "ilk-adim", title: "İlk adım", text: "İlk dersini tamamla.", value: lessons, target: 1 },
    { id: "on-ders", title: "Yola koyulan", text: "10 ders tamamla.", value: lessons, target: 10 },
    { id: "elli-ders", title: "Kararlı öğrenci", text: "50 ders tamamla.", value: lessons, target: 50 },
    { id: "yuz-ders", title: "Yüz ders", text: "100 ders tamamla.", value: lessons, target: 100 },
    { id: "seri-7", title: "Bir hafta aralıksız", text: "7 gün üst üste ders bitir.", value: longestStreak(progress), target: 7 },
    { id: "bolum", title: "Bölüm bitiren", text: "Bir bölümün bütün derslerini tamamla.", value: finishedDepts, target: 1 },
    { id: "iki-kanat", title: "İki kanat", text: "İki ayrı bölümde ders tamamla.", value: depts.length, target: 2 },
    { id: "kart-50", title: "Kavram ustası", text: "50 kavram kartı yanıtla.", value: cards, target: 50 },
    { id: "not-5", title: "Not tutan", text: "5 derse not yaz.", value: notes, target: 5 },
  ];
  return rows.map((b) => ({ ...b, value: Math.min(b.value, b.target), earned: b.value >= b.target }));
}
