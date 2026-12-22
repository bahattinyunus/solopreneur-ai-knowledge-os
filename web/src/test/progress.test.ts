import { describe, expect, it } from "vitest";
import { outline } from "@/lib/outline";
import { EMPTY_PROGRESS, countDone, nextUnfinished, toggleDone } from "@/lib/progress";

const paths = ["a/b/00/ders.md", "a/b/01/ders.md", "a/b/02/ders.md"];

describe("reading progress", () => {
  it("marks a lesson finished and clears the mark on a second press", () => {
    const once = toggleDone(EMPTY_PROGRESS, "a/b/00/ders.md", 10);
    expect(countDone(once, paths)).toBe(1);
    expect(countDone(toggleDone(once, "a/b/00/ders.md", 20), paths)).toBe(0);
  });

  it("resumes a department at its first unfinished lesson", () => {
    const progress = toggleDone(toggleDone(EMPTY_PROGRESS, paths[0] ?? "", 1), paths[2] ?? "", 2);
    expect(nextUnfinished(progress, paths)).toBe("a/b/01/ders.md");
  });

  it("has nothing to resume once every lesson is finished", () => {
    const all = paths.reduce((p, path) => toggleDone(p, path, 1), EMPTY_PROGRESS);
    expect(nextUnfinished(all, paths)).toBeUndefined();
  });
});

describe("lesson outline", () => {
  it("lists second-level headings in order and ignores headings inside code blocks", () => {
    const source = ["# Başlık", "## 1. Giriş", "```python", "## yorum değil başlık", "```", "### Alt", "## 2. **Kuram** ve $E$"].join("\n");
    expect(outline(source)).toEqual([
      { id: "bolum-1", text: "1. Giriş" },
      { id: "bolum-2", text: "2. Kuram ve E" },
    ]);
  });
});

describe("migratePaths", () => {
  it("moves finished lessons and the last visit to renamed folders and keeps the rest", async () => {
    const { migratePaths } = await import("@/lib/progress");
    const map = (path: string) => (path.startsWith("eski/") ? path.replace("eski/", "yeni/") : undefined);
    const before = {
      done: { "eski/a.md": 5, "yeni/a.md": 9, "baska/b.md": 2 },
      last: { path: "eski/a.md", title: "A", context: "B", at: 1 },
      saved: { "eski/a.md": { title: "A", context: "B", at: 3 } },
    };
    expect(migratePaths(before, map)).toEqual({
      done: { "yeni/a.md": 9, "baska/b.md": 2 },
      last: { path: "yeni/a.md", title: "A", context: "B", at: 1 },
      saved: { "yeni/a.md": { title: "A", context: "B", at: 3 } },
    });
    const untouched = { done: { "baska/b.md": 2 }, last: null, saved: {} };
    expect(migratePaths(untouched, map)).toBe(untouched);
  });
});
