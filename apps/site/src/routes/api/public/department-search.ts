import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { DepartmentSummary } from "@/lib/api-schemas/catalog";
import { apiGet, apiHandlers } from "@/lib/api-route";
import { searchDepartments } from "@/lib/mobile-catalog.server";

export const Route = createFileRoute("/api/public/department-search")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "searchDepartments",
        public: true,
        input: z.object({ q: z.string().max(80) }),
        output: z.object({ departments: z.array(DepartmentSummary) }),
        handler: async ({ input }) => ({ departments: searchDepartments(input.q, 30) }),
      }),
    ),
  },
});
