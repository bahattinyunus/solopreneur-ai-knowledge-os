import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { RAW_BASE, loadFacultyModules } from "@/lib/catalog";

export const facultyModulesQuery = (faculty: string) =>
  queryOptions({
    queryKey: ["faculty-modules", faculty],
    queryFn: () => loadFacultyModules(faculty),
    staleTime: Infinity,
  });

/** A Markdown file of the repository, read straight from GitHub so it is always current. */
export const docQuery = (path: string) =>
  queryOptions({
    queryKey: ["doc", path],
    queryFn: async () => {
      const url = RAW_BASE + path.split("/").map(encodeURIComponent).join("/");
      const res = await fetch(url);
      if (res.status === 404) throw notFound();
      if (!res.ok) throw new Error(`GitHub ${res.status} döndürdü`);
      return res.text();
    },
    staleTime: 10 * 60 * 1000,
  });
