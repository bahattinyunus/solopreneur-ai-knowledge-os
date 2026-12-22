import { describe, expect, it } from "vitest";
import type { Faculty } from "@/data/catalog.generated";
import { atlasGroups, type AtlasItem, type FacultyAtlas } from "@/lib/atlas";
import { deptImageSources, lessonImageUrl } from "@/lib/catalog";
import { resolveImageSrc } from "@/lib/repo-links";

const item = (title: string): AtlasItem => ({
  file: `${title}.webp`, title, summary: "", artist: "x", license: "CC0", source: "s", page: "p", width: 800, height: 600,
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
const atlas: FacultyAtlas = {
  fizik: [item("Lazer"), item("Çift yarık deneyi")],
  kimya: [item("Periyodik tablo")],
};

describe("lesson illustrations", () => {
  it("reads a lesson picture from the content repository", () => {
    expect(lessonImageUrl("laser.webp")).toBe(
      "https://raw.githubusercontent.com/bahattinyunus/solopreneur-ai-knowledge-os/main/assets/lessons/laser.webp",
    );
  });

  it("resolves a lesson's relative picture link to that address", () => {
    const lesson = "fen_fakultesi/fizik/01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md";
    expect(resolveImageSrc(lesson, "../../../assets/lessons/laser.webp")).toBe(lessonImageUrl("laser.webp"));
  });

  it("tries the lesson cover before the older department photos", () => {
    const sources = deptImageSources({ slug: "fizik", name: "Fizik", modules: 7, monographs: 0, cover: "physics.webp", img: "eski.jpg" });
    expect(sources[0]).toBe(lessonImageUrl("physics.webp"));
    expect(sources).toHaveLength(2);
  });
});

describe("atlasGroups", () => {
  it("lists only departments that have pictures", () => {
    expect(atlasGroups(faculty, atlas, "").map((g) => g.dept.slug)).toEqual(["fizik", "kimya"]);
  });

  it("narrows to the concepts that match the search", () => {
    const groups = atlasGroups(faculty, atlas, "yarık");
    expect(groups).toHaveLength(1);
    expect(groups[0]?.items.map((i) => i.title)).toEqual(["Çift yarık deneyi"]);
  });

  it("keeps every picture of a department whose name matches", () => {
    expect(atlasGroups(faculty, atlas, "fizik")[0]?.items).toHaveLength(2);
  });

  it("returns nothing while the atlas is not loaded", () => {
    expect(atlasGroups(faculty, undefined, "")).toEqual([]);
  });
});
