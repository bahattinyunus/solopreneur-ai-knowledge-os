import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { DepartmentSummary, LessonSummary } from "@/lib/api-schemas/catalog";
import { apiError, apiGet, apiHandlers } from "@/lib/api-route";
import { getDept, getFaculty } from "@/lib/catalog";
import { departmentLessons, departmentSummary } from "@/lib/mobile-catalog.server";

export const Route = createFileRoute("/api/public/departments")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getDepartment",
        public: true,
        input: z.object({ faculty: z.string().max(120), dept: z.string().max(120) }),
        output: z.object({ department: DepartmentSummary, lessons: z.array(LessonSummary) }),
        handler: async ({ input }) => {
          const faculty = getFaculty(input.faculty);
          const dept = faculty && getDept(faculty, input.dept);
          if (!faculty || !dept) throw apiError(404, "Bölüm bulunamadı");
          return { department: departmentSummary(faculty, dept), lessons: await departmentLessons(faculty.slug, dept.slug) };
        },
      }),
    ),
  },
});
