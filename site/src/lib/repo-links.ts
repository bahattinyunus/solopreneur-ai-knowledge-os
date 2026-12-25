import { FACULTIES } from "@/data/catalog.generated";
import { GITHUB_URL, RAW_BASE, lessonImageUrl } from "@/lib/catalog";

export type ResolvedLink =
  | { kind: "external"; href: string }
  | { kind: "anchor"; href: string }
  | { kind: "home" }
  | { kind: "faculty"; faculty: string }
  | { kind: "dept"; faculty: string; dept: string }
  | { kind: "doc"; path: string };

/** Resolves a relative path against the folder of `fromFile`, both repo-relative. */
export function resolveRepoPath(fromFile: string, href: string): string {
  const stack = fromFile.split("/").slice(0, -1);
  for (const part of href.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") stack.pop();
    else stack.push(part);
  }
  return stack.join("/");
}

/** Maps a link found in a repository Markdown file to a page of this site. */
export function resolveMarkdownLink(fromFile: string, rawHref: string): ResolvedLink {
  if (/^(https?:|mailto:)/i.test(rawHref)) return { kind: "external", href: rawHref };
  if (rawHref.startsWith("#")) return { kind: "anchor", href: rawHref };

  const href = decodeURI(rawHref.split("#")[0] ?? "");
  const path = href.startsWith("/") ? href.replace(/^\/+/, "") : resolveRepoPath(fromFile, href);
  const parts = path.split("/").filter(Boolean);
  const last = parts[parts.length - 1] ?? "";

  if (parts.length === 0 || (parts.length === 1 && /^readme(\.en)?\.md$/i.test(last))) {
    return { kind: "home" };
  }

  // A folder README is the page of that folder.
  const folder = /^readme\.md$/i.test(last) ? parts.slice(0, -1) : parts;
  const faculty = FACULTIES.find((f) => f.slug === folder[0]);
  if (faculty && !/\.[a-z0-9]+$/i.test(folder[folder.length - 1] ?? "")) {
    if (folder.length === 1) return { kind: "faculty", faculty: faculty.slug };
    if (folder.length === 2 && faculty.depts.some((d) => d.slug === folder[1])) {
      return { kind: "dept", faculty: faculty.slug, dept: folder[1] ?? "" };
    }
    if (folder.length === 3) return { kind: "doc", path: `${folder.join("/")}/README.md` };
  }

  if (faculty && last.toLowerCase().endsWith(".md")) return { kind: "doc", path: parts.join("/") };
  return { kind: "external", href: `${GITHUB_URL}/blob/main/${parts.map(encodeURIComponent).join("/")}` };
}

export function resolveImageSrc(fromFile: string, src: string): string {
  if (/^(https?:|data:)/i.test(src)) return src;
  const path = src.startsWith("/") ? src.replace(/^\/+/, "") : resolveRepoPath(fromFile, src);
  const lesson = /^assets\/lessons\/([^/]+\.webp)$/.exec(path);
  if (lesson?.[1]) return lessonImageUrl(lesson[1]);
  return RAW_BASE + path.split("/").map(encodeURIComponent).join("/");
}

/** Removes the GitHub breadcrumb line and turns GitHub alert markers into plain labels. */
export function cleanMarkdown(source: string): string {
  const labels: Record<string, string> = {
    NOTE: "Not",
    TIP: "İpucu",
    IMPORTANT: "Önemli",
    WARNING: "Uyarı",
    CAUTION: "Dikkat",
  };
  return source
    .replace(/^\uFEFF/, "")
    .replace(/^\s*\[←[^\n]*\n+/, "")
    // A one-line $$…$$ is a display equation on GitHub; remark-math needs the fences on their own lines.
    .replace(/^[ \t]*\$\$(.+?)\$\$[ \t]*$/gm, (_, body: string) => `$$\n${body}\n$$`)
    .replace(/^(>\s*)\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/gm, (_, lead: string, kind: string) => {
      return `${lead}**${labels[kind] ?? kind}**`;
    });
}
