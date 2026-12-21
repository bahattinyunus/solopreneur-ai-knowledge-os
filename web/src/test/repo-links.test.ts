import { describe, expect, it } from "vitest";
import { cleanMarkdown, resolveMarkdownLink } from "@/lib/repo-links";

const lesson = "temel_bilimler/fizik/02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md";

describe("resolveMarkdownLink", () => {
  it("sends the department link of a lesson to the department page", () => {
    expect(resolveMarkdownLink(lesson, "../README.md")).toEqual({
      kind: "dept",
      faculty: "temel_bilimler",
      dept: "fizik",
    });
  });

  it("sends the repository home link to the home page", () => {
    expect(resolveMarkdownLink(lesson, "../../../readme.md")).toEqual({ kind: "home" });
  });

  it("opens a tier folder as that tier's README", () => {
    expect(resolveMarkdownLink("temel_bilimler/fizik/README.md", "02_Alan_Dersleri/")).toEqual({
      kind: "doc",
      path: "temel_bilimler/fizik/02_Alan_Dersleri/README.md",
    });
  });

  it("keeps files outside the curriculum on GitHub", () => {
    expect(resolveMarkdownLink("temel_bilimler/fizik/README.md", "../../SUMMARY.md")).toEqual({
      kind: "external",
      href: "https://github.com/bahattinyunus/solopreneur-ai-knowledge-os/blob/main/SUMMARY.md",
    });
  });
});

describe("cleanMarkdown", () => {
  it("puts a one-line display equation on its own lines", () => {
    expect(cleanMarkdown("a\n\n$$x = 1$$\n")).toContain("$$\nx = 1\n$$");
  });
});
