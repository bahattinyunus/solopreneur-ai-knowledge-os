import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Bookmark, CheckCircle2, RotateCcw, Search } from "lucide-react"
import { foldTurkish, useApp } from "../lib/store"

type SortKey = "flagship" | "alpha" | "modules"

function resolveImg(src?: string): string {
  if (!src) return ""
  return src.startsWith("http") ? src : `./assets/${src}`
}

export function DirectoryPage() {
  const { catalog, uniDisciplines, isBookmarked, isCompleted } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()

  const activeGroup = searchParams.get("group") || "all"
  const activeDegree = searchParams.get("degree") || (activeGroup === "onlisans" ? "onlisans" : "all")
  const flagshipOnly = searchParams.get("flagship") === "1"

  const [query, setQuery] = useState(searchParams.get("q") || "")
  const [modulesOnly, setModulesOnly] = useState(false)
  const [monosOnly, setMonosOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortKey>("flagship")

  if (!catalog) return null

  const filtered = useMemo(() => {
    const folded = foldTurkish(query)
    const tokens = folded ? folded.split(/\s+/).filter(Boolean) : []

    const list = uniDisciplines.filter((d) => {
      if (activeDegree !== "all" && d.degree_level !== activeDegree) return false
      if (activeGroup !== "all" && d.uni_group !== activeGroup) return false
      if (flagshipOnly && !d.flagship) return false
      if (modulesOnly && d.modules === 0) return false
      if (monosOnly && d.monographs === 0) return false
      if (tokens.length > 0 && !tokens.every((t) => d.search.includes(t))) return false
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === "alpha") return a.name.localeCompare(b.name, "tr")
      if (sortBy === "modules") return b.modules - a.modules || a.name.localeCompare(b.name, "tr")
      return (
        Number(b.monographs > 0) - Number(a.monographs > 0) ||
        Number(b.flagship) - Number(a.flagship) ||
        b.modules - a.modules ||
        a.name.localeCompare(b.name, "tr")
      )
    })
  }, [uniDisciplines, activeDegree, activeGroup, flagshipOnly, modulesOnly, monosOnly, query, sortBy])

  const updateParam = (key: string, val: string | null) => {
    const next = new URLSearchParams(searchParams)
    if (!val || val === "all" || val === "0") next.delete(key)
    else next.set(key, val)
    if (key === "degree") next.delete("group")
    if (key === "group" && val && val !== "all") {
      next.delete("degree")
    }
    setSearchParams(next, { replace: true })
  }

  const resetAll = () => {
    setQuery("")
    setModulesOnly(false)
    setMonosOnly(false)
    setSortBy("flagship")
    setSearchParams({}, { replace: true })
  }

  const selectedGroupObj =
    activeGroup !== "all" ? catalog.uni_groups.find((g) => g.id === activeGroup) : null
  const visibleGroups =
    activeDegree === "all"
      ? catalog.uni_groups
      : catalog.uni_groups.filter((g) => g.degree_level === activeDegree)

  return (
    <div className="space-y-6 pb-12">
      {/* Header + Degree Level Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
            Üniversite Bölümleri Dizini
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {selectedGroupObj
              ? selectedGroupObj.title
              : activeDegree === "lisans"
                ? `Lisans Bölümleri (${catalog.stats.lisans})`
                : activeDegree === "onlisans"
                  ? `Ön Lisans / MYO Programları (${catalog.stats.onlisans})`
                  : `Tüm Üniversite Bölümleri (${catalog.stats.uni_disciplines})`}
          </h1>
          {selectedGroupObj?.subtitle && (
            <p className="mt-1 max-w-2xl text-xs text-zinc-500 dark:text-zinc-400">
              {selectedGroupObj.subtitle}
            </p>
          )}
        </div>

        {/* Degree Level Segmented Control */}
        <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100/70 p-0.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          {[
            { id: "all", label: `Tümü (${catalog.stats.uni_disciplines})` },
            { id: "lisans", label: `Lisans (${catalog.stats.lisans})` },
            { id: "onlisans", label: `Ön Lisans (${catalog.stats.onlisans})` },
          ].map((tab) => {
            const active = activeGroup === "all" && activeDegree === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => updateParam("degree", tab.id)}
                className={`rounded-md px-3 py-1.5 font-medium transition ${
                  active
                    ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Faculty / MYO Visual Banner */}
      {selectedGroupObj && (
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <img
            src={`./assets/${selectedGroupObj.image}`}
            alt={selectedGroupObj.title}
            className="h-36 w-full object-cover sm:h-44"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" />
          <div className="absolute right-5 bottom-4 left-5 text-white">
            <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-xs">
              {selectedGroupObj.code} ·{" "}
              {selectedGroupObj.degree_level === "onlisans" ? "MESLEK YÜKSEKOKULU" : "LİSANS FAKÜLTESİ"}
            </span>
            <h2 className="mt-1.5 text-lg font-bold sm:text-xl">{selectedGroupObj.title}</h2>
            <p className="mt-0.5 text-xs text-white/80">{selectedGroupObj.subtitle}</p>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Bölüm adına göre anında süz (örn: bilgisayar, tıp, hukuk, iktisat)..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Sıralama"
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            <option value="flagship">Amiral Önce</option>
            <option value="alpha">Alfabetik (A–Z)</option>
            <option value="modules">En Çok Modül</option>
          </select>

          <span className="font-mono text-xs text-zinc-500">
            <strong className="text-zinc-900 dark:text-zinc-100">{filtered.length}</strong> sonuç
          </span>
        </div>

        {/* 9 University Group Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateParam("group", "all")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                activeGroup === "all"
                  ? "bg-indigo-600 text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              }`}
            >
              Tüm Alanlar
            </button>
            {visibleGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => updateParam("group", g.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  activeGroup === g.id
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                }`}
              >
                {g.title.replace(" Fakültesi", "").replace(" MYO", "")} ({g.dept_count})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateParam("flagship", flagshipOnly ? null : "1")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                flagshipOnly
                  ? "bg-amber-500/20 text-amber-600 ring-1 ring-amber-500/40 dark:text-amber-300"
                  : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              }`}
            >
              Amiral (7/7)
            </button>
            <button
              type="button"
              onClick={() => setModulesOnly((v) => !v)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                modulesOnly
                  ? "bg-emerald-500/20 text-emerald-600 ring-1 ring-emerald-500/40 dark:text-emerald-300"
                  : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              }`}
            >
              Modüllü
            </button>
            <button
              type="button"
              onClick={() => setMonosOnly((v) => !v)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                monosOnly
                  ? "bg-sky-500/20 text-sky-600 ring-1 ring-sky-500/40 dark:text-sky-300"
                  : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              }`}
            >
              Monograflı
            </button>
            {(activeGroup !== "all" ||
              activeDegree !== "all" ||
              flagshipOnly ||
              modulesOnly ||
              monosOnly ||
              query) && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Sıfırla</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 py-16 text-center dark:border-zinc-800">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Seçili filtrelere uyan üniversite bölümü bulunamadı.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-3 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => {
            const bm = isBookmarked(d.page_slug)
            const done = isCompleted(d.page_slug)
            return (
              <Link
                key={d.page_slug}
                to={`/p/${d.page_slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
              >
                {d.image && (
                  <div className="relative h-28 overflow-hidden bg-zinc-900">
                    <img
                      src={resolveImg(d.image)}
                      alt={d.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const fb = resolveImg(d.fallback_image)
                        if (fb && e.currentTarget.src !== fb) {
                          e.currentTarget.src = fb
                        }
                      }}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <div className="absolute right-2.5 bottom-2 flex items-center gap-1">
                      {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                      {bm && <Bookmark className="h-3.5 w-3.5 fill-indigo-400 text-indigo-400" />}
                      {d.flagship ? (
                        <span className="rounded bg-amber-500/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-950">
                          7/7
                        </span>
                      ) : (
                        <span className="rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur-xs">
                          {d.degree_level === "onlisans" ? "MYO" : "Lisans"}
                        </span>
                      )}
                    </div>
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                      {d.name}
                    </span>
                    <div className="mt-1 truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {d.uni_group_title}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                    <span>{d.tier_count}/7 Kademe</span>
                    <span>·</span>
                    <span>{d.modules} Modül</span>
                    <span>·</span>
                    <span>{d.monographs} Monograf</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
