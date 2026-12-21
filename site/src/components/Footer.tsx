import { Link } from "react-router-dom"
import { useApp } from "../lib/store"

export function Footer() {
  const { catalog } = useApp()
  const year = new Date().getFullYear()
  const stats = catalog?.stats

  return (
    <footer className="no-print mt-16 border-t border-zinc-200/80 pt-10 pb-8 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-600 text-white">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" strokeOpacity="0.45" />
                <rect x="6.5" y="6.5" width="11" height="11" rx="1" transform="rotate(45 12 12)" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
              </svg>
            </span>
            <span className="font-bold tracking-tight">ULUĞ</span>
            <span className="font-mono text-[10px] text-zinc-400">UAOS v9</span>
          </div>
          <p className="max-w-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            13 Fakülte, 5 MYO ve 309 üniversite bölümünü standart 00–06 akademik protokolüyle sunan
            açık kaynak müfredat platformu.
          </p>
        </div>

        <div>
          <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Akademik Dizin
          </div>
          <ul className="space-y-1.5">
            <li>
              <Link to="/directory?degree=lisans" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Lisans Fakülteleri ({(stats?.lisans ?? 237).toLocaleString("tr-TR")})
              </Link>
            </li>
            <li>
              <Link to="/directory?degree=onlisans" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Meslek Yüksekokulları ({(stats?.onlisans ?? 72).toLocaleString("tr-TR")})
              </Link>
            </li>
            <li>
              <Link to="/modules" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Ders Modülleri ({(stats?.course_modules ?? 2558).toLocaleString("tr-TR")})
              </Link>
            </li>
            <li>
              <Link to="/monographs" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Araştırma Monografları ({(stats?.monographs ?? 60).toLocaleString("tr-TR")})
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Platform Araçları
          </div>
          <ul className="space-y-1.5">
            <li>
              <Link to="/ai" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                ULUĞ AI Stüdyo &amp; Sınav
              </Link>
            </li>
            <li>
              <Link to="/compare" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Bölüm Karşılaştırıcı
              </Link>
            </li>
            <li>
              <Link to="/member" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Üye Paneli &amp; Pomodoro
              </Link>
            </li>
            <li>
              <Link to="/map" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Etkileşimli Müfredat Haritası
              </Link>
            </li>
            <li>
              <Link to="/corpus" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Açık Veri &amp; Galeri
              </Link>
            </li>
            <li>
              <Link to="/archive" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Tam Depo Arşivi (Tüm Dosyalar)
              </Link>
            </li>
            <li>
              <Link to="/extras" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Diğer Kaynaklar
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Açık Bilim &amp; Lisans
          </div>
          <ul className="space-y-1.5">
            <li>
              <Link to="/p/guide--ulug-mimarisi" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Sistem Mimarisi (00–06)
              </Link>
            </li>
            <li>
              <Link to="/p/guide--katki-rehberi" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Katkı Rehberi
              </Link>
            </li>
            <li>
              <Link to="/p/guide--lisans" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                MIT Açık Lisansı
              </Link>
            </li>
            <li>
              <a
                href="https://github.com/bahattinyunus/university-courses"
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                GitHub Kaynak Deposu ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 pt-5 text-[11px] text-zinc-400 dark:border-zinc-800/70">
        <span>© {year} ULUĞ Açık Akademik İşletim Sistemi · MIT Lisansı</span>
        <span>Açık Korpus: MIT OCW · OpenAlex · arXiv · OpenStax · Wikimedia Commons (CC)</span>
      </div>
    </footer>
  )
}
