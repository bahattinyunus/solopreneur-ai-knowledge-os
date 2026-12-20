import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, SimpleSlug, resolveRelative } from "../util/path"

function parentDirOf(slug: string): string {
  const parts = slug.split("/")
  if (parts.length <= 1) return ""
  return parts.slice(0, -1).join("/")
}

function isFolderIndex(slug: string): boolean {
  return slug === "index" || slug.endsWith("/index")
}

export default (() => {
  const UlugPrevNext: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
    const slug = (fileData.slug ?? "index") as FullSlug
    if (slug === "index" || slug.startsWith("tags/")) return null

    const isIdx = isFolderIndex(slug)
    const dir = isIdx ? parentDirOf(slug.slice(0, -6)) : parentDirOf(slug)
    if (!dir) return null

    const siblings = allFiles
      .filter((f) => {
        const s = f.slug ?? ""
        if (!s || isFolderIndex(s)) return false
        return parentDirOf(s) === dir
      })
      .sort((a, b) => {
        const ta = a.frontmatter?.title ?? a.slug ?? ""
        const tb = b.frontmatter?.title ?? b.slug ?? ""
        return ta.localeCompare(tb, "tr")
      })

    const currentIdx = isIdx ? -1 : siblings.findIndex((f) => f.slug === slug)
    const prev = currentIdx > 0 ? siblings[currentIdx - 1] : null
    const next = currentIdx >= 0 && currentIdx < siblings.length - 1 ? siblings[currentIdx + 1] : null

    const parentIndexSlug = `${dir}/index`
    const parentFile =
      parentIndexSlug !== slug ? allFiles.find((f) => f.slug === parentIndexSlug) ?? null : null

    if (!prev && !next && !parentFile) return null

    return (
      <nav class="ulug-prevnext" aria-label="Akademik Dizi Gezinmesi">
        <div class="ulug-prevnext-slot">
          {prev ? (
            <a
              class="ulug-prevnext-card internal"
              href={resolveRelative(slug, prev.slug as SimpleSlug)}
            >
              <span class="ulug-prevnext-dir">← Önceki</span>
              <strong class="ulug-prevnext-title">{prev.frontmatter?.title ?? prev.slug}</strong>
            </a>
          ) : (
            <div />
          )}
        </div>

        {parentFile && (
          <a
            class="ulug-prevnext-parent internal"
            href={resolveRelative(slug, parentFile.slug as SimpleSlug)}
            title="Üst fakülte veya kategori indeksine dön"
          >
            <span class="ulug-prevnext-dir">↑ Üst İndeks</span>
            <strong class="ulug-prevnext-title">
              {parentFile.frontmatter?.title ?? "Kategori İndeksi"}
            </strong>
          </a>
        )}

        <div class="ulug-prevnext-slot">
          {next ? (
            <a
              class="ulug-prevnext-card ulug-prevnext-right internal"
              href={resolveRelative(slug, next.slug as SimpleSlug)}
            >
              <span class="ulug-prevnext-dir">Sonraki →</span>
              <strong class="ulug-prevnext-title">{next.frontmatter?.title ?? next.slug}</strong>
            </a>
          ) : (
            <div />
          )}
        </div>
      </nav>
    )
  }

  UlugPrevNext.css = `
.ulug-prevnext {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: 0.75rem;
  margin-top: 2.25rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--lightgray);
  align-items: stretch;
}

.ulug-prevnext-slot {
  display: flex;
  min-width: 0;
}

.ulug-prevnext-card,
.ulug-prevnext-parent {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.24rem;
  width: 100%;
  min-width: 0;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--lightgray);
  background: var(--light) !important;
  text-decoration: none;
  color: var(--dark);
  transition: border-color 0.14s ease, background-color 0.14s ease, transform 0.14s ease;
}

.ulug-prevnext-parent {
  width: auto;
  max-width: 220px;
  text-align: center;
  background: color-mix(in srgb, var(--lightgray) 16%, var(--light)) !important;
}

.ulug-prevnext-right {
  text-align: right;
  align-items: flex-end;
}

.ulug-prevnext-card:hover,
.ulug-prevnext-parent:hover {
  border-color: var(--secondary);
  background: var(--highlight) !important;
  transform: translateY(-1px);
}

.ulug-prevnext-dir {
  font-family: var(--codeFont);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--tertiary);
}

.ulug-prevnext-title {
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--dark);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

@media (max-width: 720px) {
  .ulug-prevnext {
    grid-template-columns: 1fr;
  }
  .ulug-prevnext-parent {
    max-width: 100%;
  }
  .ulug-prevnext-right {
    text-align: left;
    align-items: flex-start;
  }
}
`

  return UlugPrevNext
}) satisfies QuartzComponentConstructor
