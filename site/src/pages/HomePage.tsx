import { Link, useNavigate } from "react-router-dom"
import {
  ArrowRight,
  BookOpen,
  Database,
  FileText,
  FolderKanban,
  FolderTree,
  Globe,
  GraduationCap,
  Images,
  Layers,
  Network,
  Search,
  Shuffle,
  Sparkles,
} from "lucide-react"
import { useApp } from "../lib/store"

export function HomePage() {
  const { catalog, uniDisciplines, setPaletteOpen, study } = useApp()
  const navigate = useNavigate()

  if (!catalog) return null
  const { stats, uni_groups } = catalog

  const lisansGroups = uni_groups.filter((g) => g.degree_level === "lisans")
  const myoGroups = uni_groups.filter((g) => g.degree_level === "onlisans")
  const flagships = [...uniDisciplines]
    .sort(
      (a, b) =>
        Number(b.monographs > 0) - Number(a.monographs > 0) ||
        Number(b.flagship) - Number(a.flagship) ||
        b.modules - a.modules ||
        a.name.localeCompare(b.name, "tr"),
    )
    .slice(0, 9)

  const continueItems = [
    ...study.bookmarks.slice(0, 3).map((x) => ({ ...x, tag: "Kayıtlı" })),
    ...study.recent
      .filter((r) => !study.bookmarks.some((b) => b.page_slug === r.page_slug))
      .slice(0, 3)
      .map((x) => ({ ...x, tag: "Son Ziyaret" })),
  ].slice(0, 6)

  const openRandom = () => {
    if (uniDisciplines.length === 0) return
    const pick = uniDisciplines[Math.floor(Math.random() * uniDisciplines.length)]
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
            <span>ULUĞ · AÇIK ÜNİVERSİTE MÜFREDAT SİSTEMİ</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            Üniversite bölümleri,{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-sky-400 bg-clip-text text-transparent">
              net ve hızlı bir arayüzde.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            <strong>{stats.lisans.toLocaleString("tr-TR")} Lisans</strong> ve{" "}
            <strong>{stats.onlisans.toLocaleString("tr-TR")} Ön Lisans (MYO)</strong> bölümüne,{" "}
            <strong>{stats.course_modules.toLocaleString("tr-TR")}</strong> ders modülüne ve{" "}
            <strong>{stats.monographs.toLocaleString("tr-TR")}</strong> araştırma monografına saniyeler
            içinde ulaşın.
          </p>

          <div className="mx-auto mt-7 max-w-xl">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex w-full items-center gap-3 rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-left text-sm text-zinc-500 shadow-sm transition hover:border-indigo-500/60 hover:shadow-md dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-400 dark:hover:border-indigo-500/60"
            >
              <Search className="h-4 w-4 shrink-0 text-indigo-500" />
              <span className="truncate">
                Bölüm veya ders ara (örn: bilgisayar, tıp, hukuk, iktisat, mimarlık)...
              </span>
              <kbd className="ml-auto hidden shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 sm:inline dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/directory?degree=lisans"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              <span>Lisans Bölümleri ({stats.lisans})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/directory?degree=onlisans"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              <span>Ön Lisans / MYO ({stats.onlisans})</span>
            </Link>
            <Link
              to="/map"
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/35 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <Network className="h-3.5 w-3.5" />
              <span>Müfredat Haritası</span>
            </Link>
            <button
              type="button"
              onClick={openRandom}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Rastgele</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. 4 Crisp Stat Cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { to: "/directory?degree=lisans", label: "Lisans Bölümü", value: stats.lisans, icon: GraduationCap },
          { to: "/directory?degree=onlisans", label: "Ön Lisans / MYO", value: stats.onlisans, icon: Layers },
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
                {stat.value.toLocaleString("tr-TR")}
              </div>
            </Link>
          )
        })}
      </section>

      {/* 2b. Continue Studying */}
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

      {/* 3. 13 Lisans Faculties with Open-Source Visuals */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Fakülteler ({lisansGroups.length} Fakülte · {stats.lisans} Lisans Bölümü)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Modern ve geleneksel akademik yapıya göre dengeli fakülte dağılımı.
            </p>
          </div>
          <Link
            to="/directory?degree=lisans"
            className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Tüm Lisans →
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {lisansGroups.map((g) => (
            <Link
              key={g.id}
              to={`/directory?group=${encodeURIComponent(g.id)}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:border-indigo-500/50 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-indigo-500/50"
            >
              <div className="relative aspect-[16/7] overflow-hidden bg-zinc-900">
                <img
                  src={`./assets/${g.image}`}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between font-mono text-[11px] text-white/90">
                  <span className="rounded bg-black/50 px-1.5 py-0.5 backdrop-blur-xs">{g.code}</span>
                  <span>{g.dept_count} bölüm</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                    {g.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {g.subtitle}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-zinc-400">
                  <span>{g.module_count} Modül</span>
                  <span>·</span>
                  <span>{g.monograph_count} Monograf</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3b. 5 Meslek Yüksekokulu (MYO) with Open-Source Visuals */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Meslek Yüksekokulları ({myoGroups.length} MYO · {stats.onlisans} Ön Lisans Programı)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              2 yıllık uygulamalı ön lisans programları 5 tematik MYO altında gruplandı.
            </p>
          </div>
          <Link
            to="/directory?degree=onlisans"
            className="text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
          >
            Tüm MYO Programları →
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {myoGroups.map((g) => (
            <Link
              key={g.id}
              to={`/directory?group=${encodeURIComponent(g.id)}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:border-sky-500/50 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-sky-500/50"
            >
              <div className="relative aspect-[16/7] overflow-hidden bg-zinc-900">
                <img
                  src={`./assets/${g.image}`}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between font-mono text-[11px] text-white/90">
                  <span className="rounded bg-sky-500/30 px-1.5 py-0.5 backdrop-blur-xs">
                    {g.code} · MYO
                  </span>
                  <span>{g.dept_count} program</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-zinc-950 group-hover:text-sky-600 dark:text-zinc-100 dark:group-hover:text-sky-300">
                  {g.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {g.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Flagship University Departments (7/7) */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
              Öne Çıkan Amiral Bölümler (7/7 Kademe)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Tüm 00–06 müfredat kademeleri eksiksiz ders modülleriyle dolu üniversite bölümleri.
            </p>
          </div>
          <Link
            to="/directory?flagship=1"
            className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Tüm Amiraller →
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
              <div className="mt-1 truncate text-xs text-zinc-500">{d.uni_group_title}</div>
              <div className="mt-3 font-mono text-[11px] text-zinc-400">
                {d.modules} modül · {d.monographs} monograf
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4b. Open Academic Data & Visual Corpus Library */}
      {(stats.corpus_records || 0) > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                <Database className="h-5 w-5 text-indigo-500" />
                Açık Akademik Veri &amp; Görsel Kütüphanesi
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Yerel olarak indirilen {(stats.corpus_records || 0).toLocaleString("tr-TR")} açık
                lisanslı akademik kayıt ve {(stats.corpus_images || 0).toLocaleString("tr-TR")}{" "}
                doğrulanmış görsel doğrudan site içinde aranabilir.
              </p>
            </div>
            <Link
              to="/corpus"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Tümünü Keşfet →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                to: "/corpus?tab=mit",
                title: "MIT OpenCourseWare",
                sub: `${(stats.mit_courses || 0).toLocaleString("tr-TR")} gerçek ders müfredatı ve görselleri`,
                badge: "MIT",
                icon: GraduationCap,
              },
              {
                to: "/corpus?tab=papers",
                title: "OpenAlex & arXiv Makaleler",
                sub: `${((stats.openalex_papers || 0) + (stats.arxiv_papers || 0)).toLocaleString("tr-TR")} açık erişim makale ve özet`,
                badge: "OA",
                icon: FileText,
              },
              {
                to: "/corpus?tab=taxonomy",
                title: "Küresel Bilgi Taksonomisi",
                sub: `${(stats.openalex_topics || 0).toLocaleString("tr-TR")} bilimsel konu (4 alan / 26 dal)`,
                badge: "OpenAlex",
                icon: Layers,
              },
              {
                to: "/corpus?tab=books",
                title: "OpenStax & OpenLibrary Kitapları",
                sub: `${((stats.openstax_books || 0) + (stats.openlibrary_books || 0)).toLocaleString("tr-TR")} ders kitabı ve bibliyografya`,
                badge: "CC BY",
                icon: BookOpen,
              },
              {
                to: "/corpus?tab=gallery",
                title: "Bilimsel Diyagramlar & Polimatlar",
                sub: `${(stats.diagrams_count || 0)} diyagram · ${(stats.polymaths_count || 0)} portre`,
                badge: "Galeri",
                icon: Images,
              },
              {
                to: "/corpus?tab=wiki",
                title: "Wikipedia (TR/EN) Ansiklopedisi",
                sub: `${(stats.wiki_articles || 0).toLocaleString("tr-TR")} disiplin makalesi özeti`,
                badge: "374 Alan",
                icon: Globe,
              },
            ].map((card) => {
              const Icon = card.icon
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex items-start gap-3.5 rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-300">
                        {card.title}
                      </span>
                      <span className="shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                        {card.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{card.sub}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {/* 5. Compact Entries for Non-Department Resources & Full Repo Archive */}
      <section className="grid gap-3 sm:grid-cols-2">
        <Link
          to="/archive"
          className="group flex items-center justify-between gap-4 rounded-xl border border-indigo-500/30 bg-indigo-500/5 px-5 py-4 transition hover:border-indigo-500/60"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
              <FolderTree className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Tam Depo Arşivi ({(stats.archive_files || stats.total_pages).toLocaleString("tr-TR")} Dosya)
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Repodaki tüm 00–06 klasörleri, belgeler, betikler ve şablonlar %100 site içinde okunabilir.
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-indigo-500 transition group-hover:translate-x-0.5" />
        </Link>

        <Link
          to="/extras"
          className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-4 transition hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/30 dark:hover:border-zinc-700"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <FolderKanban className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Diğer Kaynaklar
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Özel Araştırma, Kariyer, Polimatik Rotalar, Kod Laboratuvarları ve Zihinsel Modeller.
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-500" />
        </Link>
      </section>
    </div>
  )
}
