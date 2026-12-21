import React, { useEffect, useMemo, useState } from "react"
import { Link, useParams } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  FolderTree,
  Globe,
  GraduationCap,
  Images,
  Info,
  Layers,
  Lightbulb,
  Link2,
  List,
  Maximize2,
  Minimize2,
  NotebookPen,
  Printer,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react"
import type { OpenAlexPaperItem, PageData, RelatedDiagram } from "../lib/types"
import { slugifyHeading, useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"
import {
  copyToClipboard,
  formatApaPaper,
  formatApaUlugPage,
  formatBibtexPaper,
  formatBibtexUlugPage,
} from "../lib/citations"

const deptOaCache = new Map<string, OpenAlexPaperItem[]>()

function DeptOpenResources({ page }: { page: PageData }) {
  const { openAiWithPrompt, pushToast } = usePlatform()
  const [wikiLang, setWikiLang] = useState<"tr" | "en">(() =>
    page.wiki_summary?.tr ? "tr" : "en",
  )
  const [papers, setPapers] = useState<OpenAlexPaperItem[] | null>(
    () => deptOaCache.get(page.faculty_key) || null,
  )
  const [openAb, setOpenAb] = useState<number | null>(null)
  const [zoom, setZoom] = useState<RelatedDiagram | null>(null)

  useEffect(() => {
    setWikiLang(page.wiki_summary?.tr ? "tr" : "en")
    setOpenAb(null)
  }, [page.page_slug, page.wiki_summary])

  useEffect(() => {
    if (!page.faculty_key) return
    const cached = deptOaCache.get(page.faculty_key)
    if (cached) {
      setPapers(cached)
      return
    }
    let alive = true
    fetch(`./data/corpus/openalex_papers/${page.faculty_key}.json`)
      .then((res) => (res.ok ? (res.json() as Promise<OpenAlexPaperItem[]>) : []))
      .then((data) => {
        deptOaCache.set(page.faculty_key, data)
        if (alive) setPapers(data)
      })
      .catch(() => {
        if (alive) setPapers([])
      })
    return () => {
      alive = false
    }
  }, [page.faculty_key])

  const activeWiki =
    wikiLang === "tr"
      ? page.wiki_summary?.tr || page.wiki_summary?.en
      : page.wiki_summary?.en || page.wiki_summary?.tr
  const topPapers = (papers || []).slice(0, 6)
  const diagrams = page.related_diagrams || []

  if (!activeWiki && topPapers.length === 0 && diagrams.length === 0) return null

  return (
    <section className="no-print mt-10 space-y-6 border-t border-zinc-200 pt-6 dark:border-zinc-800/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Açık Akademik Kaynaklar &amp; Referanslar</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <Link
            to={`/corpus?tab=mit&q=${encodeURIComponent(page.title)}`}
            className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-medium text-zinc-600 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            MIT OCW&apos;de Ara
          </Link>
          <Link
            to={`/corpus?tab=books&q=${encodeURIComponent(page.title)}`}
            className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-medium text-zinc-600 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            Açık Kitaplarda Ara
          </Link>
          <Link
            to={`/corpus?tab=taxonomy&q=${encodeURIComponent(page.title)}`}
            className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-medium text-zinc-600 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            Taksonomide Ara
          </Link>
          <Link
            to="/corpus"
            className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Açık Veri Kütüphanesi →
          </Link>
        </div>
      </div>

      {/* Wikipedia TR / EN Summary */}
      {activeWiki && (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              <Globe className="h-3.5 w-3.5 text-sky-500" />
              <span>Wikipedia Özeti — {activeWiki.title}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {page.wiki_summary?.tr && page.wiki_summary?.en && (
                <div className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 text-[10px] font-mono dark:border-zinc-700 dark:bg-zinc-900">
                  <button
                    type="button"
                    onClick={() => setWikiLang("tr")}
                    className={`rounded px-1.5 py-0.5 ${wikiLang === "tr" ? "bg-indigo-600 text-white" : "text-zinc-500"}`}
                  >
                    TR
                  </button>
                  <button
                    type="button"
                    onClick={() => setWikiLang("en")}
                    className={`rounded px-1.5 py-0.5 ${wikiLang === "en" ? "bg-indigo-600 text-white" : "text-zinc-500"}`}
                  >
                    EN
                  </button>
                </div>
              )}
              {activeWiki.url && (
                <a
                  href={activeWiki.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Wikipedia <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
            {activeWiki.intro}
          </p>
        </div>
      )}

      {/* OpenAlex Top 6 Papers */}
      {topPapers.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Bu Fakültenin En Çok Atıf Alan Açık Erişim Makaleleri (OpenAlex)
            </h3>
            <Link
              to={`/corpus?tab=papers&faculty=${encodeURIComponent(page.faculty_key)}`}
              className="text-[11px] font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Tüm 200 Makaleyi Açık Veri Kütüphanesinde Gör →
            </Link>
          </div>
          <div className="space-y-2">
            {topPapers.map((p, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {p.t}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500">
                      {p.au.slice(0, 2).join(", ")}
                      {p.au.length > 2 ? " et al." : ""}
                      {p.y ? ` · ${p.y}` : ""}
                      {p.v ? ` · ${p.v}` : ""}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-300">
                      {p.c.toLocaleString("tr-TR")} atıf
                    </span>
                    {p.u && (
                      <a
                        href={p.u}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 rounded border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-medium text-indigo-600 dark:text-indigo-300"
                      >
                        OA <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {p.ab && (
                    <button
                      type="button"
                      onClick={() => setOpenAb(openAb === idx ? null : idx)}
                      className="rounded border border-zinc-200 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 hover:text-indigo-500 dark:border-zinc-700"
                    >
                      {openAb === idx ? "Özeti gizle" : "Özeti göster"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyToClipboard(
                        formatApaPaper({
                          title: p.t,
                          authors: p.au,
                          year: p.y,
                          venue: p.v,
                          url: p.u,
                          doi: p.doi,
                        }),
                      )
                      pushToast(ok ? "APA atıfı panoya kopyalandı." : "Kopyalanamadı.", ok ? "success" : "info")
                    }}
                    className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 hover:text-indigo-500 dark:border-zinc-700"
                  >
                    APA
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyToClipboard(
                        formatBibtexPaper({
                          title: p.t,
                          authors: p.au,
                          year: p.y,
                          venue: p.v,
                          url: p.u,
                          doi: p.doi,
                        }),
                      )
                      pushToast(ok ? "BibTeX atıfı panoya kopyalandı." : "Kopyalanamadı.", ok ? "success" : "info")
                    }}
                    className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 hover:text-indigo-500 dark:border-zinc-700"
                  >
                    BibTeX
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(
                        `"${p.t}" (${p.y || ""}) başlıklı makaleyi ${page.title} perspektifinden Türkçe özetle`,
                      )
                    }
                    className="inline-flex items-center gap-0.5 rounded border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600 dark:text-indigo-300"
                  >
                    <Sparkles className="h-2.5 w-2.5" /> AI Özet
                  </button>
                </div>
                {p.ab && openAb === idx && (
                  <p className="mt-1.5 rounded-lg bg-zinc-50 p-2 text-[11px] leading-relaxed text-zinc-600 dark:bg-zinc-950/60 dark:text-zinc-300">
                    {p.ab}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Scientific Diagrams */}
      {diagrams.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              <Images className="h-3.5 w-3.5 text-indigo-500" />
              <span>İlgili Bilimsel Diyagramlar</span>
            </h3>
            <Link
              to="/corpus?tab=gallery"
              className="text-[11px] font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Tüm Görsel Galeri →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {diagrams.map((d) => (
              <button
                key={d.file}
                type="button"
                onClick={() => setZoom(d)}
                className="group overflow-hidden rounded-xl border border-zinc-200 bg-white text-left transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div className="aspect-[4/3] bg-zinc-100 dark:bg-zinc-900">
                  <img
                    src={`./assets/${d.file}`}
                    alt={d.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-1 transition group-hover:scale-105"
                  />
                </div>
                <div className="truncate px-2.5 py-1.5 text-[11px] font-medium text-zinc-700 dark:text-zinc-200">
                  {d.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-950"
          >
            <button
              type="button"
              onClick={() => setZoom(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex max-h-[70vh] items-center justify-center bg-zinc-900 p-4">
              <img
                src={`./assets/${zoom.file}`}
                alt={zoom.title}
                className="max-h-[65vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-zinc-800 p-3 text-xs text-zinc-200">
              <span className="truncate font-semibold">{zoom.title}</span>
              <span className="shrink-0 text-[11px] text-zinc-400">{zoom.license}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function resolveImg(src?: string): string {
  if (!src) return ""
  return src.startsWith("http") ? src : `./assets/${src}`
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(extractText).join("")
  if (node && typeof node === "object" && "props" in node) {
    return extractText((node as { props?: { children?: React.ReactNode } }).props?.children)
  }
  return ""
}

const CALLOUT_STYLES: Record<
  string,
  { label: string; border: string; bg: string; text: string; icon: React.ComponentType<{ className?: string }> }
> = {
  NOTE: {
    label: "Bilgi",
    border: "border-sky-500/40",
    bg: "bg-sky-500/8",
    text: "text-sky-600 dark:text-sky-300",
    icon: Info,
  },
  TIP: {
    label: "İpucu",
    border: "border-emerald-500/40",
    bg: "bg-emerald-500/8",
    text: "text-emerald-600 dark:text-emerald-300",
    icon: Lightbulb,
  },
  IMPORTANT: {
    label: "Önemli",
    border: "border-indigo-500/40",
    bg: "bg-indigo-500/8",
    text: "text-indigo-600 dark:text-indigo-300",
    icon: Sparkles,
  },
  WARNING: {
    label: "Uyarı",
    border: "border-amber-500/40",
    bg: "bg-amber-500/8",
    text: "text-amber-600 dark:text-amber-300",
    icon: AlertTriangle,
  },
  CAUTION: {
    label: "Dikkat",
    border: "border-red-500/40",
    bg: "bg-red-500/8",
    text: "text-red-600 dark:text-red-300",
    icon: ShieldAlert,
  },
}

function CodeBlock({
  children,
  onCopied,
}: {
  children: React.ReactNode
  onCopied: () => void
}) {
  const [done, setDone] = useState(false)
  const rawCode = extractText(children).replace(/\n$/, "")

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode)
      setDone(true)
      onCopied()
      window.setTimeout(() => setDone(false), 1600)
    } catch {
      // ignore
    }
  }

  return (
    <div className="group relative my-4">
      <button
        type="button"
        onClick={handleCopy}
        className="no-print absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-md border border-zinc-700/80 bg-zinc-900/90 px-2 py-1 font-mono text-[10px] font-medium text-zinc-300 opacity-85 transition hover:border-indigo-500/60 hover:text-white group-hover:opacity-100"
      >
        {done ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
        <span>{done ? "Kopyalandı" : "Kopyala"}</span>
      </button>
      <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 text-xs leading-relaxed text-zinc-100 dark:border-zinc-800">
        {children}
      </pre>
    </div>
  )
}

export function PageView() {
  const { slug } = useParams<{ slug: string }>()
  const { allDisciplines, isBookmarked, isCompleted, toggleBookmark, toggleCompleted, recordVisit } = useApp()
  const { state, saveNote, addPlannerTask, openAiWithPrompt, addXp, pushToast } = usePlatform()
  const [page, setPage] = useState<PageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [zenMode, setZenMode] = useState(false)
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [readPct, setReadPct] = useState(0)
  const [activeHeading, setActiveHeading] = useState("")

  useEffect(() => {
    if (!slug) return
    let active = true
    setLoading(true)
    setNotFound(false)
    setActiveHeading("")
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

  // Reading progress bar + active TOC scrollspy + back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY || 0
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setReadPct(total > 0 ? Math.min(100, Math.max(0, (top / total) * 100)) : 0)
      setShowTopBtn(top > 450)

      if (page?.toc.length) {
        let current = page.toc[0].id
        for (const h of page.toc) {
          const el = document.getElementById(h.id)
          if (el && el.getBoundingClientRect().top <= 130) {
            current = h.id
          }
        }
        setActiveHeading(current)
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [page])

  const relatedDepts = useMemo(() => {
    if (!page || allDisciplines.length === 0) return []
    const sameGroup = allDisciplines.filter(
      (d) =>
        d.page_slug !== page.page_slug &&
        d.page_slug !== page.dept_page_slug &&
        ((page.uni_group && d.uni_group === page.uni_group) ||
          (page.faculty_key && d.faculty_key === page.faculty_key)),
    )
    return sameGroup.slice(0, 4)
  }, [page, allDisciplines])

  const downloadMarkdown = () => {
    if (!page) return
    const mdContent = `# ${page.title}\n\n${page.subtitle ? `> ${page.subtitle}\n\n` : ""}${page.markdown}\n`
    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${page.page_slug}.md`
    a.click()
    URL.revokeObjectURL(url)
    pushToast("Markdown dosyası indirildi.", "success")
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      pushToast("Sayfa bağlantısı panoya kopyalandı.", "info")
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
            Üniversite Bölümleri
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
    <>
      {/* Top Viewport Reading Progress Bar */}
      <div className="no-print fixed top-0 right-0 left-0 z-50 h-0.5 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 transition-[width] duration-75"
          style={{ width: `${readPct}%` }}
        />
      </div>

      <div
        className={`grid gap-10 pb-12 ${
          zenMode ? "mx-auto max-w-3xl grid-cols-1" : "xl:grid-cols-[minmax(0,1fr)_220px]"
        }`}
      >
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
              {page.source_path && (
                <Link
                  to={`/archive?folder=${encodeURIComponent(page.source_path.includes("/") ? page.source_path.split("/")[0] : "(root)")}`}
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-indigo-300"
                  title="Depo arşivinde bu klasörü aç"
                >
                  <FolderTree className="h-3 w-3 shrink-0" />
                  <span className="max-w-[260px] truncate sm:max-w-[400px]">{page.source_path}</span>
                </Link>
              )}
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
                onClick={() => {
                  toggleBookmark({
                    page_slug: page.page_slug,
                    title: page.title,
                    badge: page.badge,
                  })
                  pushToast(
                    bookmarked ? "Çalışma listesinden çıkarıldı." : "Çalışma listene eklendi.",
                    "info",
                  )
                }}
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
                  if (!completed) {
                    addXp(15)
                    pushToast("Tamamlandı olarak işaretlendi (+15 XP).", "success")
                  } else {
                    pushToast("Tamamlandı işareti kaldırıldı.", "info")
                  }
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
                  openAiWithPrompt(
                    `${page.title} için 4 haftalık çalışma planı ve 3 soruluk quiz oluştur`,
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-500/20 dark:text-indigo-300"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI Plan &amp; Quiz</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  addPlannerTask("Çarşamba", page.title, page.page_slug)
                  addXp(5)
                  pushToast("Haftalık çalışma planlayıcısına eklendi (+5 XP).", "success")
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                title="Haftalık Çalışma Planlayıcısına ekle"
              >
                <CalendarPlus className="h-3.5 w-3.5 text-indigo-500" />
                <span className="hidden sm:inline">Planlayıcıya Ekle</span>
              </button>

              {page.kind === "department" && (
                <Link
                  to={`/ai?tab=quiz&dept=${encodeURIComponent(page.page_slug)}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  <span>Sınav (Quiz)</span>
                </Link>
              )}

              {(page.kind === "department" || page.kind === "module" || page.kind === "monograph") && (
                <>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyToClipboard(
                        formatApaUlugPage({
                          title: page.title,
                          subtitle: page.subtitle,
                          page_slug: page.page_slug,
                          kind: page.kind,
                        }),
                      )
                      pushToast(ok ? "APA atıfı panoya kopyalandı." : "Kopyalanamadı.", ok ? "success" : "info")
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1.5 font-mono text-[11px] font-medium text-zinc-600 transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    title="APA formatında atıf kopyala"
                  >
                    <Copy className="h-3 w-3" /> APA
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyToClipboard(
                        formatBibtexUlugPage({
                          title: page.title,
                          page_slug: page.page_slug,
                          kind: page.kind,
                        }),
                      )
                      pushToast(ok ? "BibTeX atıfı panoya kopyalandı." : "Kopyalanamadı.", ok ? "success" : "info")
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1.5 font-mono text-[11px] font-medium text-zinc-600 transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    title="BibTeX formatında atıf kopyala"
                  >
                    <Copy className="h-3 w-3" /> BibTeX
                  </button>
                </>
              )}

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
                onClick={() => setZenMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                  zenMode
                    ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                }`}
                title="Odak okuma modu"
              >
                {zenMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{zenMode ? "Normal" : "Odak"}</span>
              </button>

              <button
                type="button"
                onClick={downloadMarkdown}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                title="Sayfayı Markdown (.md) olarak indir"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">.md</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                title="Yazdır veya PDF olarak kaydet"
              >
                <Printer className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">PDF</span>
              </button>

              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Link2 className="h-3.5 w-3.5" />
                )}
                <span>{copied ? "Kopyalandı" : "Bağlantı"}</span>
              </button>
            </div>
          </header>

          {/* Mobile / Tablet Collapsible TOC */}
          {page.toc.length > 1 && (
            <div className="no-print mt-4 rounded-xl border border-zinc-200 bg-zinc-50/70 dark:border-zinc-800/80 dark:bg-zinc-900/40 xl:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  <List className="h-3.5 w-3.5 text-indigo-500" />
                  <span>İçindekiler ({page.toc.length} başlık)</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileTocOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileTocOpen && (
                <ul className="space-y-1 border-t border-zinc-200 px-3.5 py-2.5 text-xs dark:border-zinc-800">
                  {page.toc.slice(0, 20).map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          setMobileTocOpen(false)
                          document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" })
                        }}
                        className="block truncate py-0.5 text-zinc-600 hover:text-indigo-500 dark:text-zinc-400"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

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

          {/* Department / Track / Tier Children Quick Access */}
          {page.children.length > 0 && (() => {
            const tierChildren = page.children.filter((ch) => ch.kind === "tier")
            const monoChildren = page.children.filter((ch) => ch.kind === "monograph")
            const modChildren = page.children.filter((ch) => ch.kind === "module")
            const otherChildren = page.children.filter(
              (ch) =>
                ch.kind !== "tier" && ch.kind !== "monograph" && ch.kind !== "module",
            )
            const renderChildIcon = (kind: string) => {
              if (kind === "monograph") return <FileText className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              if (kind === "tier") return <Layers className="h-3.5 w-3.5 shrink-0 text-sky-500" />
              if (kind === "code") return <FileCode2 className="h-3.5 w-3.5 shrink-0 text-rose-500" />
              if (kind === "department") return <GraduationCap className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
              if (kind === "doc") return <FileText className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              return <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            }
            const renderGroup = (
              title: string,
              items: typeof page.children,
              hoverClass: string,
              badgeClass: string,
            ) => (
              <section className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
                <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  {title} ({items.length})
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {items.map((ch) => (
                    <Link
                      key={ch.page_slug}
                      to={`/p/${ch.page_slug}`}
                      className={`flex items-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs transition ${hoverClass} dark:border-zinc-800 dark:bg-zinc-950`}
                    >
                      {renderChildIcon(ch.kind)}
                      <span className="truncate font-medium text-zinc-800 dark:text-zinc-200">
                        {ch.title}
                      </span>
                      <span className={`ml-auto shrink-0 font-mono text-[10px] ${badgeClass}`}>
                        {ch.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )
            return (
              <div className="mt-6 space-y-4">
                {monoChildren.length > 0 &&
                  renderGroup(
                    "Araştırma Monografları",
                    monoChildren,
                    "hover:border-amber-500/50",
                    "text-amber-500",
                  )}
                {modChildren.length > 0 &&
                  renderGroup(
                    "Ders Modülleri",
                    modChildren,
                    "hover:border-emerald-500/50",
                    "text-emerald-600 dark:text-emerald-400",
                  )}
                {tierChildren.length > 0 &&
                  renderGroup(
                    "00–06 Akademik Kademe Klasörleri",
                    tierChildren,
                    "hover:border-sky-500/50",
                    "text-sky-500",
                  )}
                {otherChildren.length > 0 &&
                  renderGroup(
                    "Bağlı Bölümler ve Dosyalar",
                    otherChildren,
                    "hover:border-indigo-500/50",
                    "text-zinc-400",
                  )}
              </div>
            )
          })()}

          {/* Markdown Body with Styled Callouts & Copyable Code */}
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
                pre({ children }) {
                  return (
                    <CodeBlock onCopied={() => pushToast("Kod bloğu panoya kopyalandı.", "info")}>
                      {children}
                    </CodeBlock>
                  )
                },
                blockquote({ children, ...props }) {
                  const raw = extractText(children).trim()
                  const match = raw.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i)
                  if (match) {
                    const key = match[1].toUpperCase()
                    const style = CALLOUT_STYLES[key] || CALLOUT_STYLES.NOTE
                    const Icon = style.icon
                    const cleanBody = raw.replace(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i, "")
                    return (
                      <div
                        className={`not-prose my-5 rounded-xl border ${style.border} ${style.bg} p-4 text-sm leading-relaxed`}
                      >
                        <div className={`mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${style.text}`}>
                          <Icon className="h-3.5 w-3.5" />
                          <span>{style.label}</span>
                        </div>
                        <p className="text-zinc-700 dark:text-zinc-200">{cleanBody}</p>
                      </div>
                    )
                  }
                  return <blockquote {...props}>{children}</blockquote>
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

          {/* Open Academic Resources for Department Pages */}
          {page.kind === "department" && <DeptOpenResources page={page} />}

          {/* Related Departments from Same Faculty / Group */}
          {relatedDepts.length > 0 && (
            <section className="no-print mt-10 border-t border-zinc-200 pt-6 dark:border-zinc-800/80">
              <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                İlgili Bölümler
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {relatedDepts.map((d) => (
                  <Link
                    key={d.page_slug}
                    to={`/p/${d.page_slug}`}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900/40"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                        {d.name}
                      </div>
                      <div className="truncate text-[11px] text-zinc-500">
                        {d.modules} modül · {d.monographs} monograf
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-indigo-500" />
                  </Link>
                ))}
              </div>
            </section>
          )}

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

        {/* Sticky Right Table of Contents with Scrollspy */}
        {!zenMode && page.toc.length > 0 && (
          <aside className="no-print hidden xl:block">
            <div className="sticky top-20 space-y-2.5">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                İçindekiler
              </div>
              <ul className="space-y-1.5 border-l border-zinc-200 pl-3 text-xs dark:border-zinc-800">
                {page.toc.slice(0, 24).map((h) => {
                  const isAct = activeHeading === h.id
                  return (
                    <li key={h.id} className={h.level === 3 ? "pl-2.5" : ""}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" })
                        }}
                        className={`block truncate transition ${
                          isAct
                            ? "font-semibold text-indigo-600 dark:text-indigo-400"
                            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                        }`}
                      >
                        {h.text}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>
        )}
      </div>

      {/* Floating Back-to-Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="no-print fixed right-6 bottom-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-zinc-700 shadow-lg backdrop-blur transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200"
          aria-label="Yukarı çık"
          title="Yukarı çık"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  )
}
