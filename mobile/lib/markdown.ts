// A small Markdown reader for lesson text: enough structure for headings, lists, tables, quotes, code and pictures.
export type Span = { text: string; bold?: boolean; italic?: boolean; code?: boolean };
export type Block =
  | { type: "heading"; level: number; spans: Span[] }
  | { type: "para"; spans: Span[] }
  | { type: "quote"; spans: Span[] }
  | { type: "list"; ordered: boolean; items: Span[][] }
  | { type: "code"; text: string }
  | { type: "image"; src: string; alt: string }
  | { type: "table"; head: string[]; rows: Span[][][] }
  | { type: "rule" };

const INLINE = /(`[^`]+`)|(\$[^$\n]+\$)|(\*\*(?:[^*\n]|\*(?!\*))+\*\*)|(\*(?!\*)(?:[^*\n]|\*\*[^*\n]+\*\*)+\*)|(!?\[[^\]]*\]\([^)]*\))/g;

export function parseInline(source: string, style: Omit<Span, "text"> = {}): Span[] {
  const out: Span[] = [];
  const push = (text: string, extra: Omit<Span, "text"> = {}) => {
    if (text) out.push({ text, ...style, ...extra });
  };
  let at = 0;
  for (const match of source.matchAll(INLINE)) {
    const token = match[0];
    push(source.slice(at, match.index));
    at = match.index + token.length;
    if (match[1]) push(token.slice(1, -1), { code: true });
    else if (match[2]) push(token.slice(1, -1), { code: true });
    else if (match[3]) out.push(...parseInline(token.slice(2, -2), { ...style, bold: true }));
    else if (match[4]) out.push(...parseInline(token.slice(1, -1), { ...style, italic: true }));
    else {
      const label = /^!?\[([^\]]*)\]/.exec(token)?.[1] ?? "";
      out.push(...parseInline(label, style));
    }
  }
  push(source.slice(at));
  return out;
}

export function plainText(spans: Span[]): string {
  return spans.map((s) => s.text).join("");
}

function cells(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
}

const IMAGE = /^!\[([^\]]*)\]\((\S+?)(?:\s+"[^"]*")?\)$/;

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/<!--[\s\S]*?-->/g, "").replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const special = (line: string) =>
    /^(#{1,6}\s|>|```|\s*[-*+]\s|\s*\d+[.)]\s|\|)/.test(line) || /^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line) || IMAGE.test(line.trim());

  while (i < lines.length) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();
    if (!trimmed) {
      i++;
    } else if (trimmed.startsWith("```")) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !(lines[i] ?? "").trim().startsWith("```")) body.push(lines[i++] ?? "");
      i++;
      blocks.push({ type: "code", text: body.join("\n") });
    } else if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      blocks.push({ type: "rule" });
      i++;
    } else if (/^#{1,6}\s/.test(trimmed)) {
      const level = /^#+/.exec(trimmed)?.[0].length ?? 1;
      blocks.push({ type: "heading", level, spans: parseInline(trimmed.replace(/^#+\s+/, "").replace(/\s+#+$/, "")) });
      i++;
    } else if (IMAGE.test(trimmed)) {
      const m = IMAGE.exec(trimmed);
      blocks.push({ type: "image", alt: m?.[1] ?? "", src: m?.[2] ?? "" });
      i++;
    } else if (trimmed.startsWith(">")) {
      const body: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith(">")) {
        body.push((lines[i++] ?? "").trim().replace(/^>\s?/, ""));
      }
      blocks.push({ type: "quote", spans: parseInline(body.filter(Boolean).join(" ")) });
    } else if (trimmed.startsWith("|") && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1] ?? "") && (lines[i + 1] ?? "").includes("-")) {
      const head = cells(trimmed).map((c) => plainText(parseInline(c)));
      i += 2;
      const rows: Span[][][] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("|")) {
        rows.push(cells(lines[i++] ?? "").map((c) => parseInline(c)));
      }
      blocks.push({ type: "table", head, rows });
    } else if (/^\s*([-*+]|\d+[.)])\s/.test(line)) {
      const ordered = /^\s*\d/.test(line);
      const items: Span[][] = [];
      while (i < lines.length) {
        const item = lines[i] ?? "";
        if (/^\s*([-*+]|\d+[.)])\s/.test(item)) {
          items.push(parseInline(item.replace(/^\s*([-*+]|\d+[.)])\s+/, "")));
          i++;
        } else if (item.trim() && /^\s{2,}/.test(item) && items.length) {
          // A wrapped line belongs to the item above it.
          items[items.length - 1]?.push(...parseInline(" " + item.trim()));
          i++;
        } else break;
      }
      blocks.push({ type: "list", ordered, items });
    } else {
      const body: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim() && !(body.length && special(lines[i] ?? ""))) {
        body.push((lines[i++] ?? "").trim());
      }
      blocks.push({ type: "para", spans: parseInline(body.join(" ")) });
    }
  }
  return blocks;
}
