import type { Dept, Faculty } from "@/data/catalog.generated";

/** One lesson illustration with its short encyclopedia note and credit. */
export type AtlasItem = {
  file: string;
  title: string;
  summary: string;
  artist: string;
  license: string;
  /** The picture's page on Wikimedia Commons. */
  source: string;
  /** The encyclopedia article the note comes from. */
  page: string;
  width: number;
  height: number;
};

type Row = [string, string, string, string, string, string, string, number, number];
type FacultyAtlasFile = Record<string, Row[]>;
export type FacultyAtlas = Record<string, AtlasItem[]>;

const loaders = import.meta.glob<{ default: FacultyAtlasFile }>("../data/atlas/*.json");

export async function loadFacultyAtlas(slug: string): Promise<FacultyAtlas | null> {
  const load = loaders[`../data/atlas/${slug}.json`];
  if (!load) return null;
  const file = (await load()).default;
  const out: FacultyAtlas = {};
  for (const [dept, rows] of Object.entries(file)) {
    out[dept] = rows.map(([file, title, summary, artist, license, source, page, width, height]) => ({
      file, title, summary, artist, license, source, page, width, height,
    }));
  }
  return out;
}

export type AtlasGroup = { dept: Dept; items: AtlasItem[] };

/** The departments of a faculty that have illustrations, narrowed by every word of the query. */
export function atlasGroups(faculty: Faculty, atlas: FacultyAtlas | null | undefined, query: string): AtlasGroup[] {
  const terms = query.toLocaleLowerCase("tr").split(/\s+/).filter(Boolean);
  const groups: AtlasGroup[] = [];
  for (const dept of faculty.depts) {
    const all = atlas?.[dept.slug] ?? [];
    const deptHit = terms.length > 0 && terms.every((t) => dept.name.toLocaleLowerCase("tr").includes(t));
    const items = terms.length === 0 || deptHit
      ? all
      : all.filter((item) => terms.every((t) => item.title.toLocaleLowerCase("tr").includes(t)));
    if (items.length > 0) groups.push({ dept, items });
  }
  return groups;
}
