import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, GitCompareArrows, Sparkles } from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"

export function ComparePage() {
  const { uniDisciplines } = useApp()
  const { openAiWithPrompt } = usePlatform()

  const defaultA =
    uniDisciplines.find((d) => d.slug === "bilgisayar_muhendisligi")?.page_slug ||
    uniDisciplines[0]?.page_slug ||
    ""
  const defaultB =
    uniDisciplines.find((d) => d.slug === "yazilim_muhendisligi")?.page_slug ||
    uniDisciplines[1]?.page_slug ||
    ""

  const [slugA, setSlugA] = useState(defaultA)
  const [slugB, setSlugB] = useState(defaultB)
  const [slugC, setSlugC] = useState("")

  const selected = [slugA, slugB, slugC]
    .filter(Boolean)
    .map((s) => uniDisciplines.find((d) => d.page_slug === s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))

  const sortedOptions = [...uniDisciplines].sort((a, b) => a.name.localeCompare(b.name, "tr"))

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
            309 üniversite bölümünden 2 veya 3 tanesini seçerek fakülte, derece, ders modülü ve
            monograf yoğunluğuna göre yan yana kıyasla.
          </p>
        </div>

        {selected.length >= 2 && (
          <button
            type="button"
            onClick={() =>
              openAiWithPrompt(`${selected[0].name} vs ${selected[1].name} karşılaştır`)
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI ile Yorumla</span>
          </button>
        )}
      </div>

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
      {selected.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60">
                <th className="p-4 font-mono text-[11px] uppercase text-zinc-400">Kriter</th>
                {selected.map((d) => (
                  <th key={d.page_slug} className="p-4 text-sm font-semibold text-zinc-950 dark:text-white">
                    {d.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              <tr>
                <td className="p-4 font-medium text-zinc-500">Fakülte / MYO</td>
                {selected.map((d) => (
                  <td key={d.page_slug} className="p-4">
                    {d.uni_group_title}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Derece Düzeyi</td>
                {selected.map((d) => (
                  <td key={d.page_slug} className="p-4 font-mono">
                    {d.degree_level === "onlisans" ? "Ön Lisans (2 Yıl)" : "Lisans (4 Yıl)"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">00–06 Kademe</td>
                {selected.map((d) => (
                  <td key={d.page_slug} className="p-4 font-mono">
                    {d.tier_count}/7 {d.flagship && "· AMİRAL"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Tam Ders Modülü</td>
                {selected.map((d) => (
                  <td key={d.page_slug} className="p-4 font-mono text-base font-bold text-indigo-500">
                    {d.modules}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Araştırma Monografı</td>
                {selected.map((d) => (
                  <td key={d.page_slug} className="p-4 font-mono text-base font-bold text-amber-500">
                    {d.monographs}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-500">Müfredat</td>
                {selected.map((d) => (
                  <td key={d.page_slug} className="p-4">
                    <Link
                      to={`/p/${d.page_slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-indigo-500 hover:underline"
                    >
                      <span>Bölümü Aç</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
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
