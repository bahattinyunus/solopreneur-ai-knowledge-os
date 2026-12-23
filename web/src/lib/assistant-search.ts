import { FACULTIES, MONOGRAPHS } from "@/data/catalog.generated";
import { fold } from "@/lib/catalog";
import { loadFacultyAtlas } from "@/lib/atlas";
import { loadFacultyResearch } from "@/lib/research";

/** What the assistant can look a department up by. */
export type CatalogEntry = {
  faculty: string;
  facultyTitle: string;
  dept: string;
  name: string;
  /** Concepts the department's lessons illustrate and its research digest follows. */
  concepts: string[];
  monographs: { title: string; path: string }[];
};

export type CatalogHit = CatalogEntry & { score: number; matched: string[] };

const STOP_WORDS = new Set([
  "ve", "ile", "icin", "bir", "bu", "su", "ne", "nedir", "nasil", "neden", "hangi", "hakkinda", "ders", "dersi",
  "dersleri", "bolum", "bolumu", "konu", "konusu", "konusunda", "ogrenmek", "istiyorum", "the", "and", "for", "what", "how",
]);

/** The words of a question worth matching: folded, without filler words. */
export function queryTerms(query: string): string[] {
  const words = fold(query).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  return [...new Set(words)];
}

/** True when the text holds the word, or its stem once a Turkish suffix of up to two letters is dropped. */
function holds(text: string, term: string): boolean {
  if (text.includes(term)) return true;
  return term.length >= 6 && text.includes(term.slice(0, -2));
}

/**
 * Departments that fit a question, best first. A word found in the department's name counts most,
 * then its concepts and monographs, then its faculty.
 */
export function searchCatalog(entries: CatalogEntry[], query: string, limit = 8): CatalogHit[] {
  const terms = queryTerms(query);
  if (terms.length === 0) return [];
  const hits: CatalogHit[] = [];
  for (const entry of entries) {
    const name = fold(entry.name);
    const faculty = fold(entry.facultyTitle);
    const matched = new Set<string>();
    let score = 0;
    for (const term of terms) {
      if (holds(name, term)) score += 5;
      else if (holds(faculty, term)) score += 1;
      for (const concept of entry.concepts) {
        if (holds(fold(concept), term)) {
          score += 3;
          matched.add(concept);
        }
      }
      for (const monograph of entry.monographs) {
        if (holds(fold(monograph.title), term)) {
          score += 3;
          matched.add(monograph.title);
        }
      }
    }
    if (score > 0) hits.push({ ...entry, score, matched: [...matched].slice(0, 6) });
  }
  return hits.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "tr")).slice(0, limit);
}

/** Reads every department with its concepts out of the generated catalogue, atlas and research files. */
export async function buildCatalogIndex(): Promise<CatalogEntry[]> {
  const entries: CatalogEntry[] = [];
  for (const faculty of FACULTIES) {
    const [atlas, research] = await Promise.all([loadFacultyAtlas(faculty.slug), loadFacultyResearch(faculty.slug)]);
    for (const dept of faculty.depts) {
      const concepts = new Set<string>();
      for (const item of atlas?.[dept.slug] ?? []) concepts.add(item.title);
      const digest = research?.[dept.slug];
      if (digest) {
        concepts.add(digest.anchor);
        for (const p of digest.pulse) {
          concepts.add(p.title);
          concepts.add(p.en);
        }
      }
      entries.push({
        faculty: faculty.slug,
        facultyTitle: faculty.title,
        dept: dept.slug,
        name: dept.name,
        concepts: [...concepts].filter(Boolean),
        monographs: MONOGRAPHS.filter((m) => m.faculty === faculty.slug && m.dept === dept.slug).map((m) => ({
          title: `${m.title} (${m.focus})`,
          path: m.path,
        })),
      });
    }
  }
  return entries;
}
