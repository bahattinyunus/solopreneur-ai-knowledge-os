import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Bookmark, CheckCircle2, RotateCcw, Search } from "lucide-react"
import { foldTurkish, useApp } from "../lib/store"

type SortKey = "flagship" | "alpha" | "modules"

export function DirectoryPage() {
  const { catalog, allDisciplines, isBookmarked, isCompleted } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()

  const activePillar = searchParams.get("pillar") || "all"
  const activeFaculty = searchParams.get("faculty") || "all"
  const flagshipOnly = searchParams.get("flagship") === "1"

  const [query, setQuery] = useState(searchParams.get("q") || "")
  const [modulesOnly, setModulesOnly] = useState(false)
  const [monosOnly, setMonosOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortKey>("flagship")

  if (!catalog) return null

  const availableFaculties = useMemo(
    () =>
      activePillar === "all"
        ? catalog.faculties
        : catalog.faculties.filter((f) => f.pillar_id === activePillar),
    [catalog.faculties, activePillar],
  )

  const filtered = useMemo(() => {
    const folded = foldTurkish(query)
    const tokens = folded ? folded.split(/\s+/).filter(Boolean) : []

    const list = allDisciplines.filter((d) => {
      if (activePillar !== "all" && d.pillar_id !== activePillar) return false
      if (activeFaculty !== "all" && d.faculty_key !== activeFaculty) return false
      if (flagshipOnly && !d.flagship) return false
      if (modulesOnly && d.modules === 0) return false
      if (monosOnly && d.monographs === 0) return false
      if (tokens.length > 0 && !tokens.every((t) => d.search.includes(t))) return false
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === "alpha") return a.name.localeCompare(b.name, "tr")
      if (sortBy === "modules") return b.modules - a.modules || a.name.localeCompare(b.name, "tr")
      return Number(b.flagship) - Number(a.flagship) || a.name.localeCompare(b.name, "tr")
    })
  }, [allDisciplines, activePillar, activeFaculty, flagshipOnly, modulesOnly, monosOnly, query, sortBy])

  const updateParam = (key: string, val: string | null) => {
    const next = new URLSearchParams(searchParams)
    if (!val || val === "all" || val === "0") next.delete(key)
    else next.set(key, val)
    if (key === "pillar") next.delete("faculty")
    setSearchParams(next, { replace: true })
  }

  const resetAll = () => {
    setQuery("")
    setModulesOnly(false)
    setMonosOnly(false)
    setSortBy("flagship")
    setSearchParams({}, { replace: true })
  }

  const selectedFacultyObj =
    activeFaculty !== "all" ? catalog.faculties.find((f) => f.key === activeFaculty) : null

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
            Akademik Bölüm Dizini
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {selectedFacultyObj ? selectedFacultyObj.title : "374 Akademik Bölüm"}
          </h1>
          {selectedFacultyObj?.summary && (
            <p className="mt-1 max-w-2xl text-xs text-zinc-500 dark:text-zinc-400">
              {selectedFacultyObj.summary}
            </p>
          )}
        </div>
        <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <strong className="text-zinc-900 dark:text-zinc-100">{filtered.length}</strong> /{" "}
          {allDisciplines.length} bölüm
        </div>
      </div>

      {/* Filter Bar */}
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Bölüm veya fakülte adına göre anında süz..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <select
            value={activeFaculty}
            onChange={(e) => updateParam("faculty", e.target.value)}
            aria-label="Fakülte seç"
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            <option value="all">Tüm Fakülteler ({availableFaculties.length})</option>
            {availableFaculties.map((f) => (
              <option key={f.key} value={f.key}>
                {f.title} ({f.dept_count})
              </option>
            ))}
          </select>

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
        </div>

        {/* Pillar Pills & Facet Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateParam("pillar", "all")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                activePillar === "all"
                  ? "bg-indigo-600 text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              }`}
            >
              Tümü
            </button>
            {catalog.pillars.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => updateParam("pillar", p.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  activePillar === p.id
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                }`}
              >
                {p.code}. {p.title.split(",")[0].split(" ve ")[0]}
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
            {(activePillar !== "all" ||
              activeFaculty !== "all" ||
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
            Seçili filtrelere uyan bölüm bulunamadı.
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
                className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                      {d.name}
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                      {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                      {bm && <Bookmark className="h-3.5 w-3.5 fill-indigo-500 text-indigo-500" />}
                      {d.flagship && (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                          7/7
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-1 truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {d.faculty_title}
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <span>{d.tier_count}/7 Kademe</span>
                  <span>·</span>
                  <span>{d.modules} Modül</span>
                  <span>·</span>
                  <span>{d.monographs} Monograf</span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
