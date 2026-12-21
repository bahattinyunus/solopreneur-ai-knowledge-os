import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Database,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Images,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react"
import type {
  ArxivPaperItem,
  CorpusSummary,
  GalleryData,
  MitCourseItem,
  OpenAlexPaperItem,
  OpenAlexTaxonomyData,
  OpenLibraryBookItem,
  OpenStaxBookItem,
  WikiIndexItem,
} from "../lib/types"
import { foldTurkish } from "../lib/store"
import { usePlatform } from "../lib/auth"
import {
  copyToClipboard,
  formatApaBook,
  formatApaPaper,
  formatBibtexBook,
  formatBibtexPaper,
} from "../lib/citations"

type TabKey = "mit" | "papers" | "taxonomy" | "books" | "gallery" | "wiki"
type GallerySub = "diagrams" | "polymaths" | "mit_ocw" | "textbooks"

const TABS: Array<{ id: TabKey; label: string; icon: typeof GraduationCap }> = [
  { id: "mit", label: "MIT OCW", icon: GraduationCap },
  { id: "papers", label: "Makaleler", icon: FileText },
  { id: "taxonomy", label: "Taksonomi", icon: Layers },
  { id: "books", label: "Ders Kitapları", icon: BookOpen },
  { id: "gallery", label: "Görsel Galeri", icon: Images },
  { id: "wiki", label: "Wikipedia (374)", icon: Globe },
]

// Module-level shard caches for instant tab switching
let summaryCache: CorpusSummary | null = null
let mitCache: MitCourseItem[] | null = null
let taxCache: OpenAlexTaxonomyData | null = null
const oaPaperCache = new Map<string, OpenAlexPaperItem[]>()
let arxivCache: ArxivPaperItem[] | null = null
let openstaxCache: OpenStaxBookItem[] | null = null
let openlibCache: OpenLibraryBookItem[] | null = null
let galleryCache: GalleryData | null = null
let wikiCache: WikiIndexItem[] | null = null

interface LightboxItem {
  src: string
  title: string
  subtitle: string
  license: string
  url?: string
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(path)
  if (!res.ok) throw new Error(`Veri yüklenemedi (${res.status}): ${path}`)
  return (await res.json()) as T
}

