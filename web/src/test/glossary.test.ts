import { describe, expect, it } from "vitest";
import type { Faculty } from "@/data/catalog.generated";
import type { AtlasItem, FacultyAtlas } from "@/lib/atlas";
import { buildGlossary, filterGlossary, glossaryLetter, glossaryLetters } from "@/lib/glossary";
const item = (title: string, summary = `${title} tanımı.`): AtlasItem => ({
  file: `${title}.webp`,
  title,
  summary,
  artist: "x",
  license: "CC0",
  source: "s",
  page: "p",
  width: 800,
  height: 600,
});
const dept = (slug: string, name: string) => ({ slug, name, modules: 7, monographs: 0 });
const faculties: Faculty[] = [
  {
    slug: "fen",
    title: "Fen",
    kind: "fakulte",
    summary: "",
    depts: [dept("fizik", "Fizik"), dept("kimya", "Kimya")],
  },
  {
    slug: "muh",
    title: "Mühendislik",
    kind: "fakulte",
    summary: "",
    depts: [dept("optik", "Optik Mühendisliği")],
  },
];
const atlases: Record<string, FacultyAtlas> = {
  fen: {
    fizik: [item("Lazer"), item("Çift yarık deneyi")],
    kimya: [item("Periyodik tablo"), item("Işık", "")],
  },
  muh: { optik: [item("Lazer"), item("3B baskı"), item("İnterferometre")] },
};
const glossary = buildGlossary(faculties, atlases);
describe("glossary", () => {
  it("lists each concept once with every teaching department", () => {
    const laser = glossary.filter((e) => e.title === "Lazer");
    expect(laser).toHaveLength(1);
    expect(laser[0]?.uses.map((u) => u.name)).toEqual(["Fizik", "Optik Mühendisliği"]);
  });
  it("skips concepts with no definition", () => {
    expect(glossary.some((e) => e.title === "Işık")).toBe(false);
  });
  it("sorts in Turkish order", () => {
    expect(glossary.map((e) => e.title)).toEqual([
      "3B baskı",
      "Çift yarık deneyi",
      "İnterferometre",
      "Lazer",
      "Periyodik tablo",
    ]);
  });
  it("uses Turkish letters and # for digits", () => {
    expect(glossaryLetter("çift")).toBe("Ç");
    expect(glossaryLetter("ışık")).toBe("I");
    expect(glossaryLetter("interferometre")).toBe("İ");
    expect(glossaryLetter("3B")).toBe("#");
    expect(glossaryLetters(glossary)).toEqual(["Ç", "İ", "L", "P", "#"]);
  });
  it("shows one letter without a query", () => {
    expect(filterGlossary(glossary, "L", "").map((e) => e.title)).toEqual(["Lazer"]);
  });
  it("searches all letters and departments ignoring diacritics", () => {
    expect(filterGlossary(glossary, "L", "cift").map((e) => e.title)).toEqual([
      "Çift yarık deneyi",
    ]);
    expect(filterGlossary(glossary, "L", "optik muh").map((e) => e.title)).toEqual([
      "3B baskı",
      "İnterferometre",
      "Lazer",
    ]);
    expect(filterGlossary(glossary, "L", "olmayan")).toEqual([]);
  });
});
