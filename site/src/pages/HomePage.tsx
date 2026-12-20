import { Link, useNavigate } from "react-router-dom"
import {
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  Search,
  Shuffle,
  Sparkles,
} from "lucide-react"
import { useApp } from "../lib/store"

export function HomePage() {
  const { catalog, allDisciplines, setPaletteOpen, study } = useApp()
  const navigate = useNavigate()

  if (!catalog) return null
  const { stats, pillars, faculties, tracks, labs } = catalog

  const flagships = allDisciplines.filter((d) => d.flagship).slice(0, 9)
  const continueItems = [
    ...study.bookmarks.slice(0, 3).map((x) => ({ ...x, tag: "Kayıtlı" })),
    ...study.recent
      .filter((r) => !study.bookmarks.some((b) => b.page_slug === r.page_slug))
      .slice(0, 3)
      .map((x) => ({ ...x, tag: "Son Ziyaret" })),
  ].slice(0, 6)

  const openRandom = () => {
    if (allDisciplines.length === 0) return
    const pick = allDisciplines[Math.floor(Math.random() * allDisciplines.length)]
    navigate(`/p/${pick.page_slug}`)
  }

  return (
    <div className="space-y-12 pb-12">
      {/* 1. Clean Minimal Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-b from-zinc-50 to-white px-6 py-10 sm:px-10 sm:py-14 dark:border-zinc-800/80 dark:from-zinc-900/70 dark:to-zinc-950">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[420px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />

        <div className="relative mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
            <Sparkles className="h-3 w-3" />
            <span>ULUĞ · AÇIK AKADEMİK SİSTEM v6</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            Tüm üniversite müfredatları,{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-sky-400 bg-clip-text text-transparent">
              tek hızlı arayüzde.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {stats.pillars} bilim alanı, {stats.faculties} fakülte ve {stats.disciplines} bölümü
            standart <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 text-xs dark:bg-zinc-800">00–06</code>{" "}
            müfredat protokolüyle saniyeler içinde keşfedin.
          </p>

          {/* Centered Command Bar Trigger */}
          <div className="mx-auto mt-7 max-w-xl">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex w-full items-center gap-3 rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-left text-sm text-zinc-500 shadow-sm transition hover:border-indigo-500/60 hover:shadow-md dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-400 dark:hover:border-indigo-500/60"
            >
              <Search className="h-4 w-4 shrink-0 text-indigo-500" />
              <span className="truncate">
                Bölüm, fakülte, ders modülü veya monograf ara (örn: bilgisayar, hukuk, kuantum)...
              </span>
              <kbd className="ml-auto hidden shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 sm:inline dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/directory"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              <span>{stats.disciplines} Bölümü İncele</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/modules"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              <span>{stats.course_modules} Ders Modülü</span>
            </Link>
            <button
              type="button"
              onClick={openRandom}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Rastgele Bölüm</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. 4 Crisp Stat Cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { to: "/directory", label: "Tematik Fakülte", value: stats.faculties, icon: Layers },
          { to: "/directory", label: "Akademik Bölüm", value: stats.disciplines, icon: GraduationCap },
          { to: "/modules", label: "Tam Ders Modülü", value: stats.course_modules, icon: BookOpen },
          { to: "/monographs", label: "Araştırma Monografı", value: stats.monographs, icon: FileText },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className="group rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
            >
              <div className="flex items-center justify-between text-zinc-400">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 transition group-hover:text-indigo-500" />
              </div>
              <div className="mt-2 font-mono text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {stat.value}
              </div>
            </Link>
          )
        })}
      </section>

      {/* 2b. Continue Studying (when user has history/bookmarks) */}
      {continueItems.length > 0 && (
        <section className="rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
              Kaldığın Yerden Devam Et
            </h2>
            <Link
              to="/logbook"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Çalışma Defterim →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {continueItems.map((item) => (
              <Link
                key={item.page_slug}
                to={`/p/${item.page_slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition hover:border-indigo-500/60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <span className="font-mono text-[10px] text-indigo-500">{item.tag}</span>
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 3. 5 Academic Pillars */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              5 Üst Bilim Alanı
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Bir alan seçerek bağlı fakülte ve bölümlere doğrudan geçin.
            </p>
          </div>
          <Link
            to="/directory"
            className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Tüm Dizin →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <Link
              key={p.id}
              to={`/directory?pillar=${encodeURIComponent(p.id)}`}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-500/50 hover:shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span className="text-indigo-500">ALAN {p.code}</span>
                  <span>
                    {p.faculty_count} fakülte · {p.dept_count} bölüm
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-zinc-950 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                  {p.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {p.subtitle}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>{p.flagship_count} Amiral</span>
                <span>·</span>
                <span>{p.module_count} Modül</span>
                <span>·</span>
                <span>{p.monograph_count} Monograf</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. 21 Faculties Quick Grid */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              21 Fakülteye Doğrudan Erişim
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              İlgilendiğiniz fakülteye tıklayıp tüm bölümlerini anında listeleyin.
            </p>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {faculties.map((f) => (
            <Link
              key={f.key}
              to={`/directory?faculty=${encodeURIComponent(f.key)}`}
              className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
            >
              <div className="min-w-0 pr-3">
                <div className="truncate text-sm font-medium text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                  {f.title}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                  {f.dept_count} bölüm · {f.module_count} modül
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-500" />
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Flagship Departments (7/7) */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Öne Çıkan Amiral Bölümler (7/7 Kademe)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Tüm 00–06 kademeleri eksiksiz ders modülleri ve monograflarla donatılmış bölümler.
            </p>
          </div>
          <Link
            to="/directory?flagship=1"
            className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Tüm {stats.flagships} Amiral →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {flagships.map((d) => (
            <Link
              key={d.page_slug}
              to={`/p/${d.page_slug}`}
              className="group rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                  {d.name}
                </span>
                <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                  7/7
                </span>
              </div>
              <div className="mt-1 truncate text-xs text-zinc-500">{d.faculty_title}</div>
              <div className="mt-3 font-mono text-[11px] text-zinc-400">
                {d.modules} modül · {d.monographs} monograf
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Polymath Tracks & Code Labs Split */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-sky-500" />
              <h2 className="text-sm font-semibold text-zinc-950 dark:text-white">
                {stats.tracks} Polimatik Öğrenme Rotası
              </h2>
            </div>
            <Link
              to="/tracks"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Tümü →
            </Link>
          </div>
          <div className="space-y-2">
            {tracks.slice(0, 4).map((tr) => (
              <Link
                key={tr.id}
                to={`/p/${tr.page_slug}`}
                className="flex items-center justify-between rounded-lg border border-zinc-200/80 px-3.5 py-2.5 text-xs transition hover:border-indigo-500/50 dark:border-zinc-800"
              >
                <span className="truncate font-medium text-zinc-800 dark:text-zinc-200">
                  {tr.title}
                </span>
                <span className="ml-2 shrink-0 font-mono text-[11px] text-zinc-400">
                  {tr.stop_count} durak
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-violet-500" />
              <h2 className="text-sm font-semibold text-zinc-950 dark:text-white">
                {stats.labs} Kod Laboratuvarı
              </h2>
            </div>
            <Link
              to="/labs"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Tümü →
            </Link>
          </div>
          <div className="space-y-2">
            {labs.map((lab) => (
              <Link
                key={lab.slug}
                to={`/p/${lab.page_slug}`}
                className="flex items-center justify-between rounded-lg border border-zinc-200/80 px-3.5 py-2.5 text-xs transition hover:border-indigo-500/50 dark:border-zinc-800"
              >
                <span className="truncate font-medium text-zinc-800 dark:text-zinc-200">
                  {lab.title}
                </span>
                <span className="ml-2 shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                  {lab.lang} · {lab.file_count} dosya
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