function formatCatLabel(key: string): string {
  return key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

export function CorpusPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { openAiWithPrompt, pushToast } = usePlatform()
  const rawTab = (searchParams.get("tab") || "mit") as TabKey
  const activeTab: TabKey = TABS.some((t) => t.id === rawTab) ? rawTab : "mit"

  const [summary, setSummary] = useState<CorpusSummary | null>(summaryCache)
  const [query, setQuery] = useState(() => searchParams.get("q") || "")
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Tab datasets
  const [mitCourses, setMitCourses] = useState<MitCourseItem[] | null>(mitCache)
  const [mitDept, setMitDept] = useState("all")
  const [mitLevel, setMitLevel] = useState("all")
  const [mitSort, setMitSort] = useState<"default" | "newest" | "code">("default")
  const [mitLimit, setMitLimit] = useState(60)

  const [paperSource, setPaperSource] = useState<"openalex" | "arxiv">("openalex")
  const [selectedFaculty, setSelectedFaculty] = useState(
    () => searchParams.get("faculty") || "meta_muhendislik",
  )
  const [oaPapers, setOaPapers] = useState<OpenAlexPaperItem[] | null>(
    () => oaPaperCache.get(selectedFaculty) || null,
  )
  const [oaSort, setOaSort] = useState<"citations" | "newest">("citations")
  const [arxivPapers, setArxivPapers] = useState<ArxivPaperItem[] | null>(arxivCache)
  const [arxivCat, setArxivCat] = useState("all")
  const [arxivSort, setArxivSort] = useState<"newest" | "category">("newest")
  const [paperLimit, setPaperLimit] = useState(40)
  const [expandedAbstract, setExpandedAbstract] = useState<string | null>(null)

  const [taxonomy, setTaxonomy] = useState<OpenAlexTaxonomyData | null>(taxCache)
  const [taxDomain, setTaxDomain] = useState("all")
  const [taxField, setTaxField] = useState("all")
  const [taxSort, setTaxSort] = useState<"works" | "citations" | "alpha">("works")
  const [taxLimit, setTaxLimit] = useState(60)

  const [bookSource, setBookSource] = useState<"openstax" | "openlibrary">("openstax")
  const [openstax, setOpenstax] = useState<OpenStaxBookItem[] | null>(openstaxCache)
  const [openlib, setOpenlib] = useState<OpenLibraryBookItem[] | null>(openlibCache)
  const [bookSubj, setBookSubj] = useState("all")
  const [openlibSort, setOpenlibSort] = useState<"editions" | "newest" | "alpha">("editions")
  const [bookLimit, setBookLimit] = useState(60)

  const [gallery, setGallery] = useState<GalleryData | null>(galleryCache)
  const [gallerySub, setGallerySub] = useState<GallerySub>(
    () => (searchParams.get("sub") as GallerySub) || "diagrams",
  )
  const [diagCat, setDiagCat] = useState("all")
  const [galleryLimit, setGalleryLimit] = useState(60)

  const [wikiList, setWikiList] = useState<WikiIndexItem[] | null>(wikiCache)
  const [wikiLimit, setWikiLimit] = useState(60)

  const handleCopyCitation = async (text: string, label: string) => {
    const ok = await copyToClipboard(text)
    pushToast(ok ? `${label} atıfı panoya kopyalandı.` : "Panoya kopyalanamadı.", ok ? "success" : "info")
  }

  const setTab = (tab: TabKey) => {
    const next = new URLSearchParams(searchParams)
    next.set("tab", tab)
    if (tab !== "gallery") next.delete("sub")
    setSearchParams(next, { replace: true })
    setMitLimit(60)
    setPaperLimit(40)
    setTaxLimit(60)
    setBookLimit(60)
    setGalleryLimit(60)
    setWikiLimit(60)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null)
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev && prev.items.length > 1
            ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
            : prev,
        )
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev && prev.items.length > 1
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : prev,
        )
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    const fParam = searchParams.get("faculty")
    if (fParam && fParam !== selectedFaculty) {
      setSelectedFaculty(fParam)
    }
    const sParam = searchParams.get("sub") as GallerySub | null
    if (sParam && ["diagrams", "polymaths", "mit_ocw", "textbooks"].includes(sParam)) {
      setGallerySub(sParam)
    }
    const qParam = searchParams.get("q")
    if (qParam !== null && qParam !== query) {
      setQuery(qParam)
    }
  }, [searchParams])

  // Load summary once
  useEffect(() => {
    if (summaryCache) return
    let alive = true
    fetchJson<CorpusSummary>("./data/corpus/summary.json")
      .then((d) => {
        summaryCache = d
        if (alive) setSummary(d)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  // Lazy load active tab data
  useEffect(() => {
    let alive = true
    setError(null)
    const run = async () => {
      try {
        if (activeTab === "mit" && !mitCache) {
          setLoading(true)
          const data = await fetchJson<MitCourseItem[]>("./data/corpus/mit_ocw.json")
          mitCache = data
          if (alive) setMitCourses(data)
        } else if (activeTab === "taxonomy" && !taxCache) {
          setLoading(true)
          const data = await fetchJson<OpenAlexTaxonomyData>("./data/corpus/openalex_taxonomy.json")
          taxCache = data
          if (alive) setTaxonomy(data)
        } else if (activeTab === "papers") {
          if (paperSource === "openalex") {
            const cached = oaPaperCache.get(selectedFaculty)
            if (cached) {
              if (alive) setOaPapers(cached)
            } else {
              setLoading(true)
              const data = await fetchJson<OpenAlexPaperItem[]>(
                `./data/corpus/openalex_papers/${selectedFaculty}.json`,
              )
              oaPaperCache.set(selectedFaculty, data)
              if (alive) setOaPapers(data)
            }
          } else if (!arxivCache) {
            setLoading(true)
            const data = await fetchJson<ArxivPaperItem[]>("./data/corpus/arxiv_papers.json")
            arxivCache = data
            if (alive) setArxivPapers(data)
          }
        } else if (activeTab === "books") {
          if (bookSource === "openstax" && !openstaxCache) {
            setLoading(true)
            const data = await fetchJson<OpenStaxBookItem[]>("./data/corpus/openstax.json")
            openstaxCache = data
            if (alive) setOpenstax(data)
          } else if (bookSource === "openlibrary" && !openlibCache) {
            setLoading(true)
            const data = await fetchJson<OpenLibraryBookItem[]>("./data/corpus/openlibrary.json")
            openlibCache = data
            if (alive) setOpenlib(data)
          }
        } else if (activeTab === "gallery" && !galleryCache) {
          setLoading(true)
          const data = await fetchJson<GalleryData>("./data/corpus/gallery.json")
          galleryCache = data
          if (alive) setGallery(data)
        } else if (activeTab === "wiki" && !wikiCache) {
          setLoading(true)
          const data = await fetchJson<WikiIndexItem[]>("./data/corpus/wikipedia_index.json")
          wikiCache = data
          if (alive) setWikiList(data)
        }
      } catch (err) {
        if (alive) setError(err instanceof Error ? err.message : "Bilinmeyen hata")
      } finally {
        if (alive) setLoading(false)
      }
    }
    void run()
    return () => {
      alive = false
    }
  }, [activeTab, paperSource, selectedFaculty, bookSource])

  const foldedTokens = useMemo(() => {
    const f = foldTurkish(query)
    return f ? f.split(/\s+/).filter(Boolean) : []
  }, [query])

  // MIT OCW filters
  const mitDepts = useMemo(() => {
    if (!mitCourses) return []
    const s = new Set<string>()
    for (const c of mitCourses) c.dp.forEach((d) => s.add(d))
    return Array.from(s).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  }, [mitCourses])

  const filteredMit = useMemo(() => {
    if (!mitCourses) return []
    const list = mitCourses.filter((c) => {
      if (mitDept !== "all" && !c.dp.includes(mitDept)) return false
      if (mitLevel !== "all" && !c.lv.some((l) => l.toLowerCase().includes(mitLevel))) return false
      if (foldedTokens.length > 0) {
        const hay = foldTurkish(`${c.n} ${c.t} ${c.desc} ${c.inst.join(" ")} ${c.tp.join(" ")}`)
        if (!foldedTokens.every((tok) => hay.includes(tok))) return false
      }
      return true
    })
    if (mitSort === "newest") {
      return [...list].sort((a, b) => (parseInt(b.y, 10) || 0) - (parseInt(a.y, 10) || 0))
    }
    if (mitSort === "code") {
      return [...list].sort((a, b) => (a.n || "").localeCompare(b.n || "", undefined, { numeric: true }))
    }
    return list
  }, [mitCourses, mitDept, mitLevel, mitSort, foldedTokens])

  // Papers filters
  const arxivCats = useMemo(() => {
    if (!arxivPapers) return []
    return Array.from(new Set(arxivPapers.map((p) => p.cat))).sort()
  }, [arxivPapers])

  const filteredOaPapers = useMemo(() => {
    if (!oaPapers) return []
    const list = oaPapers.filter((p) => {
      if (foldedTokens.length === 0) return true
      const hay = foldTurkish(`${p.t} ${p.au.join(" ")} ${p.v} ${p.tp} ${p.ab}`)
      return foldedTokens.every((tok) => hay.includes(tok))
    })
    return [...list].sort((a, b) =>
      oaSort === "newest" ? (b.y || 0) - (a.y || 0) || b.c - a.c : b.c - a.c,
    )
  }, [oaPapers, oaSort, foldedTokens])

  const filteredArxiv = useMemo(() => {
    if (!arxivPapers) return []
    const list = arxivPapers.filter((p) => {
      if (arxivCat !== "all" && p.cat !== arxivCat) return false
      if (foldedTokens.length === 0) return true
      const hay = foldTurkish(`${p.t} ${p.au.join(" ")} ${p.cat} ${p.ab}`)
      return foldedTokens.every((tok) => hay.includes(tok))
    })
    if (arxivSort === "category") {
      return [...list].sort((a, b) => a.cat.localeCompare(b.cat) || (b.pub || "").localeCompare(a.pub || ""))
    }
    return [...list].sort((a, b) => (b.pub || "").localeCompare(a.pub || ""))
  }, [arxivPapers, arxivCat, arxivSort, foldedTokens])

  // Taxonomy filters
  const taxFields = useMemo(() => {
    if (!taxonomy) return []
    const s = new Set<string>()
    for (const t of taxonomy.topics) {
      if (taxDomain === "all" || t.d === taxDomain) s.add(t.f)
    }
    return Array.from(s).sort()
  }, [taxonomy, taxDomain])

  const filteredTax = useMemo(() => {
    if (!taxonomy) return []
    const list = taxonomy.topics.filter((t) => {
      if (taxDomain !== "all" && t.d !== taxDomain) return false
      if (taxField !== "all" && t.f !== taxField) return false
      if (foldedTokens.length > 0) {
        const hay = foldTurkish(`${t.n} ${t.d} ${t.f} ${t.sf} ${t.kw.join(" ")} ${t.desc}`)
        if (!foldedTokens.every((tok) => hay.includes(tok))) return false
      }
      return true
    })
    if (taxSort === "citations") return [...list].sort((a, b) => b.c - a.c)
    if (taxSort === "alpha") return [...list].sort((a, b) => a.n.localeCompare(b.n))
    return [...list].sort((a, b) => b.w - a.w)
  }, [taxonomy, taxDomain, taxField, taxSort, foldedTokens])

  // Books filters
  const openstaxSubjs = useMemo(() => {
    if (!openstax) return []
    const s = new Set<string>()
    for (const b of openstax) b.sub.forEach((x) => s.add(x))
    return Array.from(s).sort()
  }, [openstax])

  const openlibSubjs = useMemo(() => {
    if (!openlib) return []
    const s = new Set<string>()
    for (const b of openlib) b.qs.forEach((x) => s.add(x))
    return Array.from(s).sort()
  }, [openlib])

  const filteredOpenstax = useMemo(() => {
    if (!openstax) return []
    return openstax.filter((b) => {
      if (bookSubj !== "all" && !b.sub.includes(bookSubj)) return false
      if (foldedTokens.length > 0) {
        const hay = foldTurkish(`${b.t} ${b.au.join(" ")} ${b.sub.join(" ")} ${b.desc}`)
        if (!foldedTokens.every((tok) => hay.includes(tok))) return false
      }
      return true
    })
  }, [openstax, bookSubj, foldedTokens])

  const filteredOpenlib = useMemo(() => {
    if (!openlib) return []
    const list = openlib.filter((b) => {
      if (bookSubj !== "all" && !b.qs.includes(bookSubj)) return false
      if (foldedTokens.length > 0) {
        const hay = foldTurkish(`${b.t} ${b.au.join(" ")} ${b.qs.join(" ")} ${b.sub.join(" ")}`)
        if (!foldedTokens.every((tok) => hay.includes(tok))) return false
      }
      return true
    })
    if (openlibSort === "newest") return [...list].sort((a, b) => (b.y || 0) - (a.y || 0))
    if (openlibSort === "alpha") return [...list].sort((a, b) => a.t.localeCompare(b.t))
    return [...list].sort((a, b) => b.ed - a.ed)
  }, [openlib, bookSubj, openlibSort, foldedTokens])

  // Gallery filters
  const filteredGalleryItems = useMemo(() => {
    if (!gallery) return []
    if (gallerySub === "diagrams") {
      return gallery.diagrams.filter((d) => {
        if (diagCat !== "all" && d.category !== diagCat) return false
        if (foldedTokens.length > 0) {
          const hay = foldTurkish(`${d.title} ${d.category}`)
          if (!foldedTokens.every((tok) => hay.includes(tok))) return false
        }
        return true
      })
    }
    if (gallerySub === "polymaths") {
      return gallery.polymaths.filter((p) => {
        if (foldedTokens.length === 0) return true
        return foldedTokens.every((tok) => foldTurkish(`${p.name} ${p.slug}`).includes(tok))
      })
    }
    if (gallerySub === "mit_ocw") {
      return gallery.mit_ocw.filter((m) => {
        if (foldedTokens.length === 0) return true
        return foldedTokens.every((tok) =>
          foldTurkish(`${m.title} ${m.course_number} ${m.department}`).includes(tok),
        )
      })
    }
    return gallery.textbooks.filter((tb) => {
      if (foldedTokens.length === 0) return true
      return foldedTokens.every((tok) =>
        foldTurkish(`${tb.title} ${tb.subjects.join(" ")}`).includes(tok),
      )
    })
  }, [gallery, gallerySub, diagCat, foldedTokens])

  // Wikipedia filters
  const filteredWiki = useMemo(() => {
    if (!wikiList) return []
    return wikiList.filter((w) => {
      if (foldedTokens.length === 0) return true
      const hay = foldTurkish(
        `${w.name} ${w.tr?.t || ""} ${w.en?.t || ""} ${w.tr?.intro || ""} ${w.en?.intro || ""}`,
      )
      return foldedTokens.every((tok) => hay.includes(tok))
    })
  }, [wikiList, foldedTokens])

  const tabCount = (id: TabKey): string | undefined => {
    if (!summary) return undefined
    const c = summary.counts
    if (id === "mit") return c.mit_ocw.toLocaleString("tr-TR")
    if (id === "papers") return (c.openalex_papers + c.arxiv_papers).toLocaleString("tr-TR")
    if (id === "taxonomy") return c.openalex_topics.toLocaleString("tr-TR")
    if (id === "books") return (c.openstax_books + c.openlibrary_books).toLocaleString("tr-TR")
    if (id === "gallery") return (c.diagrams + c.polymaths + c.mit_ocw_visuals + c.textbooks).toLocaleString("tr-TR")
    if (id === "wiki") return `${c.wiki_tr}/${c.wiki_en}`
    return undefined
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
          <Sparkles className="h-3 w-3" />
          <span>AÇIK AKADEMİK VERİ &amp; GÖRSEL KORPUSU</span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            <Database className="h-6 w-6 text-indigo-500" />
            Açık Veri &amp; Galeri
          </h1>
          {summary && (
            <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
              {summary.total_records.toLocaleString("tr-TR")} Kayıt · {summary.total_images.toLocaleString("tr-TR")} Görsel
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          MIT OpenCourseWare dersleri, OpenAlex küresel bilgi taksonomisi ve makaleleri, arXiv ön
          baskıları, OpenStax &amp; OpenLibrary ders kitapları, 374 disiplinlik Wikipedia TR/EN
          ansiklopedisi ve yerel açık lisanslı görsel atlası.
        </p>
      </div>

      {/* Main Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-zinc-200 pb-3 dark:border-zinc-800/80">
        {TABS.map((t) => {
          const Icon = t.icon
          const active = activeTab === t.id
          const badge = tabCount(t.id)
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition ${
                active
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:border-indigo-500/40 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
              {badge && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Global Filter Bar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Aktif sekmede ara..."
            className="w-full rounded-xl border border-zinc-200 bg-white py-2 pr-9 pl-9 text-xs text-zinc-900 outline-none transition focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              aria-label="Aramayı temizle"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Contextual Secondary Controls */}
        {activeTab === "mit" && (
          <>
            <select
              value={mitDept}
              onChange={(e) => {
                setMitDept(e.target.value)
                setMitLimit(60)
              }}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="all">Tüm MIT Bölümleri</option>
              {mitDepts.map((d) => (
                <option key={d} value={d}>
                  Bölüm {d}
                </option>
              ))}
            </select>
            <select
              value={mitLevel}
              onChange={(e) => {
                setMitLevel(e.target.value)
                setMitLimit(60)
              }}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="all">Tüm Seviyeler</option>
              <option value="undergraduate">Lisans (Undergraduate)</option>
              <option value="graduate">Lisansüstü (Graduate)</option>
            </select>
            <select
              value={mitSort}
              onChange={(e) => {
                setMitSort(e.target.value as "default" | "newest" | "code")
                setMitLimit(60)
              }}
              aria-label="MIT OCW sıralama"
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="default">Varsayılan Sıra</option>
              <option value="newest">En Yeni Yıl</option>
              <option value="code">Ders Kodu (A–Z)</option>
            </select>
          </>
        )}

        {activeTab === "papers" && (
          <>
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => {
                  setPaperSource("openalex")
                  setPaperLimit(40)
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  paperSource === "openalex" ? "bg-indigo-600 text-white" : "text-zinc-500"
                }`}
              >
                OpenAlex (21 Fakülte)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaperSource("arxiv")
                  setPaperLimit(40)
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  paperSource === "arxiv" ? "bg-indigo-600 text-white" : "text-zinc-500"
                }`}
              >
                arXiv (20 Kategori)
              </button>
            </div>
            {paperSource === "openalex" ? (
              <>
                <select
                  value={selectedFaculty}
                  onChange={(e) => {
                    setSelectedFaculty(e.target.value)
                    setPaperLimit(40)
                  }}
                  className="max-w-[260px] rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {(summary?.faculties_papers || []).map((f) => (
                    <option key={f.key} value={f.key}>
                      {f.title} ({f.count})
                    </option>
                  ))}
                </select>
                <select
                  value={oaSort}
                  onChange={(e) => {
                    setOaSort(e.target.value as "citations" | "newest")
                    setPaperLimit(40)
                  }}
                  aria-label="OpenAlex sıralama"
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <option value="citations">En Çok Atıf</option>
                  <option value="newest">En Yeni Yıl</option>
                </select>
              </>
            ) : (
              <>
                <select
                  value={arxivCat}
                  onChange={(e) => {
                    setArxivCat(e.target.value)
                    setPaperLimit(40)
                  }}
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <option value="all">Tüm arXiv Kategorileri</option>
                  {arxivCats.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={arxivSort}
                  onChange={(e) => {
                    setArxivSort(e.target.value as "newest" | "category")
                    setPaperLimit(40)
                  }}
                  aria-label="arXiv sıralama"
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <option value="newest">En Yeni Tarih</option>
                  <option value="category">Kategoriye Göre</option>
                </select>
              </>
            )}
          </>
        )}

        {activeTab === "taxonomy" && taxonomy && (
          <>
            <select
              value={taxDomain}
              onChange={(e) => {
                setTaxDomain(e.target.value)
                setTaxField("all")
                setTaxLimit(60)
              }}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="all">Tüm Ana Alanlar ({taxonomy.domains.length})</option>
              {taxonomy.domains.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              value={taxField}
              onChange={(e) => {
                setTaxField(e.target.value)
                setTaxLimit(60)
              }}
              className="max-w-[240px] rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="all">Tüm Alt Alanlar ({taxFields.length})</option>
              {taxFields.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
            <select
              value={taxSort}
              onChange={(e) => {
                setTaxSort(e.target.value as "works" | "citations" | "alpha")
                setTaxLimit(60)
              }}
              aria-label="Taksonomi sıralama"
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="works">En Çok Çalışma</option>
              <option value="citations">En Çok Atıf</option>
              <option value="alpha">Alfabetik (A–Z)</option>
            </select>
          </>
        )}

        {activeTab === "books" && (
          <>
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => {
                  setBookSource("openstax")
                  setBookSubj("all")
                  setBookLimit(60)
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  bookSource === "openstax" ? "bg-indigo-600 text-white" : "text-zinc-500"
                }`}
              >
                OpenStax ({(summary?.counts.openstax_books ?? openstax?.length ?? 0).toLocaleString("tr-TR")})
              </button>
              <button
                type="button"
                onClick={() => {
                  setBookSource("openlibrary")
                  setBookSubj("all")
                  setBookLimit(60)
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  bookSource === "openlibrary" ? "bg-indigo-600 text-white" : "text-zinc-500"
                }`}
              >
                OpenLibrary ({(summary?.counts.openlibrary_books ?? openlib?.length ?? 0).toLocaleString("tr-TR")})
              </button>
            </div>
            <select
              value={bookSubj}
              onChange={(e) => {
                setBookSubj(e.target.value)
                setBookLimit(60)
              }}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="all">Tüm Konular</option>
              {(bookSource === "openstax" ? openstaxSubjs : openlibSubjs).map((s) => (
                <option key={s} value={s}>
                  {bookSource === "openstax" ? s : formatCatLabel(s)}
                </option>
              ))}
            </select>
            {bookSource === "openlibrary" && (
              <select
                value={openlibSort}
                onChange={(e) => {
                  setOpenlibSort(e.target.value as "editions" | "newest" | "alpha")
                  setBookLimit(60)
                }}
                aria-label="OpenLibrary sıralama"
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <option value="editions">En Çok Baskı</option>
                <option value="newest">En Yeni Yıl</option>
                <option value="alpha">Alfabetik (A–Z)</option>
              </select>
            )}
          </>
        )}

        {activeTab === "gallery" && (
          <>
            <div className="inline-flex flex-wrap rounded-xl border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              {(
                [
                  ["diagrams", "Diyagramlar"],
                  ["polymaths", "Polimatlar"],
                  ["mit_ocw", "MIT OCW"],
                  ["textbooks", "Kitap Kapakları"],
                ] as Array<[GallerySub, string]>
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setGallerySub(id)
                    setGalleryLimit(60)
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                    gallerySub === id ? "bg-indigo-600 text-white" : "text-zinc-500"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {gallerySub === "diagrams" && gallery && (
              <select
                value={diagCat}
                onChange={(e) => {
                  setDiagCat(e.target.value)
                  setGalleryLimit(60)
                }}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <option value="all">Tüm Diyagram Kategorileri ({gallery.diagram_categories.length})</option>
                {gallery.diagram_categories.map((c) => (
                  <option key={c.key} value={c.key}>
                    {formatCatLabel(c.key)} ({c.count})
                  </option>
                ))}
              </select>
            )}
          </>
        )}
      </div>

      {/* Loading / Error */}
      {loading && (
        <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 text-sm text-zinc-500">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
          <span>Veri parçası yükleniyor...</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-center text-xs text-red-400">
          {error}
        </div>
      )}

      {/* TAB 1: MIT OCW */}
      {!loading && activeTab === "mit" && mitCourses && (
        <section className="space-y-4">
          <div className="font-mono text-[11px] text-zinc-500">
            {filteredMit.length.toLocaleString("tr-TR")} MIT OpenCourseWare dersi gösteriliyor
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMit.slice(0, mitLimit).map((c, idx) => (
              <div
                key={`${c.n}-${idx}`}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
              >
                {c.img && (
                  <div className="aspect-[16/7] overflow-hidden bg-zinc-900">
                    <img
                      src={`./assets/${c.img}`}
                      alt={c.t}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                    <span className="rounded bg-indigo-500/15 px-1.5 py-0.5 font-semibold text-indigo-600 dark:text-indigo-300">
                      {c.n || "MIT"}
                    </span>
                    {c.y && <span className="text-zinc-400">{c.tm} {c.y}</span>}
                    {c.lv[0] && (
                      <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                        {c.lv[0]}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                    {c.t}
                  </h3>
                  {c.desc && (
                    <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {c.desc}
                    </p>
                  )}
                  <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate text-zinc-400">{c.inst.slice(0, 2).join(", ")}</span>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openAiWithPrompt(
                            `MIT ${c.n} "${c.t}" dersi için Türkçe 4 haftalık çalışma planı ve ön koşul listesi hazırla`,
                          )
                        }
                        className="inline-flex items-center gap-1 rounded border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600 hover:bg-indigo-500/20 dark:text-indigo-300"
                      >
                        <Sparkles className="h-2.5 w-2.5" /> AI Plan
                      </button>
                      {c.u && (
                        <a
                          href={c.u}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                          Aç <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredMit.length > mitLimit && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setMitLimit((v) => v + 60)}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                Daha Fazla Göster ({filteredMit.length - mitLimit} kaldı)
              </button>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: PAPERS (OpenAlex + arXiv) */}
      {!loading && activeTab === "papers" && (
        <section className="space-y-3">
          {paperSource === "openalex" && oaPapers && (
            <>
              <div className="font-mono text-[11px] text-zinc-500">
                {filteredOaPapers.length.toLocaleString("tr-TR")} açık erişim makale ({oaSort === "newest" ? "en yeni yıla göre" : "atıf sayısına göre"} sıralı)
              </div>
              <div className="space-y-2.5">
                {filteredOaPapers.slice(0, paperLimit).map((p, idx) => {
                  const rowKey = `oa-${selectedFaculty}-${idx}`
                  const isOpen = expandedAbstract === rowKey
                  return (
                    <div
                      key={rowKey}
                      className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                            {p.t}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                            <span>{p.au.slice(0, 3).join(", ")}{p.au.length > 3 ? " et al." : ""}</span>
                            {p.y && <span>· {p.y}</span>}
                            {p.v && <span>· {p.v}</span>}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                            {p.c.toLocaleString("tr-TR")} atıf
                          </span>
                          {p.u && (
                            <a
                              href={p.u}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-600 hover:bg-indigo-500/20 dark:text-indigo-300"
                            >
                              OA <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        {p.ab && (
                          <button
                            type="button"
                            onClick={() => setExpandedAbstract(isOpen ? null : rowKey)}
                            className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 text-[10px] font-medium text-zinc-600 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-300"
                          >
                            {isOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                            <span>{isOpen ? "Özeti gizle" : "Özeti göster"}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            void handleCopyCitation(
                              formatApaPaper({
                                title: p.t,
                                authors: p.au,
                                year: p.y,
                                venue: p.v,
                                url: p.u,
                                doi: p.doi,
                              }),
                              "APA",
                            )
                          }
                          className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                        >
                          <Copy className="h-2.5 w-2.5" /> APA
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void handleCopyCitation(
                              formatBibtexPaper({
                                title: p.t,
                                authors: p.au,
                                year: p.y,
                                venue: p.v,
                                url: p.u,
                                doi: p.doi,
                              }),
                              "BibTeX",
                            )
                          }
                          className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                        >
                          <Copy className="h-2.5 w-2.5" /> BibTeX
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openAiWithPrompt(
                              `"${p.t}" (${p.y || ""}) başlıklı makaleyi Türkçe özetle, temel katkısını ve ilgili çalışma alanlarını açıkla`,
                            )
                          }
                          className="inline-flex items-center gap-1 rounded border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-600 hover:bg-indigo-500/20 dark:text-indigo-300"
                        >
                          <Sparkles className="h-2.5 w-2.5" /> AI Özet
                        </button>
                      </div>
                      {p.ab && isOpen && (
                        <p className="mt-2 rounded-lg bg-zinc-50 p-2.5 text-xs leading-relaxed text-zinc-600 dark:bg-zinc-950/60 dark:text-zinc-300">
                          {p.ab}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
              {filteredOaPapers.length > paperLimit && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setPaperLimit((v) => v + 40)}
                    className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    Daha Fazla Makale ({filteredOaPapers.length - paperLimit} kaldı)
                  </button>
                </div>
              )}
            </>
          )}

          {paperSource === "arxiv" && arxivPapers && (
            <>
              <div className="font-mono text-[11px] text-zinc-500">
                {filteredArxiv.length.toLocaleString("tr-TR")} arXiv ön baskı makalesi
              </div>
              <div className="space-y-2.5">
                {filteredArxiv.slice(0, paperLimit).map((p) => {
                  const isOpen = expandedAbstract === p.id
                  return (
                    <div
                      key={p.id}
                      className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                            {p.t}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                              {p.cat}
                            </span>
                            <span>{p.au.slice(0, 3).join(", ")}{p.au.length > 3 ? " et al." : ""}</span>
                            {p.pub && <span>· {p.pub}</span>}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {p.pdf && (
                            <a
                              href={p.pdf}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-300"
                            >
                              PDF <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {p.u && (
                            <a
                              href={p.u}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-300"
                            >
                              arXiv <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        {p.ab && (
                          <button
                            type="button"
                            onClick={() => setExpandedAbstract(isOpen ? null : p.id)}
                            className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 text-[10px] font-medium text-zinc-600 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-300"
                          >
                            {isOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                            <span>{isOpen ? "Özeti gizle" : "Özeti göster"}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            void handleCopyCitation(
                              formatApaPaper({
                                title: p.t,
                                authors: p.au,
                                year: p.pub,
                                venue: `arXiv:${p.cat}`,
                                url: p.u,
                              }),
                              "APA",
                            )
                          }
                          className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                        >
                          <Copy className="h-2.5 w-2.5" /> APA
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void handleCopyCitation(
                              formatBibtexPaper({
                                title: p.t,
                                authors: p.au,
                                year: p.pub,
                                venue: `arXiv:${p.cat}`,
                                url: p.u,
                                keyPrefix: "arxiv",
                              }),
                              "BibTeX",
                            )
                          }
                          className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 hover:border-indigo-500/40 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                        >
                          <Copy className="h-2.5 w-2.5" /> BibTeX
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openAiWithPrompt(
                              `arXiv (${p.cat}) ön baskısı "${p.t}" hakkında Türkçe kısa özet ve öğrenme rehberi oluştur`,
                            )
                          }
                          className="inline-flex items-center gap-1 rounded border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-600 hover:bg-indigo-500/20 dark:text-indigo-300"
                        >
                          <Sparkles className="h-2.5 w-2.5" /> AI Özet
                        </button>
                      </div>
                      {p.ab && isOpen && (
                        <p className="mt-2 rounded-lg bg-zinc-50 p-2.5 text-xs leading-relaxed text-zinc-600 dark:bg-zinc-950/60 dark:text-zinc-300">
                          {p.ab}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
              {filteredArxiv.length > paperLimit && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setPaperLimit((v) => v + 40)}
                    className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    Daha Fazla Makale ({filteredArxiv.length - paperLimit} kaldı)
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* TAB 3: OPENALEX TAXONOMY */}
      {!loading && activeTab === "taxonomy" && taxonomy && (
        <section className="space-y-4">
          <div className="font-mono text-[11px] text-zinc-500">
            {filteredTax.length.toLocaleString("tr-TR")} bilimsel konu ({taxonomy.stats.domains || 4} ana alan /{" "}
            {taxonomy.stats.fields || 26} alan / {taxonomy.stats.subfields || 250} alt alan)
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTax.slice(0, taxLimit).map((t) => (
              <div
                key={t.id}
                className="flex flex-col rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40"
              >
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                  <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-violet-600 dark:text-violet-300">
                    {t.d}
                  </span>
                  <span className="text-zinc-400">· {t.f}</span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  {t.n}
                </h3>
                {t.desc && (
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {t.desc}
                  </p>
                )}
                {t.kw.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {t.kw.slice(0, 4).map((kw) => (
                      <span
                        key={kw}
                        className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-auto pt-3 flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-400">
                  <span>
                    {t.w.toLocaleString("tr-TR")} çalışma · {t.c.toLocaleString("tr-TR")} atıf
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(
                        `"${t.n}" (${t.d} / ${t.f}) bilimsel konusu hangi ULUĞ bölümleriyle ilişkilidir? Çalışma rotası öner`,
                      )
                    }
                    className="inline-flex items-center gap-1 rounded border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-indigo-600 hover:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    <Sparkles className="h-2.5 w-2.5" /> AI ile Keşfet
                  </button>
                </div>
              </div>
            ))}
          </div>
          {filteredTax.length > taxLimit && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setTaxLimit((v) => v + 60)}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                Daha Fazla Göster ({filteredTax.length - taxLimit} kaldı)
              </button>
            </div>
          )}
        </section>
      )}

      {/* TAB 4: BOOKS (OpenStax + OpenLibrary) */}
      {!loading && activeTab === "books" && (
        <section className="space-y-4">
          {bookSource === "openstax" && openstax && (
            <>
              <div className="font-mono text-[11px] text-zinc-500">
                {filteredOpenstax.length} OpenStax hakemli açık ders kitabı
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredOpenstax.slice(0, bookLimit).map((b) => (
                  <div
                    key={b.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-zinc-900/40"
                  >
                    {b.cov && (
                      <button
                        type="button"
                        onClick={() => {
                          const bookItems: LightboxItem[] = filteredOpenstax
                            .slice(0, bookLimit)
                            .filter((x) => Boolean(x.cov))
                            .map((x) => ({
                              src: `./assets/${x.cov}`,
                              title: x.t,
                              subtitle: x.sub.join(" · "),
                              license: x.lic,
                              url: x.web || x.pdf,
                            }))
                          const idx = bookItems.findIndex((x) => x.src === `./assets/${b.cov}`)
                          setLightbox({ items: bookItems, index: idx >= 0 ? idx : 0 })
                        }}
                        className="flex h-36 items-center justify-center bg-zinc-50 p-3 dark:bg-zinc-900"
                      >
                        <img
                          src={`./assets/${b.cov}`}
                          alt={b.t}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </button>
                    )}
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                        {b.sub.slice(0, 2).map((s) => (
                          <span
                            key={s}
                            className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-600 dark:text-emerald-300"
                          >
                            {s}
                          </span>
                        ))}
                        {b.yr && <span>{b.yr}</span>}
                      </div>
                      <h3 className="mt-2 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                        {b.t}
                      </h3>
                      {b.desc && (
                        <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                          {b.desc}
                        </p>
                      )}
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 text-[11px] font-medium">
                        <div className="flex items-center gap-2">
                          {b.web && (
                            <a
                              href={b.web}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
                            >
                              Çevrimiçi <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {b.pdf && (
                            <a
                              href={b.pdf}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-rose-600 hover:underline dark:text-rose-400"
                            >
                              PDF <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyCitation(
                                formatApaBook({
                                  title: b.t,
                                  authors: b.au,
                                  year: b.yr,
                                  publisher: "OpenStax",
                                  url: b.web || b.pdf,
                                }),
                                "APA",
                              )
                            }
                            className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                          >
                            APA
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyCitation(
                                formatBibtexBook({
                                  title: b.t,
                                  authors: b.au,
                                  year: b.yr,
                                  publisher: "OpenStax",
                                  url: b.web || b.pdf,
                                }),
                                "BibTeX",
                              )
                            }
                            className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                          >
                            Bib
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openAiWithPrompt(
                                `OpenStax "${b.t}" ders kitabına göre Türkçe bölüm özetleri ve 4 haftalık okuma planı çıkar`,
                              )
                            }
                            className="inline-flex items-center gap-0.5 rounded border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600 dark:text-indigo-300"
                          >
                            <Sparkles className="h-2.5 w-2.5" /> AI
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {filteredOpenstax.length > bookLimit && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setBookLimit((v) => v + 60)}
                    className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    Daha Fazla Kitap ({filteredOpenstax.length - bookLimit} kaldı)
                  </button>
                </div>
              )}
            </>
          )}

          {bookSource === "openlibrary" && openlib && (
            <>
              <div className="font-mono text-[11px] text-zinc-500">
                {filteredOpenlib.length.toLocaleString("tr-TR")} OpenLibrary üniversite kaynağı
              </div>
              <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-zinc-900/40">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-zinc-200 bg-zinc-50 text-[11px] uppercase text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
                    <tr>
                      <th className="px-4 py-2.5">Kitap</th>
                      <th className="px-4 py-2.5">Yazar(lar)</th>
                      <th className="px-4 py-2.5">Konu</th>
                      <th className="px-4 py-2.5 text-right">Yıl</th>
                      <th className="px-4 py-2.5 text-right">Baskı</th>
                      <th className="px-4 py-2.5 text-right">Atıf</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
                    {filteredOpenlib.slice(0, bookLimit).map((b) => (
                      <tr key={b.k} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/60">
                        <td className="px-4 py-2.5 font-medium text-zinc-900 dark:text-zinc-100">
                          <a
                            href={`https://openlibrary.org${b.k}`}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-indigo-500 hover:underline"
                          >
                            {b.t}
                          </a>
                        </td>
                        <td className="px-4 py-2.5 text-zinc-500">{b.au.slice(0, 2).join(", ") || "—"}</td>
                        <td className="px-4 py-2.5">
                          <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                            {formatCatLabel(b.qs[0] || "genel")}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono text-zinc-400">{b.y || "—"}</td>
                        <td className="px-4 py-2.5 text-right font-mono text-zinc-400">{b.ed}</td>
                        <td className="px-4 py-2.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                void handleCopyCitation(
                                  formatApaBook({
                                    title: b.t,
                                    authors: b.au,
                                    year: b.y,
                                    publisher: "OpenLibrary",
                                    url: `https://openlibrary.org${b.k}`,
                                  }),
                                  "APA",
                                )
                              }
                              className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 hover:text-indigo-500 dark:border-zinc-700"
                            >
                              APA
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                void handleCopyCitation(
                                  formatBibtexBook({
                                    title: b.t,
                                    authors: b.au,
                                    year: b.y,
                                    publisher: "OpenLibrary",
                                    url: `https://openlibrary.org${b.k}`,
                                  }),
                                  "BibTeX",
                                )
                              }
                              className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 hover:text-indigo-500 dark:border-zinc-700"
                            >
                              Bib
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openAiWithPrompt(
                                  `"${b.t}" (${b.y || ""}) kitabını ve ilgili üniversite derslerini Türkçe öner`,
                                )
                              }
                              className="rounded border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 dark:text-indigo-300"
                            >
                              AI
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredOpenlib.length > bookLimit && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setBookLimit((v) => v + 60)}
                    className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    Daha Fazla Kitap ({filteredOpenlib.length - bookLimit} kaldı)
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* TAB 5: VISUAL GALLERY */}
      {!loading && activeTab === "gallery" && gallery && (
        <section className="space-y-4">
          <div className="font-mono text-[11px] text-zinc-500">
            {filteredGalleryItems.length.toLocaleString("tr-TR")} yerel doğrulanmış görsel (yakınlaştırmak için tıklayın)
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {(() => {
              const visibleItems = filteredGalleryItems.slice(0, galleryLimit)
              const lightboxItems: LightboxItem[] = visibleItems.map((item) => {
                const title = "name" in item ? item.name : item.title
                const subtitle =
                  "category" in item && item.category
                    ? formatCatLabel(item.category)
                    : "course_number" in item && item.course_number
                      ? `MIT ${item.course_number}`
                      : "subjects" in item && item.subjects
                        ? item.subjects.slice(0, 2).join(", ")
                        : "Polimatlar Panteonu"
                const license =
                  "license" in item && item.license ? item.license : "source" in item ? item.source : "Açık Lisans"
                const extUrl =
                  "source_url" in item && item.source_url
                    ? item.source_url
                    : "course_url" in item && item.course_url
                      ? item.course_url
                      : "url" in item
                        ? item.url
                        : undefined
                return { src: `./assets/${item.file}`, title, subtitle, license, url: extUrl }
              })
              return lightboxItems.map((lbItem, idx) => (
                <button
                  key={`${lbItem.src}-${idx}`}
                  type="button"
                  onClick={() => setLightbox({ items: lightboxItems, index: idx })}
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-left transition hover:border-indigo-500/60 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                    <img
                      src={lbItem.src}
                      alt={lbItem.title}
                      loading="lazy"
                      className={`h-full w-full transition duration-300 group-hover:scale-105 ${
                        gallerySub === "textbooks" || gallerySub === "diagrams"
                          ? "object-contain p-1.5"
                          : "object-cover object-top"
                      }`}
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {lbItem.title}
                    </div>
                    <div className="truncate font-mono text-[10px] text-zinc-400">{lbItem.subtitle}</div>
                  </div>
                </button>
              ))
            })()}
          </div>
          {filteredGalleryItems.length > galleryLimit && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setGalleryLimit((v) => v + 60)}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                Daha Fazla Görsel ({filteredGalleryItems.length - galleryLimit} kaldı)
              </button>
            </div>
          )}
        </section>
      )}

      {/* TAB 6: WIKIPEDIA TR/EN 374 DISCIPLINES */}
      {!loading && activeTab === "wiki" && wikiList && (
        <section className="space-y-4">
          <div className="font-mono text-[11px] text-zinc-500">
            {filteredWiki.length} disiplin için TR/EN ansiklopedik özetler
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {filteredWiki.slice(0, wikiLimit).map((w) => (
              <div
                key={w.slug}
                className="flex flex-col rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/p/${w.slug}`}
                    className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-300"
                  >
                    {w.name}
                  </Link>
                  <div className="flex shrink-0 items-center gap-1 font-mono text-[10px]">
                    {w.tr && (
                      <a
                        href={w.tr.u}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-600 dark:text-sky-300"
                      >
                        TR ↗
                      </a>
                    )}
                    {w.en && (
                      <a
                        href={w.en.u}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded bg-indigo-500/15 px-1.5 py-0.5 text-indigo-600 dark:text-indigo-300"
                      >
                        EN ↗
                      </a>
                    )}
                  </div>
                </div>
                {(w.tr?.intro || w.en?.intro) && (
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {w.tr?.intro || w.en?.intro}
                  </p>
                )}
                <div className="mt-auto pt-3 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                  <span>
                    {w.tr ? `TR: ${(w.tr.ch / 1000).toFixed(1)}K` : "TR: —"} ·{" "}
                    {w.en ? `EN: ${(w.en.ch / 1000).toFixed(1)}K` : "EN: —"} karakter
                  </span>
                  <Link to={`/p/${w.slug}`} className="text-indigo-500 hover:underline">
                    Bölüme git →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          {filteredWiki.length > wikiLimit && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setWikiLimit((v) => v + 60)}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                Daha Fazla Disiplin ({filteredWiki.length - wikiLimit} kaldı)
              </button>
            </div>
          )}
        </section>
      )}

      {/* Lightbox Modal with Prev/Next Keyboard & Button Navigation */}
      {lightbox && lightbox.items[lightbox.index] && (() => {
        const current = lightbox.items[lightbox.index]
        const hasNav = lightbox.items.length > 1
        return (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-950 shadow-2xl"
            >
              <div className="absolute top-3 left-3 z-10 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-200">
                {lightbox.index + 1} / {lightbox.items.length}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black"
                aria-label="Kapat"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative flex max-h-[70vh] min-h-[280px] items-center justify-center bg-zinc-900 p-4">
                {hasNav && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
                          : null,
                      )
                    }
                    className="absolute left-3 z-10 rounded-full bg-black/65 p-2 text-white transition hover:bg-indigo-600"
                    aria-label="Önceki görsel"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
                />
                {hasNav && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null,
                      )
                    }
                    className="absolute right-3 z-10 rounded-full bg-black/65 p-2 text-white transition hover:bg-indigo-600"
                    aria-label="Sonraki görsel"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 p-4 text-xs text-zinc-200">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">{current.title}</div>
                  <div className="text-zinc-400">
                    {current.subtitle} · {current.license}
                  </div>
                </div>
                {current.url && (
                  <a
                    href={current.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    Kaynağa Git <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
