/** Words a careful reader covers per minute in technical Turkish prose. */
const WORDS_PER_MINUTE = 180;

export type ReadingStats = { words: number; minutes: number };

/** Word count and reading time of a Markdown lesson; code blocks and formulas are not counted as prose. */
export function readingStats(source: string): ReadingStats {
  const prose = source
    .replace(/(```|~~~)[\s\S]*?\1/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|~-]/g, " ");
  const words = prose.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return { words, minutes: words === 0 ? 0 : Math.max(1, Math.round(words / WORDS_PER_MINUTE)) };
}
