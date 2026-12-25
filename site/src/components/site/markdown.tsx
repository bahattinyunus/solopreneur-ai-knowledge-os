import { isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { Link } from "@tanstack/react-router";
import { rehypeSectionIds } from "@/lib/outline";
import { cleanMarkdown, resolveImageSrc, resolveMarkdownLink } from "@/lib/repo-links";
import { Mermaid } from "./mermaid";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

/** Renders a Markdown file from the repository; `path` is its repo-relative location. */
export function Markdown({ source, path, size }: { source: string; path: string; size?: string }) {
  return (
    <div className="prose-uaos" data-size={size}>
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, [rehypeHighlight, { plainText: ["mermaid"], detect: false }], rehypeSectionIds]}
        components={{
          a({ href, children }) {
            const link = resolveMarkdownLink(path, href ?? "");
            switch (link.kind) {
              case "home":
                return <Link to="/">{children}</Link>;
              case "faculty":
                return (
                  <Link to="/fakulteler/$fakulte" params={{ fakulte: link.faculty }}>
                    {children}
                  </Link>
                );
              case "dept":
                return (
                  <Link
                    to="/fakulteler/$fakulte/$bolum"
                    params={{ fakulte: link.faculty, bolum: link.dept }}
                  >
                    {children}
                  </Link>
                );
              case "doc":
                return (
                  <Link to="/oku/$" params={{ _splat: link.path }}>
                    {children}
                  </Link>
                );
              case "anchor":
                return <a href={link.href}>{children}</a>;
              case "external":
                return (
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {children}
                  </a>
                );
            }
          },
          // A picture alone in its paragraph is a figure, captioned with its alt text.
          p({ node, children }) {
            const only = node?.children.length === 1 ? node.children[0] : undefined;
            if (only?.type === "element" && only.tagName === "img") {
              const src = only.properties["src"];
              const alt = only.properties["alt"];
              if (typeof src === "string" && src) {
                const caption = typeof alt === "string" ? alt : "";
                return (
                  <figure>
                    <img src={resolveImageSrc(path, src)} alt={caption} loading="lazy" decoding="async" />
                    {caption && <figcaption>{caption}</figcaption>}
                  </figure>
                );
              }
            }
            return <p>{children}</p>;
          },
          img({ src, alt }) {
            if (typeof src !== "string" || !src) return null;
            return <img src={resolveImageSrc(path, src)} alt={alt ?? ""} loading="lazy" decoding="async" />;
          },
          // "Kavram Odağı" notes (scripts/weave_lesson_visuals.py) read as a card, not as a pull quote.
          blockquote({ children }) {
            const focus = textOf(children).trimStart().startsWith("🔎");
            return <blockquote className={focus ? "focus-note" : undefined}>{children}</blockquote>;
          },
          table({ children }) {
            return (
              <div className="table-wrap">
                <table>{children}</table>
              </div>
            );
          },
          pre({ children }) {
            if (
              isValidElement<{ className?: string; children?: ReactNode }>(children) &&
              (children.props.className ?? "").includes("language-mermaid")
            ) {
              return <Mermaid code={textOf(children.props.children).trim()} />;
            }
            return <pre>{children}</pre>;
          },
        }}
      >
        {cleanMarkdown(source)}
      </ReactMarkdown>
    </div>
  );
}
