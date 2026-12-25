export type OutlineItem = { id: string; text: string };

/** The id the reader gives the n-th second-level heading of a lesson (0-based). */
export function sectionId(index: number): string {
  return `bolum-${index + 1}`;
}

/** Second-level headings of a Markdown lesson, in order, skipping fenced code blocks. */
export function outline(source: string): OutlineItem[] {
  const items: OutlineItem[] = [];
  let fence: string | null = null;
  for (const line of source.split("\n")) {
    const mark = /^\s*(```+|~~~+)/.exec(line)?.[1];
    if (mark) {
      if (!fence) fence = mark.slice(0, 3);
      else if (mark.startsWith(fence)) fence = null;
      continue;
    }
    if (fence) continue;
    const heading = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (!heading?.[1]) continue;
    const text = heading[1]
      .replace(/\$([^$]+)\$/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    items.push({ id: sectionId(items.length), text });
  }
  return items;
}

type HastNode = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: HastNode[] };

/** Rehype plugin: numbers the h2 elements with the ids `outline` hands out. */
export function rehypeSectionIds() {
  return (tree: HastNode) => {
    let index = 0;
    const walk = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "h2") {
        node.properties = { ...node.properties, id: sectionId(index) };
        index += 1;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
