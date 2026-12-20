import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { ArrowRight, Code2, Compass, FileCode2, Search } from "lucide-react"
import { foldTurkish, useApp } from "../lib/store"

type ExtraTab = "research" | "career" | "meta" | "tracks" | "labs" | "guides"

export function ExtrasPage() {
  const { catalog, extraDisciplines } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = (searchParams.get("tab") as ExtraTab) || "research"
  const [query, setQuery] = useState("")

  if (!catalog) return null

  const researchItems = useMemo(
    () => extraDisciplines.filter((d) => d.faculty_key === "ozel_arastirma_alanlari"),
    [extraDisciplines],
  )
  const careerItems = useMemo(
    () => extraDisciplines.filter((d) => d.faculty_key === "kariyer_ve_sertifikasyonlar"),
    [extraDisciplines],
  )
  const metaItems = useMemo(
    () =>
      extraDisciplines.filter(
        (d) =>
          d.faculty_key === "meta_yetkinlikler_ve_gelisim" ||
          d.faculty_key === "epistemik" ||
          d.faculty_key === "genel",
      ),
    [extraDisciplines],
  )

  const tabs: Array<{ id: ExtraTab; label: string; count: number }> = [
    { id: "research", label: "Özel & Sınır Araştırma", count: researchItems.length },
    { id: "career", label: "Kariyer & Sertifikasyon", count: careerItems.length },
    { id: "meta", label: "Meta-Yetkinlik & Epistemoloji", count: metaItems.length },
    { id: "tracks", label: "Polimatik Rotalar", count: catalog.tracks.length },
    { id: "labs", label: "Kod Laboratuvarları", count: catalog.labs.length },
    {
      id: "guides",
      label: "Rehberler & Zihinsel Modeller",
      count: catalog.core_guides.length + catalog.extra_docs.length,
    },
  ]

  const setTab = (id: ExtraTab) => {
    setQuery("")
    setSearchParams({ tab: id }, { replace: true })
  }

  const folded = foldTurkish(query)
  const filterBySearch = <T extends { search?: string; title?: string; name?: string }>(arr: T[]) => {
    if (!folded) return arr
    const tokens = folded.split(/\s+/).filter(Boolean)
    return arr.filter((item) => {
      const hay = item.search || foldTurkish(`${item.title || ""} ${item.name || ""}`)
      return tokens.every((t) => hay.includes(t))
    })
  }

  const renderCardList = (items: typeof researchItems) => {
    const visible = filterBySearch(items)
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((d) => (
          <Link
            key={d.page_slug}
            to={`/p/${d.page_slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
          >
            <div>
              <div className="text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                {d.name}
              </div>
              <div className="mt-1 truncate text-xs text-zinc-500">{d.uni_group_title}</div>
            </div>
            <div className="mt-3 font-mono text-[11px] text-zinc-400">
              {d.modules} modül · {d.monographs} monograf
            </div>
          </Link>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          Üniversite Bölümleri Dışı Kaynaklar
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Diğer Kaynaklar
        </h1>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Özel araştırma alanları, kariyer sertifikasyonları, meta-yetkinlikler, polimatik rotalar,
          kod laboratuvarları ve sistem rehberleri burada toplanır.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              activeTab === t.id
                ? "bg-indigo-600 text-white"
                : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {t.label} <span className="ml-1 font-mono text-[10px] opacity-80">{t.count}</span>
          </button>
        ))}
      </div>

      {/* Search for list tabs */}
      {(activeTab === "research" || activeTab === "career" || activeTab === "meta") && (
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bu sekmede ara..."
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
          />
        </div>
      )}

      {activeTab === "research" && renderCardList(researchItems)}
      {activeTab === "career" && renderCardList(careerItems)}
      {activeTab === "meta" && renderCardList(metaItems)}

      {activeTab === "tracks" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {catalog.tracks.map((tr) => (
            <div
              key={tr.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-sky-500">
                  <span>{tr.code}</span>
                  <span>{tr.stop_count} durak</span>
                </div>
                <Link
                  to={`/p/${tr.page_slug}`}
                  className="mt-2 block text-base font-semibold text-zinc-900 hover:text-indigo-500 dark:text-zinc-100"
                >
                  {tr.title}
                </Link>
                <p className="mt-1 text-xs text-zinc-500">{tr.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tr.stops.map((s) => (
                    <Link
                      key={s.page_slug}
                      to={`/p/${s.page_slug}`}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                to={`/p/${tr.page_slug}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Rotayı Aç</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}

      {activeTab === "labs" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {catalog.labs.map((lab) => (
            <Link
              key={lab.slug}
              to={`/p/${lab.page_slug}`}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded bg-violet-500/15 px-2 py-0.5 font-semibold text-violet-600 dark:text-violet-300">
                    <Code2 className="h-3 w-3" /> {lab.lang}
                  </span>
                  <span className="text-zinc-400">{lab.file_count} dosya</span>
                </div>
                <h2 className="mt-2.5 text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                  {lab.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  {lab.dept_name} · {lab.faculty_title}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {lab.files.slice(0, 4).map((fn) => (
                  <span
                    key={fn}
                    className="inline-flex items-center gap-1 rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                  >
                    <FileCode2 className="h-2.5 w-2.5" /> {fn}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}

      {activeTab === "guides" && (
        <div className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">Sistem &amp; Çekirdek Rehberler</h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.core_guides.map((g) => (
                <Link
                  key={g.page_slug}
                  to={`/p/${g.page_slug}`}
                  className="rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                >
                  <div className="text-sm font-semibold">{g.title}</div>
                  <div className="mt-1 text-xs text-zinc-500">{g.subtitle}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold">Ek Alan Rehberleri ({catalog.extra_docs.length})</h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.extra_docs.map((ex) => (
                <Link
                  key={ex.slug}
                  to={`/p/${ex.page_slug}`}
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                >
                  <div className="text-sm font-medium">{ex.title}</div>
                  <div className="mt-0.5 truncate text-xs text-zinc-500">
                    {ex.dept_name} · {ex.faculty_title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
