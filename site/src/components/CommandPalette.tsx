import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  BookOpen,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react"
import { foldTurkish, useApp } from "../lib/store"

type SearchKind = "all" | "department" | "faculty" | "module" | "monograph" | "track" | "lab"

interface SearchHit {
  id: string
  kind: Exclude<SearchKind, "all">
  kindLabel: string
  title: string
  subtitle: string
  to: string
  foldedTitle: string
  search: string
  flagship?: boolean
}

const TABS: Array<{ id: SearchKind; label: string }> = [
  { id: "all", label: "Tümü" },
  { id: "department", label: "Bölümler" },
  { id: "faculty", label: "Fakülteler" },
  { id: "module", label: "Ders Modülleri" },
  { id: "monograph", label: "Monograflar" },
  { id: "track", label: "Rotalar" },
  { id: "lab", label: "Kod Lab" },
]

export function CommandPalette() {
  const { catalog, paletteOpen, setPaletteOpen } = useApp()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [kind, setKind] = useState<SearchKind>("all")
  const [activeIdx, setActiveIdx] = useState(0)

  const corpus = useMemo<SearchHit[]>(() => {
    if (!catalog) return []
    const items: SearchHit[] = []

    for (const f of catalog.faculties) {
      items.push({
        id: `fac-${f.key}`,
        kind: "faculty",
        kindLabel: "Fakülte",
        title: f.title,
        subtitle: `${f.dept_count} bölüm · ${f.module_count} modül · ${f.pillar_title}`,
        to: `/directory?faculty=${encodeURIComponent(f.key)}`,
        foldedTitle: foldTurkish(f.title),
        search: foldTurkish(`${f.title} ${f.pillar_title} ${f.summary}`),
      })
      for (const d of f.disciplines) {
        items.push({
          id: `dept-${d.page_slug}`,
          kind: "department",
          kindLabel: d.flagship ? "Amiral 7/7" : "Bölüm",
          title: d.name,
          subtitle: `${d.faculty_title} · ${d.modules} modül · ${d.monographs} monograf`,
          to: `/p/${d.page_slug}`,
          foldedTitle: foldTurkish(d.name),
          search: d.search,
          flagship: d.flagship,
        })
      }
    }

    for (const m of catalog.modules) {
      items.push({
        id: `mod-${m.page_slug}`,
        kind: "module",
        kindLabel: `Kademe ${m.tier}`,
        title: m.title,
        subtitle: `${m.dept_name} · ${m.faculty_title}`,
        to: `/p/${m.page_slug}`,
        foldedTitle: foldTurkish(m.title),
        search: m.search,
      })
    }

    for (const mo of catalog.monographs) {
      items.push({
        id: `mono-${mo.page_slug}`,
        kind: "monograph",
        kindLabel: mo.id,
        title: mo.title,
        subtitle: `${mo.dept_name} · ${mo.faculty_title}`,
        to: `/p/${mo.page_slug}`,
        foldedTitle: foldTurkish(mo.title),
        search: mo.search,
      })
    }

    for (const tr of catalog.tracks) {
      items.push({
        id: `track-${tr.id}`,
        kind: "track",
        kindLabel: tr.code,
        title: tr.title,
        subtitle: `${tr.stop_count} disiplin durağı · ${tr.subtitle}`,
        to: `/p/${tr.page_slug}`,
        foldedTitle: foldTurkish(tr.title),
        search: foldTurkish(`${tr.title} ${tr.subtitle}`),
      })
    }

    for (const lab of catalog.labs) {
      items.push({
        id: `lab-${lab.slug}`,
        kind: "lab",
        kindLabel: lab.lang,
        title: lab.title,
        subtitle: `${lab.dept_name} · ${lab.file_count} kaynak dosya`,
        to: `/p/${lab.page_slug}`,
        foldedTitle: foldTurkish(lab.title),
        search: foldTurkish(`${lab.title} ${lab.lang} ${lab.dept_name}`),
      })
    }

    return items
  }, [catalog])

  const results = useMemo(() => {
    const folded = foldTurkish(query)
    const tokens = folded ? folded.split(/\s+/).filter(Boolean) : []
    const scoped = kind === "all" ? corpus : corpus.filter((item) => item.kind === kind)

    if (tokens.length === 0) {
      return scoped
        .filter((i) => (kind === "all" ? i.flagship || i.kind === "faculty" || i.kind === "track" : true))
        .slice(0, 14)
    }

    return scoped
      .filter((item) => tokens.every((t) => item.search.includes(t)))
      .sort((a, b) => {
        const rank = (x: SearchHit) => {
          if (x.foldedTitle === folded) return 0
          if (x.foldedTitle.startsWith(folded)) return 1
          if (tokens.every((t) => x.foldedTitle.includes(t))) return 2
          return 3
        }
        return rank(a) - rank(b) || a.title.localeCompare(b.title, "tr")
      })
      .slice(0, 20)
  }, [corpus, query, kind])

  useEffect(() => {
    setActiveIdx(0)
  }, [query, kind, paletteOpen])

  useEffect(() => {
    if (paletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 20)
    } else {
      setQuery("")
      setKind("all")
    }
  }, [paletteOpen])

  if (!paletteOpen) return null

  const go = (hit: SearchHit) => {
    setPaletteOpen(false)
    navigate(hit.to)
  }

  const iconFor = (k: SearchHit["kind"]) => {
    switch (k) {
      case "faculty":
        return <Layers className="h-4 w-4 text-indigo-400" />
      case "department":
        return <GraduationCap className="h-4 w-4 text-zinc-400" />
      case "module":
        return <BookOpen className="h-4 w-4 text-emerald-400" />
      case "monograph":
        return <FileText className="h-4 w-4 text-amber-400" />
      case "track":
        return <Compass className="h-4 w-4 text-sky-400" />
      case "lab":
        return <Code2 className="h-4 w-4 text-violet-400" />
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[10vh] backdrop-blur-sm"
      onClick={() => setPaletteOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Hızlı Arama ve Komut Paleti"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setPaletteOpen(false)
              } else if (e.key === "ArrowDown") {
                e.preventDefault()
                setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0))
              } else if (e.key === "ArrowUp") {
                e.preventDefault()
                setActiveIdx((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
              } else if (e.key === "Enter" && results[activeIdx]) {
                e.preventDefault()
                go(results[activeIdx])
              }
            }}
            placeholder="374 bölüm, 21 fakülte, 156 ders modülü veya 50 monografta ara..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
          />
          <button
            type="button"
            onClick={() => setPaletteOpen(false)}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            aria-label="Kapat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-zinc-200 px-4 py-2 dark:border-zinc-800/80">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setKind(t.id)}
              className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                kind === t.id
                  ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                  : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Sparkles className="mb-2 h-5 w-5 text-zinc-400" />
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Eşleşen sonuç bulunamadı
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Farklı bir anahtar kelime deneyin (örn: bilgisayar, hukuk, kuantum, tıp).
              </p>
            </div>
          ) : (
            results.map((hit, idx) => (
              <button
                key={hit.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => go(hit)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                  idx === activeIdx
                    ? "bg-zinc-100 dark:bg-zinc-900"
                    : "hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
                }`}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                  {iconFor(hit.kind)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {hit.title}
                  </div>
                  <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {hit.subtitle}
                  </div>
                </div>
                <span className="shrink-0 rounded-md border border-zinc-200 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  {hit.kindLabel}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-zinc-300 px-1 py-0.5 font-mono text-[10px] dark:border-zinc-700">
                ↑↓
              </kbd>{" "}
              Gezin
            </span>
            <span>
              <kbd className="rounded border border-zinc-300 px-1 py-0.5 font-mono text-[10px] dark:border-zinc-700">
                Enter
              </kbd>{" "}
              Aç
            </span>
            <span>
              <kbd className="rounded border border-zinc-300 px-1 py-0.5 font-mono text-[10px] dark:border-zinc-700">
                Esc
              </kbd>{" "}
              Kapat
            </span>
          </div>
          <span className="font-mono">{results.length} sonuç</span>
        </div>
      </div>
    </div>
  )
}
