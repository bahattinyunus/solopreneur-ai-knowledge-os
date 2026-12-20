import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Clock, FileText, Search } from "lucide-react"
import { foldTurkish, useApp } from "../lib/store"

export function MonographsPage() {
  const { catalog } = useApp()
  const [query, setQuery] = useState("")
  const [pillar, setPillar] = useState("all")

  if (!catalog) return null

  const filtered = useMemo(() => {
    const folded = foldTurkish(query)
    const tokens = folded ? folded.split(/\s+/).filter(Boolean) : []
    return catalog.monographs.filter((m) => {
      if (pillar !== "all" && m.pillar_id !== pillar) return false
      if (tokens.length > 0 && !tokens.every((t) => m.search.includes(t))) return false
      return true
    })
  }, [catalog.monographs, query, pillar])

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-500">
            İleri Araştırma Kütüphanesi
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {catalog.stats.monographs} Araştırma Monografı
          </h1>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          {filtered.length} / {catalog.monographs.length} monograf
        </span>
      </div>

      <div className="flex flex-wrap gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Monograf başlığı, konu veya bölüm ara..."
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
          />
        </div>
        <select
          value={pillar}
          onChange={(e) => setPillar(e.target.value)}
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

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((m) => (
          <Link
            key={m.page_slug}
            to={`/p/${m.page_slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-600 dark:text-amber-400">
                  {m.id}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Clock className="h-3 w-3" /> ~{m.read_min} dk
                </span>
              </div>
              <h2 className="mt-2.5 text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                {m.title}
              </h2>
              {m.focus && (
                <p className="mt-1.5 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {m.focus}
                </p>
              )}
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
              <FileText className="h-3.5 w-3.5 shrink-0 opacity-70" />
              <span className="truncate">
                {m.dept_name} · {m.faculty_title}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
