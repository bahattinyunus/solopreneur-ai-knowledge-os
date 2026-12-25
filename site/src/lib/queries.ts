import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { RAW_BASE, loadFacultyModules } from "@/lib/catalog";
import { loadFacultyAtlas } from "@/lib/atlas";
import { loadFacultyResearch } from "@/lib/research";
import { FACULTIES } from "@/data/catalog.generated";
import { buildGlossary } from "@/lib/glossary";

export const facultyModulesQuery = (faculty: string) =>
  queryOptions({
    queryKey: ["faculty-modules", faculty],
    queryFn: () => loadFacultyModules(faculty),
    staleTime: Infinity,
  });

/** The lesson illustrations of every department of one faculty. */
export const facultyAtlasQuery = (faculty: string) =>
  queryOptions({
    queryKey: ["faculty-atlas", faculty],
    queryFn: () => loadFacultyAtlas(faculty),
    staleTime: Infinity,
  });

/** The research digest of every department of one faculty. */
export const facultyResearchQuery = (faculty: string) =>
  queryOptions({
    queryKey: ["faculty-research", faculty],
    queryFn: () => loadFacultyResearch(faculty),
    staleTime: Infinity,
  });

/** During the static build the content repo is on disk (UAOS_CONTENT_DIR): read the lesson there. */
async function readLocalDoc(path: string): Promise<string | undefined> {
  const root = typeof process !== "undefined" ? process.env["UAOS_CONTENT_DIR"] : undefined;
  if (!root) return undefined;
  const { readFile } = await import("node:fs/promises");
  try {
    return await readFile(`${root.replace(/\/$/, "")}/${path}`, "utf8");
  } catch {
    return undefined;
  }
}

/** A Markdown file of the repository, read straight from GitHub so it is always current. */
export const docQuery = (path: string) =>
  queryOptions({
    queryKey: ["doc", path],
    queryFn: async () => {
      if (import.meta.env.SSR) {
        const local = await readLocalDoc(path);
        if (local !== undefined) return local;
      }
      const url = RAW_BASE + path.split("/").map(encodeURIComponent).join("/");
      const res = await fetch(url);
      if (res.status === 404) throw notFound();
      if (!res.ok) throw new Error(`GitHub ${res.status} döndürdü`);
      return res.text();
    },
    staleTime: 10 * 60 * 1000,
  });

/** All atlas concepts; loaded only for the glossary. */
export const glossaryQuery = () => queryOptions({
  queryKey: ["glossary"],
  queryFn: async () => {
    const loaded = await Promise.all(FACULTIES.map(async (f) => [f.slug, await loadFacultyAtlas(f.slug)] as const));
    return buildGlossary(FACULTIES, Object.fromEntries(loaded));
  },
  staleTime: Infinity,
});
