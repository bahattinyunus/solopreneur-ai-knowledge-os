import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  FileText,
  GitCompareArrows,
  Link2,
  Sparkles,
} from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"
import { copyToClipboard } from "../lib/citations"

const TIER_CODES = ["00", "01", "02", "03", "04", "05", "06"]

const PRESETS: Array<{ label: string; slugs: string[] }> = [
  {
    label: "Bilgisayar · Yazılım · Yapay Zeka",
    slugs: ["bilgisayar_muhendisligi", "yazilim_muhendisligi", "yapay_zeka_ve_veri_muhendisligi"],
  },
  {
    label: "Tıp · Eczacılık · Diş Hekimliği",
    slugs: ["tip", "eczacilik", "dis_hekimligi"],
  },
  {
    label: "Hukuk · İktisat · Siyaset Bilimi",
    slugs: ["hukuk", "iktisat", "siyaset_bilimi_ve_kamu_yonetimi"],
  },
  {
    label: "Mimarlık · İç Mimarlık · End. Tasarım",
    slugs: ["mimarlik", "ic_mimarlik", "endustriyel_tasarim"],
  },
]

function resolveImg(src?: string): string {
  if (!src) return ""
  return src.startsWith("http") ? src : `./assets/${src}`
}

export function ComparePage() {
  const { catalog, uniDisciplines } = useApp()
  const { openAiWithPrompt, pushToast } = usePlatform()
  const [searchParams, setSearchParams] = useSearchParams()
  const [copied, setCopied] = useState(false)

  const defaultA =
    uniDisciplines.find((d) => d.slug === "bilgisayar_muhendisligi")?.page_slug ||
    uniDisciplines[0]?.page_slug ||
    ""
  const defaultB =
    uniDisciplines.find((d) => d.slug === "yazilim_muhendisligi")?.page_slug ||
    uniDisciplines[1]?.page_slug ||
    ""

  const [slugA, setSlugA] = useState(() => {
    const p = searchParams.get("a")
    return p && uniDisciplines.some((d) => d.page_slug === p) ? p : defaultA
  })
  const [slugB, setSlugB] = useState(() => {
    const p = searchParams.get("b")
    return p && uniDisciplines.some((d) => d.page_slug === p) ? p : defaultB
  })
  const [slugC, setSlugC] = useState(() => {
    const p = searchParams.get("c")
    return p && uniDisciplines.some((d) => d.page_slug === p) ? p : ""
  })

  useEffect(() => {
    const next = new URLSearchParams()
    if (slugA) next.set("a", slugA)
    if (slugB) next.set("b", slugB)
    if (slugC) next.set("c", slugC)
    setSearchParams(next, { replace: true })
  }, [slugA, slugB, slugC, setSearchParams])

  const selected = useMemo(
    () =>
      [slugA, slugB, slugC]
        .filter(Boolean)
        .map((s) => uniDisciplines.find((d) => d.page_slug === s))
        .filter((d): d is NonNullable<typeof d> => Boolean(d)),
    [slugA, slugB, slugC, uniDisciplines],
  )

  const sortedOptions = useMemo(
    () => [...uniDisciplines].sort((a, b) => a.name.localeCompare(b.name, "tr")),
    [uniDisciplines],
  )

  const enriched = useMemo(() => {
    if (!catalog) return []
    return selected.map((d) => {
      const mods = catalog.modules.filter((m) => m.dept_page_slug === d.page_slug)
      const monos = catalog.monographs.filter((m) => m.dept_page_slug === d.page_slug)
      const totalReadMin =
        mods.reduce((acc, m) => acc + (m.read_min || 0), 0) +
        monos.reduce((acc, m) => acc + (m.read_min || 0), 0)
      const tierCounts: Record<string, number> = {}
      for (const code of TIER_CODES) tierCounts[code] = 0
      for (const m of mods) {
        if (m.tier in tierCounts) tierCounts[m.tier] += 1
      }
      const samples = [
        ...monos.slice(0, 1).map((m) => ({ kind: "mono" as const, title: m.title, slug: m.page_slug, badge: m.id })),
        ...mods.slice(0, 3 - Math.min(1, monos.length)).map((m) => ({
          kind: "mod" as const,
          title: m.title,
          slug: m.page_slug,
          badge: m.tier,
        })),
      ]
      return { dept: d, totalReadMin, tierCounts, samples }
    })
  }, [selected, catalog])

  const resolvedPresets = useMemo(
    () =>
      PRESETS.map((p) => {
        const hits = p.slugs
          .map((s) => uniDisciplines.find((d) => d.slug === s)?.page_slug || "")
          .filter(Boolean)
        return { label: p.label, slugs: hits }
      }).filter((p) => p.slugs.length >= 2),
    [uniDisciplines],
  )

  const handleCopyShareLink = async () => {
    const ok = await copyToClipboard(window.location.href)
    if (ok) {
      setCopied(true)
      pushToast("Karşılaştırma bağlantısı panoya kopyalandı.", "success")
      window.setTimeout(() => setCopied(false), 1800)
    } else {
      pushToast("Bağlantı kopyalanamadı.", "info")
    }
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
            <GitCompareArrows className="h-3.5 w-3.5" />
            <span>Karar Destek Aracı</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Bölüm Karşılaştır
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            {uniDisciplines.length} üniversite bölümünden 2 veya 3 tanesini seçerek fakülte, derece,
            kademe dağılımı, okuma süresi ve örnek içeriklerle yan yana kıyasla.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopyShareLink()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Link2 className="h-3.5 w-3.5" />}
            <span>{copied ? "Kopyalandı" : "Bağlantıyı Kopyala"}</span>
          </button>

          {selected.length >= 2 && (
            <button
              type="button"
              onClick={() =>
                openAiWithPrompt(`${selected.map((d) => d.name).join(" vs ")} karşılaştır`)
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI ile Yorumla</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Presets */}
      {resolvedPresets.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Hızlı Kıyas:
          </span>
          {resolvedPresets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setSlugA(p.slugs[0] || "")
                setSlugB(p.slugs[1] || "")
                setSlugC(p.slugs[2] || "")
              }}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-indigo-300"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Selectors */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "1. Bölüm", value: slugA, onChange: setSlugA, optional: false },
          { label: "2. Bölüm", value: slugB, onChange: setSlugB, optional: false },
          { label: "3. Bölüm (Opsiyonel)", value: slugC, onChange: setSlugC, optional: true },
        ].map((sel) => (
          <div
            key={sel.label}
            className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              {sel.label}
            </label>
            <select
              value={sel.value}
              onChange={(e) => sel.onChange(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-950"
            >
              {sel.optional && <option value="">— Seçilmedi —</option>}
              {sortedOptions.map((d) => (
                <option key={d.page_slug} value={d.page_slug}>
                  {d.name} ({d.degree_level === "onlisans" ? "MYO" : "Lisans"})
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Comparison Matrix */}
      {enriched.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60">
                <th className="w-44 p-4 align-bottom font-mono text-[11px] uppercase text-zinc-400">
                  Kriter
                </th>
                {enriched.map(({ dept: d }) => (
                  <th key={d.page_slug} className="p-4 align-top">
                    {d.image && (
                      <div className="mb-2.5 h-20 overflow-hidden rounded-xl bg-zinc-900">
                        <img
                          src={resolveImg(d.image)}
                          alt={d.name}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const fb = resolveImg(d.fallback_image)
                            if (fb && e.currentTarget.src !== fb) {
                              e.currentTarget.src = fb
                            }
                          }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {d.name}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              <tr>
                <td className="p-4 font-medium text-zinc-500">Fakülte / MYO</td>
                {enriched.map(({ dept: d }) => (
                  <td key={d.page_slug} className="p-4">
                    {d.uni_group_title}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Derece Düzeyi</td>
                {enriched.map(({ dept: d }) => (
                  <td key={d.page_slug} className="p-4 font-mono">
                    {d.degree_level === "onlisans" ? "Ön Lisans (2 Yıl)" : "Lisans (4 Yıl)"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">00–06 Kademe</td>
                {enriched.map(({ dept: d }) => (
                  <td key={d.page_slug} className="p-4 font-mono">
                    {d.tier_count}/7 {d.flagship && "· AMİRAL"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Tam Ders Modülü</td>
                {enriched.map(({ dept: d }) => (
                  <td key={d.page_slug} className="p-4 font-mono text-base font-bold text-indigo-500">
                    {d.modules}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Araştırma Monografı</td>
                {enriched.map(({ dept: d }) => (
                  <td key={d.page_slug} className="p-4 font-mono text-base font-bold text-amber-500">
                    {d.monographs}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Tahmini Okuma Süresi</td>
                {enriched.map(({ dept: d, totalReadMin }) => (
                  <td key={d.page_slug} className="p-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                      <Clock className="h-3.5 w-3.5 text-sky-500" />
                      {totalReadMin >= 60
                        ? `~${Math.floor(totalReadMin / 60)} sa ${totalReadMin % 60} dk`
                        : `~${totalReadMin} dk`}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">00–06 Modül Dağılımı</td>
                {enriched.map(({ dept: d, tierCounts }) => (
                  <td key={d.page_slug} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {TIER_CODES.map((code) => {
                        const cnt = tierCounts[code] || 0
                        return (
                          <span
                            key={code}
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                              cnt > 0
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                                : "bg-zinc-100 text-zinc-400 dark:bg-zinc-800"
                            }`}
                          >
                            {code}:{cnt}
                          </span>
                        )
                      })}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 align-top font-medium text-zinc-500">Örnek Modül &amp; Monograf</td>
                {enriched.map(({ dept: d, samples }) => (
                  <td key={d.page_slug} className="p-4 align-top">
                    {samples.length === 0 ? (
                      <span className="text-zinc-400">—</span>
                    ) : (
                      <ul className="space-y-1.5">
                        {samples.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/p/${s.slug}`}
                              className="group inline-flex items-start gap-1.5 text-[11px] font-medium text-zinc-700 hover:text-indigo-500 dark:text-zinc-300"
                            >
                              {s.kind === "mono" ? (
                                <FileText className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" />
                              ) : (
                                <BookOpen className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
                              )}
                              <span className="line-clamp-1">{s.title}</span>
                              <span className="shrink-0 font-mono text-[9px] text-zinc-400">
                                {s.badge}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Müfredat &amp; Sınav</td>
                {enriched.map(({ dept: d }) => (
                  <td key={d.page_slug} className="p-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/p/${d.page_slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-indigo-500 hover:underline"
                      >
                        <span>Bölümü Aç</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={`/ai?tab=quiz&dept=${encodeURIComponent(d.page_slug)}`}
                        className="font-mono text-[11px] text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        Quiz →
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
