import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import {
  BookOpen,
  Code2,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  GraduationCap,
  Layers,
  Library,
  Search,
  Sparkles,
  X,
} from "lucide-react"
import type { ArchiveData, ArchiveFile } from "../lib/types"
import { foldTurkish } from "../lib/store"

let archiveCache: ArchiveData | null = null

const KIND_META: Record<
  string,
  { label: string; badgeClass: string }
> = {
  department: {
    label: "Bölüm",
    badgeClass: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300",
  },
  tier: {
    label: "Kademe 00–06",
    badgeClass: "bg-sky-500/15 text-sky-600 dark:text-sky-300",
  },
  module: {
    label: "Ders Modülü",
    badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  },
  monograph: {
    label: "Monograf",
    badgeClass: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  },
  faculty: {
    label: "Fakülte Rehberi",
    badgeClass: "bg-violet-500/15 text-violet-600 dark:text-violet-300",
  },
  guide: {
    label: "Çekirdek Rehber",
    badgeClass: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300",
  },
  extra: {
    label: "Ek Rehber",
    badgeClass: "bg-teal-500/15 text-teal-600 dark:text-teal-300",
  },
  lab: {
    label: "Kod Lab",
    badgeClass: "bg-purple-500/15 text-purple-600 dark:text-purple-300",
  },
  doc: {
    label: "Depo Belgesi",
    badgeClass: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-300",
  },
  code: {
    label: "Kaynak Kod",
    badgeClass: "bg-rose-500/15 text-rose-600 dark:text-rose-300",
  },
}

const KIND_ORDER = [
  "all",
  "department",
  "tier",
  "module",
  "monograph",
  "faculty",
  "guide",
  "extra",
  "doc",
  "code",
  "lab",
]

const PAGE_SIZE = 80

function iconForKind(kind: ArchiveFile["k"]) {
  switch (kind) {
    case "department":
      return <GraduationCap className="h-4 w-4 shrink-0 text-indigo-500" />
    case "tier":
      return <Layers className="h-4 w-4 shrink-0 text-sky-500" />
    case "module":
      return <BookOpen className="h-4 w-4 shrink-0 text-emerald-500" />
    case "monograph":
      return <FileText className="h-4 w-4 shrink-0 text-amber-500" />
    case "faculty":
      return <Library className="h-4 w-4 shrink-0 text-violet-500" />
    case "code":
      return <FileCode2 className="h-4 w-4 shrink-0 text-rose-500" />
    case "lab":
      return <Code2 className="h-4 w-4 shrink-0 text-purple-500" />
    default:
      return <FileText className="h-4 w-4 shrink-0 text-zinc-400" />
  }
}

