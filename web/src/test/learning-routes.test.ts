import { describe, expect, it } from "vitest";
import { LEARNING_ROUTES } from "@/data/content";
import { getDept, getFaculty } from "@/lib/catalog";

describe("guided learning routes", () => {
  for (const route of LEARNING_ROUTES) {
    it(`${route.title} only links to real catalogue departments`, () => {
      expect(route.stops.length).toBeGreaterThan(2);
      for (const stop of route.stops) {
        const faculty = getFaculty(stop.faculty);
        expect(faculty).toBeDefined();
        expect(faculty && getDept(faculty, stop.dept)).toBeDefined();
      }
    });
  }
});