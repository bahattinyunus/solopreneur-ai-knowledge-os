import { describe, expect, it } from "vitest";
import { FACULTIES } from "@/data/catalog.generated";
import legacy from "@/data/legacy-paths.json";
import { ALL_DEPTS, compareTr, filterDepts, getDept, getFaculty, groupByLetter, kindCount } from "@/lib/catalog";
import { mapLegacyPath } from "@/lib/legacy";

describe("all departments list", () => {
  it("lists every department of every faculty exactly once", () => {
    const total = FACULTIES.reduce((n, f) => n + f.depts.length, 0);
    expect(ALL_DEPTS).toHaveLength(total);
    expect(new Set(ALL_DEPTS.map((e) => `${e.faculty.slug}/${e.dept.slug}`)).size).toBe(total);
  });

  it("orders names by the Turkish alphabet", () => {
    expect(["Zootekni", "Çevre", "Cebir", "İktisat", "Isı", "Şehir", "Sosyoloji"].sort(compareTr)).toEqual([
      "Cebir", "Çevre", "Isı", "İktisat", "Sosyoloji", "Şehir", "Zootekni",
    ]);
    const letters = groupByLetter(ALL_DEPTS).map((g) => g.letter);
    expect(new Set(letters).size).toBe(letters.length);
  });

  it("filters by unit type and by words without diacritics", () => {
    const myo = filterDepts(ALL_DEPTS, "myo", "");
    expect(myo).toHaveLength(kindCount("myo"));
    expect(myo.every((e) => e.faculty.kind === "myo")).toBe(true);
    const found = filterDepts(ALL_DEPTS, "fakulte", "bilgisayar muhendis").map((e) => e.dept.slug);
    expect(found).toContain("bilgisayar_muhendisligi");
    expect(found).not.toContain("bilgisayar_programciligi");
  });
});

describe("old folder names", () => {
  it("sends every old department address to a department that exists", () => {
    const broken = Object.entries(legacy.departments).filter(([, next]) => {
      const [f, d] = next.split("/");
      const faculty = getFaculty(f ?? "");
      return !faculty || !getDept(faculty, d ?? "");
    });
    expect(broken).toEqual([]);
  });

  it("maps faculties, departments and lesson files, and leaves current paths alone", () => {
    expect(mapLegacyPath(legacy, "meta_muhendislik")).toBe("muhendislik_fakultesi");
    expect(mapLegacyPath(legacy, "ozel_arastirma_alanlari/bci")).toBe("disiplinlerarasi_alanlar/beyin_bilgisayar_arayuzu");
    expect(mapLegacyPath(legacy, "temel_bilimler/matematik/02_Alan_Dersleri/README.md")).toBe(
      "fen_fakultesi/matematik/02_Alan_Dersleri/README.md",
    );
    expect(mapLegacyPath(legacy, "fen_fakultesi/matematik")).toBeUndefined();
  });
});
