import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { DepartmentSummary, FacultySummary } from "@/lib/api-schemas/catalog";
import { apiError, apiGet, apiHandlers } from "@/lib/api-route";
import { getFaculty } from "@/lib/catalog";
import { departmentSummary, facultySummary } from "@/lib/mobile-catalog.server";

export const Route = createFileRoute("/api/public/faculties/$slug")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getFaculty",
        public: true,
        input: z.object({ slug: z.string().max(120) }),
        output: z.object({ faculty: FacultySummary, departments: z.array(DepartmentSummary) }),
        handler: async ({ input }) => {
          const faculty = getFaculty(input.slug);
          if (!faculty) throw apiError(404, "Fakülte bulunamadı");
          return { faculty: facultySummary(faculty), departments: faculty.depts.map((d) => departmentSummary(faculty, d)) };
        },
      }),
    ),
  },
});
