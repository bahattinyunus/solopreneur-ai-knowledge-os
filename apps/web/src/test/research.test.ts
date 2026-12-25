import { describe, expect, it } from "vitest";
import type { Faculty } from "@/data/catalog.generated";
import { doiUrl, pulseWidths, researchGroups, researchPeriod, type FacultyResearch, type ResearchWork } from "@/lib/research";

const work = (title: string, open = false, authors = "A. Yazar", venue = "Dergi"): ResearchWork => ({
  title, year: 2022, cited: 100, doi: `10.1/${title}`, venue, authors, open,
});

const faculty: Faculty = {
  slug: "fen_fakultesi",
  title: "Fen Fakültesi",
  kind: "fakulte",
  summary: "",
  depts: [
    { slug: "fizik", name: "Fizik", modules: 7, monographs: 0 },
    { slug: "kimya", name: "Kimya", modules: 7, monographs: 0 },
    { slug: "bos", name: "Boş", modules: 7, monographs: 0 },
  ],
};
const data: FacultyResearch = {
  fizik: {
    anchor: "Kuantum mekaniği",
    concept: "C1",
    pulse: [],
    works: [work("Quantum advantage", true, "J. Preskill", "Nature"), work("Dark matter review")],
    classics: [work("On the electrodynamics of moving bodies")],
    reviews: [],
  },
  kimya: { anchor: "Kataliz", concept: "C2", pulse: [], works: [work("Single-atom catalysis")], classics: [], reviews: [work("Catalysis reviewed", true)] },
};

describe("research digest", () => {
  it("lists only the departments that have a digest", () => {
    expect(researchGroups(faculty, data, "").map((g) => g.dept.slug)).toEqual(["fizik", "kimya"]);
  });

  it("keeps the whole list when the query names the department or its anchor concept", () => {
    expect(researchGroups(faculty, data, "fizik")[0]?.works).toHaveLength(2);
    expect(researchGroups(faculty, data, "kuantum mek")[0]?.works).toHaveLength(2);
  });

  it("otherwise keeps the works whose title, venue or authors contain every word", () => {
    expect(researchGroups(faculty, data, "catalysis").map((g) => g.dept.slug)).toEqual(["kimya"]);
    expect(researchGroups(faculty, data, "preskill nature")[0]?.works.map((w) => w.title)).toEqual(["Quantum advantage"]);
    expect(researchGroups(faculty, data, "yok böyle bir şey")).toEqual([]);
  });

  it("drops paywalled works when only open access is wanted", () => {
    const groups = researchGroups(faculty, data, "", true);
    expect(groups.map((g) => g.dept.slug)).toEqual(["fizik"]);
    expect(groups[0]?.works.map((w) => w.title)).toEqual(["Quantum advantage"]);
  });

  it("shows the founding works instead when that period is picked, skipping departments without any", () => {
    const groups = researchGroups(faculty, data, "", false, "kurucu");
    expect(groups.map((g) => g.dept.slug)).toEqual(["fizik"]);
    expect(groups[0]?.works.map((w) => w.title)).toEqual(["On the electrodynamics of moving bodies"]);
  });

  it("shows the open-access reviews when that period is picked", () => {
    const groups = researchGroups(faculty, data, "", false, "derleme");
    expect(groups.map((g) => g.dept.slug)).toEqual(["kimya"]);
    expect(groups[0]?.works.map((w) => w.title)).toEqual(["Catalysis reviewed"]);
  });

  it("reads the period from the address and falls back to the recent digest", () => {
    expect(researchPeriod("kurucu")).toBe("kurucu");
    expect(researchPeriod("derleme")).toBe("derleme");
    expect(researchPeriod("baska")).toBe("guncel");
    expect(researchPeriod(undefined)).toBe("guncel");
  });

  it("gives the largest concept a full bar and keeps small ones visible", () => {
    const widths = pulseWidths([
      { title: "a", en: "a", works: 1_000_000 },
      { title: "b", en: "b", works: 1_000 },
      { title: "c", en: "c", works: 0 },
    ]);
    expect(widths).toEqual([100, 54, 8]);
  });

  it("builds the publication address from the DOI", () => {
    expect(doiUrl("10.1038/s41586-020-2649-2")).toBe("https://doi.org/10.1038/s41586-020-2649-2");
  });
});