export function ArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [archive, setArchive] = useState<ArchiveData | null>(archiveCache)
  const [loading, setLoading] = useState(!archiveCache)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState(() => searchParams.get("q") || "")
  const [limit, setLimit] = useState(PAGE_SIZE)

  const selectedFolder = searchParams.get("folder") || "all"
  const selectedKind = searchParams.get("kind") || "all"

  useEffect(() => {
    if (archiveCache) return
    let active = true
    fetch("./data/archive.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Arşiv dizini yüklenemedi (${res.status})`)
        return res.json() as Promise<ArchiveData>
      })
      .then((data) => {
        archiveCache = data
        if (active) {
          setArchive(data)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Bilinmeyen hata")
          setLoading(false)
        }
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const qParam = searchParams.get("q") || ""
    if (qParam !== query) {
      setQuery(qParam)
    }
  }, [searchParams])

  useEffect(() => {
    setLimit(PAGE_SIZE)
  }, [query, selectedFolder, selectedKind])

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === "all") {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  const indexedFiles = useMemo(() => {
    if (!archive) return []
    return archive.files.map((item) => ({
      ...item,
      search: foldTurkish(`${item.t} ${item.p}`),
    }))
  }, [archive])

  const filtered = useMemo(() => {
    const folded = foldTurkish(query)
    const tokens = folded ? folded.split(/\s+/).filter(Boolean) : []
    return indexedFiles.filter((item) => {
      if (selectedFolder !== "all" && item.f !== selectedFolder) return false
      if (selectedKind !== "all" && item.k !== selectedKind) return false
      if (tokens.length > 0 && !tokens.every((t) => item.search.includes(t))) return false
      return true
    })
  }, [indexedFiles, query, selectedFolder, selectedKind])

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-sm text-zinc-500">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
        <span>Tam depo arşivi yükleniyor...</span>
      </div>
    )
  }

  if (error || !archive) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-sm text-red-400">
        <p className="font-semibold">Arşiv yüklenemedi</p>
        <p className="mt-1 text-xs opacity-80">{error}</p>
      </div>
    )
  }

  const visible = filtered.slice(0, limit)
  const hasFilters = selectedFolder !== "all" || selectedKind !== "all" || query.trim() !== ""

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
          <Sparkles className="h-3 w-3" />
          <span>%100 DEPO KAPSAMI · TÜM DOSYALAR SİTE İÇİNDE OKUNABİLİR</span>
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Tam Depo Arşivi ({archive.total.toLocaleString("tr-TR")} Dosya)
        </h1>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Repodaki tüm fakülte rehberleri, 00–06 kademe klasörleri, ders modülleri, araştırma
          monografları, kök belgeler, Python/SQL/Shell betikleri ve şablonlar tek ekranda, sıfır
          harici yönlendirme ile doğrudan site içinde okunabilir.
        </p>
      </div>

      {/* Quick-Jump Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
          Hızlı Erişim:
        </span>
        {[
          { label: "Kök Belgeler (README, SUMMARY)", folder: "(root)", kind: "all" },
          { label: "Python & Otomasyon Betikleri", folder: "scripts", kind: "code" },
          { label: "Test Paketi", folder: "tests", kind: "code" },
          { label: "Fakülte Rehberleri", folder: "all", kind: "faculty" },
          { label: "00–06 Kademe Klasörleri", folder: "all", kind: "tier" },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              const next = new URLSearchParams()
              if (preset.folder !== "all") next.set("folder", preset.folder)
              if (preset.kind !== "all") next.set("kind", preset.kind)
              setQuery("")
              setSearchParams(next, { replace: true })
            }}
            className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-600 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-indigo-300"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Search + Kind Filter Bar */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[260px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const v = e.target.value
                setQuery(v)
                updateParam("q", v.trim())
              }}
              placeholder="Dosya adı, yol veya konu ara (örn: bilgisayar, 04_Arastirma, SUMMARY, sync_web_app, sql)..."
              className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pr-9 pl-9 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  updateParam("q", "")
                }}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="Aramayı temizle"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setSearchParams({}, { replace: true })
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <X className="h-3.5 w-3.5" />
              <span>Filtreleri Sıfırla</span>
            </button>
          )}
        </div>

        {/* Kind Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {KIND_ORDER.filter((k) => k === "all" || (archive.kinds[k] || 0) > 0).map((k) => {
            const count = k === "all" ? archive.total : archive.kinds[k] || 0
            const label = k === "all" ? "Tümü" : KIND_META[k]?.label || k
            const active = selectedKind === k
            return (
              <button
                key={k}
                type="button"
                onClick={() => updateParam("kind", k)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                }`}
              >
                {label}{" "}
                <span className="ml-1 font-mono text-[10px] opacity-80">
                  {count.toLocaleString("tr-TR")}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Split: Folder Tree + File List */}
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Left: Top-level Repo Folders */}
        <aside className="space-y-1.5">
          <div className="px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Depo Klasörleri ({archive.folders.length})
          </div>
          <div className="max-h-[70vh] space-y-0.5 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-800/80 dark:bg-zinc-900/40">
            <button
              type="button"
              onClick={() => updateParam("folder", "all")}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${
                selectedFolder === "all"
                  ? "bg-indigo-500/12 font-semibold text-indigo-600 dark:text-indigo-300"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/70"
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <FolderOpen className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Tüm Depo</span>
              </span>
              <span className="ml-2 shrink-0 font-mono text-[10px] opacity-75">
                {archive.total}
              </span>
            </button>

            {archive.folders.map((folder) => {
              const active = selectedFolder === folder.key
              return (
                <button
                  key={folder.key}
                  type="button"
                  onClick={() => updateParam("folder", folder.key)}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                    active
                      ? "bg-indigo-500/12 font-semibold text-indigo-600 dark:text-indigo-300"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/70"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    {active ? (
                      <FolderOpen className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    ) : (
                      <Folder className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    )}
                    <span className="truncate">{folder.label}</span>
                  </span>
                  <span className="ml-2 shrink-0 font-mono text-[10px] opacity-75">
                    {folder.count}
                  </span>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Right: Matching Files List */}
        <section className="min-w-0 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              <strong className="text-zinc-900 dark:text-zinc-100">
                {filtered.length.toLocaleString("tr-TR")}
              </strong>{" "}
              dosya eşleşti
              {filtered.length > visible.length && (
                <span> · ilk {visible.length} gösteriliyor</span>
              )}
            </span>
            {selectedFolder !== "all" && (
              <span className="font-mono text-[11px] text-indigo-500">{selectedFolder}/</span>
            )}
          </div>

          {visible.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Bu filtrelerle eşleşen dosya bulunamadı
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Farklı bir arama terimi veya klasör seçin.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-200/80 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800/80 dark:border-zinc-800/80 dark:bg-zinc-900/40">
              {visible.map((file) => {
                const km = KIND_META[file.k] || {
                  label: file.k,
                  badgeClass: "bg-zinc-500/15 text-zinc-500",
                }
                return (
                  <Link
                    key={file.p}
                    to={`/p/${file.s}`}
                    className="group flex items-center gap-3 px-4 py-2.5 transition hover:bg-zinc-50 dark:hover:bg-zinc-900/80"
                  >
                    {iconForKind(file.k)}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                        {file.t}
                      </div>
                      <div className="truncate font-mono text-[11px] text-zinc-400">
                        {file.p}
                      </div>
                    </div>
                    <span
                      className={`hidden shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold sm:inline-block ${km.badgeClass}`}
                    >
                      {km.label}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                      ~{file.m} dk
                    </span>
                  </Link>
                )
              })}
            </div>
          )}

          {visible.length < filtered.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                Daha Fazla Göster ({(filtered.length - visible.length).toLocaleString("tr-TR")} dosya
                daha)
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
