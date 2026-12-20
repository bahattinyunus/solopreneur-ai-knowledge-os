import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Link2,
  NotebookPen,
  Sparkles,
} from "lucide-react"
import type { PageData } from "../lib/types"
import { slugifyHeading, useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(extractText).join("")
  if (node && typeof node === "object" && "props" in node) {
    return extractText((node as { props?: { children?: React.ReactNode } }).props?.children)
  }
  return ""
}

function resolveImg(src?: string): string {
  if (!src) return ""
  return src.startsWith("http") ? src : `./assets/${src}`
}

export function PageView() {
  const { slug } = useParams<{ slug: string }>()
  const { isBookmarked, isCompleted, toggleBookmark, toggleCompleted, recordVisit } = useApp()
  const { state, saveNote, openAiWithPrompt, addXp } = usePlatform()
  const [page, setPage] = useState<PageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [largeText, setLargeText] = useState(false)

  useEffect(() => {
    if (!slug) return
    let active = true
    setLoading(true)
    setNotFound(false)
    window.scrollTo({ top: 0 })

    fetch(`./data/pages/${encodeURIComponent(slug)}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("not_found")
        return res.json() as Promise<PageData>
      })
      .then((data) => {
        if (!active) return
        setPage(data)
        setLoading(false)
        recordVisit({
          page_slug: data.page_slug,
          title: data.title,
          badge: data.badge,
        })
      })
      .catch(() => {
        if (!active) return
        setPage(null)
        setNotFound(true)
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 py-8">
        <div className="h-4 w-48 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-9 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-64 w-full animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-900" />
      </div>
    )
  }

  if (notFound || !page) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="font-mono text-xs font-semibold text-indigo-500">404 · SAYFA BULUNAMADI</div>
        <h1 className="mt-2 text-xl font-bold text-zinc-950 dark:text-white">
          Aradığınız içerik bulunamadı
        </h1>
        <p className="mt-2 text-xs text-zinc-500">
          Bağlantı değişmiş olabilir. Dizin veya hızlı arama (`Ctrl K`) üzerinden devam edebilirsiniz.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Link
            to="/"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            Ana Sayfa
          </Link>
          <Link
            to="/directory"
            className="rounded-lg border border-zinc-200 px-4 py-2 text-xs font-semibold dark:border-zinc-800"
          >
            374 Bölüm Dizini
          </Link>
        </div>
      </div>
    )
  }

  const bookmarked = isBookmarked(page.page_slug)
  const completed = isCompleted(page.page_slug)
  const headingCounter: Record<string, number> = {}

  const nextHeadingId = (text: string) => {
    const base = slugifyHeading(text)
    const count = headingCounter[base] || 0
    headingCounter[base] = count + 1
    return count > 0 ? `${base}-${count}` : base
  }

  return (
    <div className="grid gap-10 pb-16 xl:grid-cols-[minmax(0,1fr)_220px]">
      <article className="min-w-0">
        {/* Breadcrumbs */}
        <nav
          aria-label="Sayfa yolu"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400"
        >
          <Link to="/" className="hover:text-zinc-900 dark:hover:text-zinc-100">
            ULUĞ
          </Link>
          {page.uni_group && page.uni_group !== "diger" ? (
            <>
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              <Link
                to={`/directory?group=${encodeURIComponent(page.uni_group)}`}
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                {page.uni_group_title}
              </Link>
            </>
          ) : (
            page.faculty_key && (
              <>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                <Link to="/extras" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  Diğer Kaynaklar
                </Link>
              </>
            )
          )}
          {page.dept_page_slug && page.dept_page_slug !== page.page_slug && (
            <>
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              <Link
                to={`/p/${page.dept_page_slug}`}
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                {page.dept_name}
              </Link>
            </>
          )}
        </nav>

        {/* Department Cover Visual */}
        {page.image && (
          <div className="mb-5 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <img
              src={resolveImg(page.image)}
              alt={page.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                const fb = resolveImg(page.fallback_image)
                if (fb && e.currentTarget.src !== fb) {
                  e.currentTarget.src = fb
                }
              }}
              className="h-44 w-full object-cover sm:h-56"
            />
          </div>
        )}

        {/* Page Header */}
        <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
              {page.badge}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400">
              <Clock className="h-3.5 w-3.5" /> ~{page.read_min} dk okuma
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{page.subtitle}</p>
          )}

          {/* Action Bar */}
          <div className="no-print mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  page_slug: page.page_slug,
                  title: page.title,
                  badge: page.badge,
                })
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                bookmarked
                  ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? "fill-current" : ""}`} />
              <span>{bookmarked ? "Listemde" : "Listeye Ekle"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!completed) addXp(15)
                toggleCompleted({
                  page_slug: page.page_slug,
                  title: page.title,
                  badge: page.badge,
                })
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                completed
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{completed ? "Tamamlandı" : "Tamamlandı İşaretle"}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                showNotes || state.notesBySlug[page.page_slug]
                  ? "border-sky-500/50 bg-sky-500/10 text-sky-600 dark:text-sky-300"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }`}
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span>Notlarım</span>
            </button>

            <button
              type="button"
              onClick={() =>
                openAiWithPrompt(`${page.title} için 4 haftalık çalışma planı ve 3 soruluk quiz oluştur`)
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Plan &amp; Quiz</span>
            </button>

            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              title="Yazı boyutunu büyüt / küçült"
            >
              {largeText ? "A-" : "A+"}
            </button>

            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Link2 className="h-3.5 w-3.5" />}
              <span>{copied ? "Kopyalandı" : "Bağlantı"}</span>
            </button>
          </div>
        </header>

        {/* Personal Per-Page Study Notes */}
        {showNotes && (
          <section className="no-print mt-5 rounded-xl border border-sky-500/30 bg-sky-500/5 p-4">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-sky-600 dark:text-sky-300">
              <span>Bu Sayfa İçin Kişisel Ders Notların (Otomatik Kaydedilir)</span>
              <Link to="/member" className="font-normal hover:underline">
                Tüm Notlarım →
              </Link>
            </div>
            <textarea
              rows={4}
              value={state.notesBySlug[page.page_slug] || ""}
              onChange={(e) => saveNote(page.page_slug, e.target.value)}
              placeholder="Önemli formüller, özetler veya sınav notlarını buraya yaz..."
              className="w-full rounded-lg border border-zinc-200 bg-white p-3 text-xs text-zinc-900 outline-none focus:border-sky-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </section>
        )}

        {/* Department / Track Children Quick Access */}
        {page.children.length > 0 && (
          <section className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Bu Sayfaya Bağlı İçerikler ({page.children.length})
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {page.children.map((ch) => (
                <Link
                  key={ch.page_slug}
                  to={`/p/${ch.page_slug}`}
                  className="flex items-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  {ch.kind === "monograph" ? (
                    <FileText className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  ) : (
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  )}
                  <span className="truncate font-medium text-zinc-800 dark:text-zinc-200">
                    {ch.title}
                  </span>
                  <span className="ml-auto shrink-0 font-mono text-[10px] text-zinc-400">
                    {ch.badge}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Markdown Body */}
        <div
          className={`ulug-prose prose prose-zinc dark:prose-invert mt-7 max-w-none prose-headings:scroll-mt-20 prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-img:rounded-xl prose-img:border prose-img:border-zinc-200 dark:prose-img:border-zinc-800 ${
            largeText ? "prose-lg" : ""
          }`}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex]}
            components={{
              h2({ children, ...props }) {
                const id = nextHeadingId(extractText(children))
                return (
                  <h2 id={id} {...props}>
                    {children}
                  </h2>
                )
              },
              h3({ children, ...props }) {
                const id = nextHeadingId(extractText(children))
                return (
                  <h3 id={id} {...props}>
                    {children}
                  </h3>
                )
              },
              a({ href, children, ...props }) {
                if (href && href.startsWith("#/")) {
                  return <Link to={href.slice(1)}>{children}</Link>
                }
                return (
                  <a href={href} target="_blank" rel="noreferrer" {...props}>
                    {children}
                  </a>
                )
              },
            }}
          >
            {page.markdown}
          </ReactMarkdown>
        </div>

        {/* Prev / Next Navigation */}
        {(page.prev || page.next) && (
          <nav
            aria-label="Önceki ve Sonraki Sayfa"
            className="no-print mt-12 grid gap-3 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800/80"
          >
            {page.prev ? (
              <Link
                to={`/p/${page.prev.page_slug}`}
                className="group flex flex-col rounded-xl border border-zinc-200 p-4 transition hover:border-indigo-500/50 dark:border-zinc-800"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                  <ArrowLeft className="h-3 w-3" /> Önceki
                </span>
                <span className="mt-1 truncate text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                  {page.prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {page.next && (
              <Link
                to={`/p/${page.next.page_slug}`}
                className="group flex flex-col items-end rounded-xl border border-zinc-200 p-4 text-right transition hover:border-indigo-500/50 dark:border-zinc-800"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                  Sonraki <ArrowRight className="h-3 w-3" />
                </span>
                <span className="mt-1 truncate text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                  {page.next.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>

      {/* Sticky Right Table of Contents */}
      {page.toc.length > 0 && (
        <aside className="no-print hidden xl:block">
          <div className="sticky top-20 space-y-2.5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              İçindekiler
            </div>
            <ul className="space-y-1.5 border-l border-zinc-200 pl-3 text-xs dark:border-zinc-800">
              {page.toc.slice(0, 24).map((h) => (
                <li key={h.id} className={h.level === 3 ? "pl-2.5" : ""}>
                  <a
                    href={`#${h.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="block truncate text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </div>
  )
}
