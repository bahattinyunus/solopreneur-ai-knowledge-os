import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { FACULTIES } from "@/data/catalog.generated";
import { FacultySummary } from "@/lib/api-schemas/catalog";
import { apiGet, apiHandlers } from "@/lib/api-route";
import { facultySummary } from "@/lib/mobile-catalog.server";

export const Route = createFileRoute("/api/public/faculties")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "listFaculties",
        public: true,
        output: z.object({ faculties: z.array(FacultySummary) }),
        handler: async () => ({ faculties: FACULTIES.map(facultySummary) }),
      }),
    ),
  },
});
