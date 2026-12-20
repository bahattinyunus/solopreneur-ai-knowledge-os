import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { BookOpen, Clock, Search } from "lucide-react"
import { foldTurkish, useApp } from "../lib/store"

const PAGE_SIZE = 48

export function ModulesPage() {
  const { catalog } = useApp()
  const [query, setQuery] = useState("")
  const [tier, setTier] = useState("all")
  const [pillar, setPillar] = useState("all")
  const [uniGroup, setUniGroup] = useState("all")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [query, tier, pillar, uniGroup])

  if (!catalog) return null

  const filtered = useMemo(() => {
    const folded = foldTurkish(query)
    const tokens = folded ? folded.split(/\s+/).filter(Boolean) : []
    return catalog.modules.filter((m) => {
      if (tier !== "all" && m.tier !== tier) return false
      if (pillar !== "all" && m.pillar_id !== pillar) return false
      if (uniGroup !== "all" && (m.uni_group || "diger") !== uniGroup) return false
      if (tokens.length > 0 && !tokens.every((t) => m.search.includes(t))) return false
      return true
    })
  }, [catalog.modules, query, tier, pillar, uniGroup])

  const shown = filtered.slice(0, visibleCount)
  const remaining = Math.max(0, filtered.length - shown.length)

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
            00–06 Müfredat Arşivi
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {catalog.stats.course_modules.toLocaleString("tr-TR")} Tam Ders Modülü
          </h1>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          {filtered.length.toLocaleString("tr-TR")} / {catalog.modules.length.toLocaleString("tr-TR")} modül
        </span>
      </div>

      {/* Filters */}
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="flex flex-wrap gap-2.5">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ders modülü, bölüm veya fakülte ara..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
          <select
            value={uniGroup}
            onChange={(e) => setUniGroup(e.target.value)}
            aria-label="Fakülte veya MYO Filtresi"
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-950"
          >
            <option value="all">Tüm Fakülte &amp; MYO</option>
            {catalog.uni_groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.code} · {g.title}
              </option>
            ))}
            <option value="diger">Diğer Kaynaklar</option>
          </select>
          <select
            value={pillar}
            onChange={(e) => setPillar(e.target.value)}
            aria-label="Bilim Alanı Filtresi"
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-950"
          >
            <option value="all">Tüm Bilim Alanları</option>
            {catalog.pillars.map((p) => (
              <option key={p.id} value={p.id}>
                {p.code}. {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTier("all")}
            className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium ${
              tier === "all"
                ? "bg-indigo-600 text-white"
                : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
            }`}
          >
            Tüm Kademeler
          </button>
          {catalog.tiers.map((t) => (
            <button
              key={t.code}
              type="button"
              onClick={() => setTier(t.code)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium ${
                tier === t.code
                  ? "bg-indigo-600 text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              }`}
            >
              {t.code} · {t.label.split(" ")[0]} ({t.module_count.toLocaleString("tr-TR")})
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {shown.map((m) => (
          <Link
            key={m.page_slug}
            to={`/p/${m.page_slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  KADEME {m.tier}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Clock className="h-3 w-3" /> ~{m.read_min} dk
                </span>
              </div>
              <h2 className="mt-2.5 text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                {m.title}
              </h2>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
              <BookOpen className="h-3.5 w-3.5 shrink-0 opacity-70" />
              <span className="truncate">
                {m.dept_name} · {m.uni_group_title || m.faculty_title}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {remaining > 0 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
            className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-800 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
          >
            Daha Fazla Göster ({remaining.toLocaleString("tr-TR")} modül kaldı)
          </button>
        </div>
      )}
    </div>
  )
}
