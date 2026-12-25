import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiError, apiGet, apiHandlers } from "@/lib/api-route";
import { RAW_BASE, getDept, getFaculty } from "@/lib/catalog";
import { departmentLessons } from "@/lib/mobile-catalog.server";
import { cleanMarkdown, resolveImageSrc } from "@/lib/repo-links";

/** Makes picture addresses absolute, so the phone can load them without knowing the repository layout. */
function absoluteImages(path: string, markdown: string): string {
  return markdown.replace(/!\[([^\]]*)\]\(([^)\s]+)([^)]*)\)/g, (_, alt: string, src: string, rest: string) => {
    return `![${alt}](${resolveImageSrc(path, src)}${rest})`;
  });
}

export const Route = createFileRoute("/api/public/lessons")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getLesson",
        public: true,
        input: z.object({ path: z.string().max(400) }),
        output: z.object({
          path: z.string(),
          title: z.string(),
          faculty: z.string(),
          dept: z.string(),
          deptName: z.string(),
          markdown: z.string(),
          nextPath: z.string().nullable(),
          nextTitle: z.string().nullable(),
        }),
        handler: async ({ input }) => {
          // Only lessons of the catalogue are served: the path never reaches GitHub unless the index lists it.
          const [facultySlug = "", deptSlug = ""] = input.path.split("/");
          const faculty = getFaculty(facultySlug);
          const dept = faculty && getDept(faculty, deptSlug);
          if (!faculty || !dept) throw apiError(404, "Ders bulunamadı");
          const lessons = await departmentLessons(faculty.slug, dept.slug);
          const index = lessons.findIndex((l) => l.path === input.path);
          const lesson = lessons[index];
          if (!lesson) throw apiError(404, "Ders bulunamadı");
          const res = await fetch(RAW_BASE + lesson.path.split("/").map(encodeURIComponent).join("/"));
          if (res.status === 404) throw apiError(404, "Ders bulunamadı");
          if (!res.ok) throw apiError(502, "Ders metni şu anda alınamıyor");
          const next = lessons[index + 1];
          return {
            path: lesson.path,
            title: lesson.title,
            faculty: faculty.slug,
            dept: dept.slug,
            deptName: dept.name,
            markdown: absoluteImages(lesson.path, cleanMarkdown(await res.text())),
            nextPath: next?.path ?? null,
            nextTitle: next?.title ?? null,
          };
        },
      }),
    ),
  },
});
