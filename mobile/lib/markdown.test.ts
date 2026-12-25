import { expect, test } from "bun:test";

import { parseInline, parseMarkdown, plainText } from "./markdown";
import { EMPTY_PROGRESS, countDoneIn, nextUnfinished, normalizeProgress, toggleDone } from "./progress-core";

test("reads headings, lists, tables, quotes and pictures", () => {
  const blocks = parseMarkdown(
    ["# Başlık", "", "Bir **kalın** ve `kod` satırı", "devam eder.", "", "- bir", "- iki", "", "| A | B |", "| :--- | --- |", "| **x** | y |", "", "> *alıntı*", "", "![Resim](https://x/y.webp)", "---"].join("\n"),
  );
  expect(blocks.map((b) => b.type)).toEqual(["heading", "para", "list", "table", "quote", "image", "rule"]);
  const table = blocks[3];
  expect(table?.type === "table" && table.head).toEqual(["A", "B"]);
  expect(table?.type === "table" && table.rows[0]?.[0]?.[0]).toEqual({ text: "x", bold: true });
  const image = blocks[5];
  expect(image?.type === "image" && image.src).toBe("https://x/y.webp");
});

test("keeps the words of links and marks nested emphasis", () => {
  expect(plainText(parseInline("[Sözlük](a.md) ve $n \\to 1$"))).toBe("Sözlük ve n \\to 1");
  expect(parseInline("*“söz” — **Ad***").some((s) => s.bold && s.italic)).toBe(true);
});

test("a finished lesson is counted in its own department only", () => {
  const p = toggleDone(toggleDone(EMPTY_PROGRESS, "f/d/00/a.md", 5), "f/d2/00/a.md", 6);
  expect(countDoneIn(p, "f", "d")).toBe(1);
  expect(nextUnfinished(p, ["f/d/00/a.md", "f/d/01/b.md"])).toBe("f/d/01/b.md");
  expect(countDoneIn(toggleDone(p, "f/d/00/a.md", 7), "f", "d")).toBe(0);
});

test("stored progress in an unknown shape opens as empty", () => {
  expect(normalizeProgress("x")).toEqual(EMPTY_PROGRESS);
  expect(normalizeProgress({ done: { a: 3, b: "no" } }).done).toEqual({ a: 3 });
});
