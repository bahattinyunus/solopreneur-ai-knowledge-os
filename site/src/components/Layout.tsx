import React, { useState } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  Home,
  Menu,
  Moon,
  Search,
  Shuffle,
  Sun,
  X,
} from "lucide-react"
import { useApp } from "../lib/store"
import { CommandPalette } from "./CommandPalette"

export function Layout({ children }: { children: React.ReactNode }) {
  const { catalog, allDisciplines, dark, toggleTheme, setPaletteOpen, study } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openPillars, setOpenPillars] = useState<Record<string, boolean>>({
    "fen-muhendislik": true,
  })
  const location = useLocation()
  const navigate = useNavigate()

  const togglePillar = (id: string) =>
    setOpenPillars((prev) => ({ ...prev, [id]: !prev[id] }))

  const openRandom = () => {
    if (allDisciplines.length === 0) return
    const pick = allDisciplines[Math.floor(Math.random() * allDisciplines.length)]
    setMobileOpen(false)
    navigate(`/p/${pick.page_slug}`)
  }

  const savedCount = study.bookmarks.length + study.completed.length

  const primaryLinks = [
    { to: "/", label: "Keşfet", icon: Home, end: true },
    {
      to: "/directory",
      label: "374 Bölüm Dizini",
      icon: GraduationCap,
      badge: catalog?.stats.disciplines,
    },
    {
      to: "/modules",
      label: "Ders Modülleri",
      icon: BookOpen,
      badge: catalog?.stats.course_modules,
    },
    {
      to: "/monographs",
      label: "Monograflar",
      icon: FileText,
      badge: catalog?.stats.monographs,
    },
    { to: "/tracks", label: "Polimatik Rotalar", icon: Compass, badge: catalog?.stats.tracks },
    { to: "/labs", label: "Kod Laboratuvarı", icon: Code2, badge: catalog?.stats.labs },
    {
      to: "/logbook",
      label: "Çalışma Defterim",
      icon: Bookmark,
      badge: savedCount > 0 ? savedCount : undefined,
    },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-200 px-4 dark:border-zinc-800/80">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" strokeOpacity="0.45" />
              <rect x="6.5" y="6.5" width="11" height="11" rx="1" transform="rotate(45 12 12)" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className="text-sm font-bold tracking-tight">ULUĞ</span>
          <span className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            v6
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100 lg:hidden dark:hover:bg-zinc-900"
          aria-label="Menüyü kapat"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Quick Search Trigger */}
      <div className="p-3">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false)
            setPaletteOpen(true)
          }}
          className="flex w-full items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5" />
            <span>Hızlı ara...</span>
          </span>
          <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 dark:border-zinc-700 dark:bg-zinc-950">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Primary Nav + Expandable 5 Pillars -> 21 Faculties */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-6">
        <div className="space-y-0.5">
          {primaryLinks.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium transition ${
                    isActive
                      ? "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  }`
                }
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="h-4 w-4 shrink-0 opacity-80" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-800/80 dark:text-zinc-400">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </div>

        {/* 5 Pillars -> 21 Faculties Tree */}
        {catalog && (
          <div>
            <div className="mb-1.5 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              5 Bilim Alanı · 21 Fakülte
            </div>
            <div className="space-y-1">
              {catalog.pillars.map((p) => {
                const isOpen = !!openPillars[p.id]
                const facs = catalog.faculties.filter((f) => f.pillar_id === p.id)
                return (
                  <div key={p.id}>
                    <button
                      type="button"
                      onClick={() => togglePillar(p.id)}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        {isOpen ? (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        )}
                        <span className="truncate">{p.title}</span>
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] text-zinc-400">
                        {p.dept_count}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-0.5 ml-3.5 space-y-0.5 border-l border-zinc-200 pl-2.5 dark:border-zinc-800">
                        {facs.map((f) => {
                          const active =
                            location.pathname === "/directory" &&
                            new URLSearchParams(location.search).get("faculty") === f.key
                          return (
                            <Link
                              key={f.key}
                              to={`/directory?faculty=${encodeURIComponent(f.key)}`}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center justify-between rounded-md px-2 py-1.5 text-xs transition ${
                                active
                                  ? "bg-indigo-500/10 font-medium text-indigo-600 dark:text-indigo-300"
                                  : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
                              }`}
                            >
                              <span className="truncate">{f.title}</span>
                              <span className="ml-1.5 shrink-0 font-mono text-[10px] opacity-70">
                                {f.dept_count}
                              </span>
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Footer Actions */}
      <div className="flex items-center justify-between border-t border-zinc-200 px-3 py-2.5 text-xs text-zinc-500 dark:border-zinc-800/80">
        <a
          href="https://github.com/bahattinyunus/solopreneur-ai-knowledge-os"
          target="_blank"
          rel="noreferrer"
          className="hover:text-zinc-900 dark:hover:text-zinc-200"
        >
          GitHub · MIT
        </a>
        <button
          type="button"
          onClick={openRandom}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          title="Rastgele bir bölüm keşfet"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>Rastgele</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-zinc-200 bg-white/95 backdrop-blur lg:block dark:border-zinc-800/80 dark:bg-zinc-950/95">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="h-full w-72 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Clean Minimal Sticky Header */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-zinc-200/80 bg-white/80 px-4 backdrop-blur-md lg:px-8 dark:border-zinc-800/70 dark:bg-zinc-950/80">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 hover:bg-zinc-100 lg:hidden dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
              aria-label="Menüyü aç"
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-800 sm:w-80 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Bölüm, fakülte veya ders modülü ara...</span>
              <kbd className="ml-auto hidden rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] sm:inline dark:border-zinc-700 dark:bg-zinc-950">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/p/guide--ulug-mimarisi"
              className="hidden rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 md:inline-flex dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              Mimari (00–06)
            </Link>
            <button
              type="button"
              onClick={openRandom}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              title="Rastgele Bölüm Keşfet"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keşfet</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              aria-label="Tema değiştir"
              title="Aydınlık / Karanlık Tema"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 lg:px-8">{children}</main>
      </div>

      <CommandPalette />
    </div>
  )
}
