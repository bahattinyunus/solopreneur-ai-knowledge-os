import { FACULTIES, MONOGRAPHS, type Dept, type Faculty } from "@/data/catalog.generated";

export const REPO = "bahattinyunus/solopreneur-ai-knowledge-os";
export const GITHUB_URL = `https://github.com/${REPO}`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main/`;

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
