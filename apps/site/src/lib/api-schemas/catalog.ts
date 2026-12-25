import { z } from "zod/v4";

/** Schemas of the catalogue operations the mobile app calls. */
export const FacultySummary = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  departments: z.number(),
  lessons: z.number(),
});

export const DepartmentSummary = z.object({
  faculty: z.string(),
  facultyTitle: z.string(),
  slug: z.string(),
  name: z.string(),
  lessons: z.number(),
  image: z.string().nullable(),
});

export const LessonSummary = z.object({
  path: z.string(),
  title: z.string(),
  tier: z.string(),
  tierLabel: z.string(),
});
