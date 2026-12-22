import { describe, expect, it } from "vitest";
import { ASSESSMENTS } from "@/data/assessments";
import { grade } from "@/lib/assessment";

describe("assessment scoring", () => {
  const questions = ASSESSMENTS["bilgisayar_muhendisligi"] ?? [];
  it("requires all answers before giving a score", () => {
    expect(grade(questions, { amat: 1 })).toBeNull();
  });
  it("does not accept an out-of-range choice", () => {
    expect(grade(questions, { amat: 1, speedup: 2, lru: 0, graph: 4 })).toBeNull();
  });
  it("counts correct answers without partial or negative points", () => {
    expect(grade(questions, { amat: 1, speedup: 0, lru: 0, graph: 3 })).toEqual({ correct: 3, total: 4 });
  });
  it("does not score an empty assessment", () => { expect(grade([], {})).toBeNull(); });
  for (const [dept, items] of Object.entries(ASSESSMENTS)) {
    it(`${dept} has four unique valid questions with explanations`, () => {
      expect(items).toHaveLength(4);
      expect(new Set(items.map((q) => q.id)).size).toBe(4);
      for (const q of items) {
        expect(q.options[q.answer]).toBeDefined();
        expect(q.explanation.length).toBeGreaterThan(30);
      }
      expect(grade(items, Object.fromEntries(items.map((q) => [q.id, q.answer])))).toEqual({ correct: 4, total: 4 });
    });
  }
});