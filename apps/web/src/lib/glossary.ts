import type { Faculty } from "@/data/catalog.generated";
import type { FacultyAtlas } from "@/lib/atlas";
import { compareTr, fold } from "@/lib/catalog";

export type GlossaryUse = { faculty: string; dept: string; name: string };
export type GlossaryEntry = {
  file: string;
  title: string;
  summary: string;
  page: string;
  letter: string;
  uses: GlossaryUse[];
};
const LETTERS = "ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ";
export const RESULT_LIMIT = 120;
export function glossaryLetter(title: string): string {
  const first = title.trim().charAt(0).toLocaleUpperCase("tr");
  return first && LETTERS.includes(first) ? first : "#";
}
/** One defined concept per illustration file, with every department that teaches it. */
export function buildGlossary(
  faculties: Faculty[],
  atlases: Record<string, FacultyAtlas | null | undefined>,
): GlossaryEntry[] {
  const byFile = new Map<string, GlossaryEntry>();
  for (const faculty of faculties) {
    for (const dept of faculty.depts) {
      for (const item of atlases[faculty.slug]?.[dept.slug] ?? []) {
        if (!item.summary) continue;
        let entry = byFile.get(item.file);
        if (!entry) {
          entry = {
            file: item.file,
            title: item.title,
            summary: item.summary,
            page: item.page,
            letter: glossaryLetter(item.title),
            uses: [],
          };
          byFile.set(item.file, entry);
        }
        if (!entry.uses.some((u) => u.faculty === faculty.slug && u.dept === dept.slug))
          entry.uses.push({ faculty: faculty.slug, dept: dept.slug, name: dept.name });
      }
    }
  }
  return [...byFile.values()].sort((a, b) => compareTr(a.title, b.title));
}
export function glossaryLetters(entries: GlossaryEntry[]): string[] {
  const present = new Set(entries.map((e) => e.letter));
  return [...LETTERS].filter((l) => present.has(l)).concat(present.has("#") ? ["#"] : []);
}
/** Search spans all letters and matches every word in the name or a teaching department. */
export function filterGlossary(
  entries: GlossaryEntry[],
  letter: string,
  query: string,
): GlossaryEntry[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return entries.filter((e) => e.letter === letter);
  return entries.filter((e) => {
    const text = fold(`${e.title} ${e.uses.map((u) => u.name).join(" ")}`);
    return terms.every((t) => text.includes(t));
  });
}
