import type { Dept, Faculty } from "@/data/catalog.generated";

/** One much-cited recent work in a department's field. */
export type ResearchWork = {
  title: string;
  year: number;
  cited: number;
  /** DOI without the https://doi.org/ prefix. */
  doi: string;
  venue: string;
  authors: string;
  open: boolean;
};

/** How many indexed works one of the department's core concepts has. */
export type ResearchPulse = { title: string; en: string; works: number };

export type DeptResearch = {
  /** The concept the list was compiled for. */
  anchor: string;
  /** Its OpenAlex id. */
  concept: string;
  pulse: ResearchPulse[];
  works: ResearchWork[];
};

type WorkRow = [string, number, number, string, string, string, number];
type PulseRow = [string, string, number];
type FacultyResearchFile = Record<string, { a: string; c: string; p: PulseRow[]; w: WorkRow[] }>;
export type FacultyResearch = Record<string, DeptResearch>;

const loaders = import.meta.glob<{ default: FacultyResearchFile }>("../data/research/*.json");

export async function loadFacultyResearch(slug: string): Promise<FacultyResearch | null> {
  const load = loaders[`../data/research/${slug}.json`];
  if (!load) return null;
  const file = (await load()).default;
  const out: FacultyResearch = {};
  for (const [dept, entry] of Object.entries(file)) {
    out[dept] = {
      anchor: entry.a,
      concept: entry.c,
      pulse: entry.p.map(([title, en, works]) => ({ title, en, works })),
      works: entry.w.map(([title, year, cited, doi, venue, authors, open]) => ({
        title, year, cited, doi, venue, authors, open: open === 1,
      })),
    };
  }
  return out;
}

export const doiUrl = (doi: string) => `https://doi.org/${doi}`;

export type ResearchGroup = { dept: Dept; research: DeptResearch; works: ResearchWork[] };

/**
 * The departments of a faculty that have a research digest. A query that matches the department
 * or its anchor concept keeps the whole list; otherwise only the works whose title, venue or
 * authors contain every word stay. `openOnly` drops works behind a paywall.
 */
export function researchGroups(
  faculty: Faculty,
  data: FacultyResearch | null | undefined,
  query: string,
  openOnly = false,
): ResearchGroup[] {
  const terms = query.toLocaleLowerCase("tr").split(/\s+/).filter(Boolean);
  const has = (text: string) => {
    const lower = text.toLocaleLowerCase("tr");
    return terms.every((t) => lower.includes(t));
  };
  const groups: ResearchGroup[] = [];
  for (const dept of faculty.depts) {
    const research = data?.[dept.slug];
    if (!research) continue;
    const whole = terms.length === 0 || has(dept.name) || has(research.anchor);
    const works = research.works.filter(
      (w) => (!openOnly || w.open) && (whole || has(`${w.title} ${w.venue} ${w.authors}`)),
    );
    if (works.length > 0) groups.push({ dept, research, works });
  }
  return groups;
}

/** Bar widths (8–100 %) for the concept counts, on a log scale so small fields stay visible. */
export function pulseWidths(pulse: ResearchPulse[]): number[] {
  const max = Math.max(1, ...pulse.map((p) => p.works));
  return pulse.map((p) => Math.round(8 + 92 * (Math.log10(Math.max(1, p.works)) / Math.log10(Math.max(10, max)))));
}
