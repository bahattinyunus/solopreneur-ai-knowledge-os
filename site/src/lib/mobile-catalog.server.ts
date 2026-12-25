import type { Dept, Faculty } from "@/data/catalog.generated";
import { FACULTIES } from "@/data/catalog.generated";
import {
  TIERS,
  cleanLessonTitle,
  deptImageSources,
  facultyTotals,
  fold,
  loadFacultyModules,
  modulePath,
} from "@/lib/catalog";

/** Catalogue rows in the shape the mobile app's operations return. */
export function facultySummary(f: Faculty) {
  const totals = facultyTotals(f);
  return { slug: f.slug, title: f.title, summary: f.summary, departments: totals.departments, lessons: totals.modules };
}

export function departmentSummary(f: Faculty, d: Dept) {
  return {
    faculty: f.slug,
    facultyTitle: f.title,
    slug: d.slug,
    name: d.name,
    lessons: d.modules,
    image: deptImageSources(d)[0] ?? null,
  };
}

export function searchDepartments(query: string, limit: number) {
  const q = fold(query.trim());
  if (!q) return [];
  const out: ReturnType<typeof departmentSummary>[] = [];
  for (const f of FACULTIES) {
    for (const d of f.depts) {
      if (fold(d.name).includes(q)) out.push(departmentSummary(f, d));
      if (out.length >= limit) return out;
    }
  }
  return out;
}

export async function departmentLessons(faculty: string, dept: string) {
  const modules = (await loadFacultyModules(faculty))?.[dept] ?? [];
  return modules.map((m) => {
    const code = m[0].slice(0, 2);
    return {
      path: modulePath(faculty, dept, m),
      title: cleanLessonTitle(m[2]),
      tier: code,
      tierLabel: TIERS.find((t) => t.code === code)?.label ?? m[0].replace(/_/g, " "),
    };
  });
}
