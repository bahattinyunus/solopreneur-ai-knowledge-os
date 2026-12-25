import { FACULTIES, MONOGRAPHS, type Dept, type Faculty, type UnitKind } from "@/data/catalog.generated";

export const REPO = "bahattinyunus/zehra-university";
export const GITHUB_URL = `https://github.com/${REPO}`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main/`;

/**
 * Address of a lesson illustration (a file of assets/lessons in the content repo). The GitHub Pages
 * build ships them next to the site under gorsel/; everywhere else they are read from the repo.
 */
export function lessonImageUrl(file: string): string {
  if (import.meta.env["VITE_STATIC_SITE"] === "1") return `${import.meta.env.BASE_URL}gorsel/${file}`;
  return `${RAW_BASE}assets/lessons/${file}`;
}

export type Tier = { code: string; label: string; summary: string };

/** The 00–06 protocol every discipline follows. */
export const TIERS: Tier[] = [
  { code: "00", label: "Akademik Hazırlık ve Dil", summary: "Terminoloji, alan dili ve çalışma ortamının kurulumu." },
  { code: "01", label: "Temel Bilimler ve Giriş", summary: "Disiplinin aksiyomları ve dayandığı temel bilimler." },
  { code: "02", label: "Alan Dersleri", summary: "Çekirdek kuram, haftalık müfredat ve uygulama." },
  { code: "03", label: "Seçmeli ve İleri Uygulama", summary: "Niş uzmanlıklar ve proje tasarımı." },
  { code: "04", label: "Araştırma ve Bitirme", summary: "Araştırma metodolojisi, monograf ve bitirme projesi." },
  { code: "05", label: "Lisansüstü ve Akademik Kariyer", summary: "Literatür, hakemli yayın ve tez hazırlığı." },
  { code: "06", label: "Sertifikasyon ve Endüstri Standartları", summary: "Endüstriyel standartlar ve sertifika yol haritası." },
];

export const STATS = {
  faculties: FACULTIES.length,
  departments: FACULTIES.reduce((n, f) => n + f.depts.length, 0),
  tiers: FACULTIES.reduce((n, f) => n + f.depts.length, 0) * TIERS.length,
  modules: FACULTIES.reduce((n, f) => n + f.depts.reduce((m, d) => m + d.modules, 0), 0),
  monographs: MONOGRAPHS.length,
};

/** What a top-level unit holds: real degree departments, or a field no university teaches as one yet. */
export const KIND_ORDER: UnitKind[] = ["fakulte", "myo", "alan", "sertifika", "ortak"];
export const KINDS: Record<UnitKind, { label: string; plural: string; short: string }> = {
  fakulte: { label: "Lisans bölümü", plural: "Lisans bölümleri", short: "Lisans" },
  myo: { label: "Ön lisans programı", plural: "Ön lisans programları", short: "Ön lisans" },
  alan: { label: "Alan", plural: "Henüz bölümü olmayan alanlar", short: "Alanlar" },
  sertifika: { label: "Sertifika programı", plural: "Sertifika programları", short: "Sertifika" },
  ortak: { label: "Ortak ders", plural: "Ortak dersler ve yetkinlikler", short: "Ortak dersler" },
};

export function isUnitKind(value: unknown): value is UnitKind {
  return typeof value === "string" && (KIND_ORDER as string[]).includes(value);
}

const ALPHABET = "abcçdefgğhıijklmnoöpqrsştuüvwxyz";

/** Turkish alphabetical order that is identical on the server and in every browser. */
export function compareTr(a: string, b: string): number {
  const x = a.toLocaleLowerCase("tr");
  const y = b.toLocaleLowerCase("tr");
  const n = Math.min(x.length, y.length);
  for (let i = 0; i < n; i++) {
    const cx = x[i] ?? "";
    const cy = y[i] ?? "";
    if (cx === cy) continue;
    const ix = ALPHABET.indexOf(cx);
    const iy = ALPHABET.indexOf(cy);
    if (ix >= 0 && iy >= 0) return ix - iy;
    if (ix >= 0) return 1;
    if (iy >= 0) return -1;
    return cx < cy ? -1 : 1;
  }
  return x.length - y.length;
}

export type DeptEntry = { dept: Dept; faculty: Faculty; letter: string };

/** Every department and field of every unit, A to Z. */
export const ALL_DEPTS: DeptEntry[] = FACULTIES.flatMap((faculty) =>
  faculty.depts.map((dept) => ({ dept, faculty, letter: dept.name.charAt(0).toLocaleUpperCase("tr") })),
).sort((a, b) => compareTr(a.dept.name, b.dept.name) || compareTr(a.faculty.title, b.faculty.title));

export function kindCount(kind: UnitKind): number {
  return ALL_DEPTS.filter((e) => e.faculty.kind === kind).length;
}

/** Narrows the A–Z list by unit type and by every word of the query (name or faculty). */
export function filterDepts(entries: DeptEntry[], kind: UnitKind | undefined, query: string): DeptEntry[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  return entries.filter((e) => {
    if (kind && e.faculty.kind !== kind) return false;
    const haystack = fold(`${e.dept.name} ${e.faculty.title}`);
    return terms.every((t) => haystack.includes(t));
  });
}

/** Consecutive entries that share a first letter, in list order. */
export function groupByLetter(entries: DeptEntry[]): { letter: string; entries: DeptEntry[] }[] {
  const groups: { letter: string; entries: DeptEntry[] }[] = [];
  for (const entry of entries) {
    const last = groups[groups.length - 1];
    if (last && last.letter === entry.letter) last.entries.push(entry);
    else groups.push({ letter: entry.letter, entries: [entry] });
  }
  return groups;
}

export function getFaculty(slug: string): Faculty | undefined {
  return FACULTIES.find((f) => f.slug === slug);
}

export function getDept(faculty: Faculty, slug: string): Dept | undefined {
  return faculty.depts.find((d) => d.slug === slug);
}

export function facultyTotals(f: Faculty) {
  return {
    departments: f.depts.length,
    modules: f.depts.reduce((n, d) => n + d.modules, 0),
    monographs: f.depts.reduce((n, d) => n + d.monographs, 0),
  };
}

/** Image candidates for a department, smallest first; the next one is tried when one fails. */
export function deptImageSources(d: Dept): string[] {
  const out: string[] = [];
  if (d.cover) out.push(lessonImageUrl(d.cover));
  if (d.wm) {
    const [dir, file] = d.wm.split("|");
    if (dir && file) {
      out.push(`https://upload.wikimedia.org/wikipedia/commons/thumb/${dir}/500px-${file}`);
    }
  }
  if (d.img) out.push(`${RAW_BASE}assets/departments/${d.img}`);
  return out;
}

/** [tier directory, file name, module title] for tiers 00–06, in order. */
export type DeptModule = [dir: string, filename: string, title: string];
type FacultyModules = Record<string, DeptModule[]>;

const moduleLoaders = import.meta.glob<{ default: FacultyModules }>("../data/faculties/*.json");

export async function loadFacultyModules(slug: string): Promise<FacultyModules | null> {
  const load = moduleLoaders[`../data/faculties/${slug}.json`];
  if (!load) return null;
  const mod = await load();
  return mod.default;
}

export function modulePath(faculty: string, dept: string, m: DeptModule): string {
  return `${faculty}/${dept}/${m[0]}/${m[1]}`;
}

export function isMonographFile(filename: string): boolean {
  return filename.startsWith("arastirma_");
}

/** Lower-cases and strips Turkish diacritics so "muhendis" finds "Mühendis". */
export function fold(s: string): string {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u");
}

export function formatNumber(n: number): string {
  return n.toLocaleString("tr-TR");
}

/** A lesson title without the department name the index repeats in front of it. */
export function cleanLessonTitle(title: string): string {
  const cut = title.indexOf(": ");
  return cut > 0 && cut < title.length - 2 ? title.slice(cut + 2) : title;
}
