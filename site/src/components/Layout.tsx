import React, { useEffect, useRef, useState } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Database,
  FileText,
  FolderKanban,
  FolderTree,
  GitCompareArrows,
  GraduationCap,
  Home,
  Keyboard,
  LogIn,
  Menu,
  Moon,
  Network,
  Search,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"
import { CommandPalette } from "./CommandPalette"
import { AuthModal } from "./AuthModal"
import { AiDrawer } from "./AiDrawer"
import { Footer } from "./Footer"
import { ToastViewport } from "./Toast"
import { ShortcutsModal } from "./ShortcutsModal"

export function Layout({ children }: { children: React.ReactNode }) {
  const { catalog, uniDisciplines, dark, toggleTheme, setPaletteOpen, study } = useApp()
  const { state, currentUser, setAuthModalOpen, setAiDrawerOpen, dismissAnnouncement } = usePlatform()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)
  const [showFak, setShowFak] = useState(true)
  const [showMyo, setShowMyo] = useState(true)
  const gPrefixRef = useRef(0)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const tag = target?.tagName?.toLowerCase()
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return

      if (e.key === "?") {
        e.preventDefault()
        setShortcutsOpen((v) => !v)
        return
      }
      if (e.key.toLowerCase() === "t") {
        e.preventDefault()
        toggleTheme()
        return
      }
      const now = Date.now()
      if (e.key.toLowerCase() === "g") {
        gPrefixRef.current = now
        return
      }
      if (now - gPrefixRef.current < 800) {
        const k = e.key.toLowerCase()
        gPrefixRef.current = 0
        if (k === "h") navigate("/")
        else if (k === "d") navigate("/directory")
        else if (k === "m") navigate("/map")
        else if (k === "a") navigate("/archive")
        else if (k === "c") navigate("/corpus")
        else if (k === "l") navigate("/logbook")
        else if (k === "s") navigate("/ai")
        else if (k === "p") navigate("/member")
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [navigate, toggleTheme])
  const activeAnn = state.announcements.find(
    (a) => a.active && !state.dismissedAnnouncementIds.includes(a.id),
  )

  const openRandom = () => {
    if (uniDisciplines.length === 0) return
    const pick = uniDisciplines[Math.floor(Math.random() * uniDisciplines.length)]
    setMobileOpen(false)
    navigate(`/p/${pick.page_slug}`)
  }

  const savedCount = study.bookmarks.length + study.completed.length
  const activeGroup =
    location.pathname === "/directory" ? new URLSearchParams(location.search).get("group") : null

  const primaryLinks = [
    { to: "/", label: "Keşfet", icon: Home, end: true },
    {
      to: "/directory",
      label: "Üniversite Bölümleri",
      icon: GraduationCap,
      badge: catalog?.stats.uni_disciplines,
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
    {
      to: "/compare",
      label: "Karşılaştır",
      icon: GitCompareArrows,
    },
    {
      to: "/map",
      label: "Müfredat Haritası",
      icon: Network,
    },
    {
      to: "/ai",
      label: "ULUĞ AI Stüdyo",
      icon: Sparkles,
    },
    {
      to: "/member",
      label: "Üye Paneli",
      icon: User,
      badge: currentUser ? `${currentUser.xp} XP` : undefined,
    },
    ...(currentUser?.role === "admin"
      ? [
          {
            to: "/admin",
            label: "Admin Paneli",
            icon: ShieldCheck,
          },
        ]
      : []),
    {
      to: "/logbook",
      label: "Çalışma Defterim",
      icon: Bookmark,
      badge: savedCount > 0 ? savedCount : undefined,
    },
    {
      to: "/extras",
      label: "Diğer Kaynaklar",
      icon: FolderKanban,
    },
    {
      to: "/archive",
      label: "Tam Depo Arşivi",
      icon: FolderTree,
      badge: catalog?.stats.archive_files,
    },
    {
      to: "/corpus",
      label: "Açık Veri & Galeri",
      icon: Database,
      badge: catalog?.stats.corpus_records
        ? `${(catalog.stats.corpus_records / 1000).toFixed(1)}K`
        : undefined,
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
            v9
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
            <span>Bölüm ara...</span>
          </span>
          <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 dark:border-zinc-700 dark:bg-zinc-950">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Primary Nav + 9 Clean University Groups */}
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

        {/* Clean Faculty (13) & MYO (5) Trees */}
        {catalog && (
          <div className="space-y-4">
            <div>
              <button
                type="button"
                onClick={() => setShowFak((v) => !v)}
                className="mb-1 flex w-full items-center justify-between px-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400 hover:text-zinc-200 dark:text-zinc-500"
              >
                <span className="flex items-center gap-1">
                  {showFak ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                  <span>Fakülteler ({catalog.uni_groups.filter((g) => g.degree_level === "lisans").length})</span>
                </span>
                <span>{catalog.stats.lisans}</span>
              </button>
              {showFak && (
                <div className="space-y-0.5">
                  {catalog.uni_groups
                    .filter((g) => g.degree_level === "lisans")
                    .map((g) => {
                      const isActive = activeGroup === g.id
                      return (
                        <Link
                          key={g.id}
                          to={`/directory?group=${encodeURIComponent(g.id)}`}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                            isActive
                              ? "bg-indigo-500/10 font-medium text-indigo-600 dark:text-indigo-300"
                              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                          }`}
                        >
                          <span className="truncate">{g.title.replace(" Fakültesi", "")}</span>
                          <span className="ml-2 shrink-0 font-mono text-[10px] opacity-70">
                            {g.dept_count}
                          </span>
                        </Link>
                      )
                    })}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowMyo((v) => !v)}
                className="mb-1 flex w-full items-center justify-between px-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400 hover:text-zinc-200 dark:text-zinc-500"
              >
                <span className="flex items-center gap-1">
                  {showMyo ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                  <span>MYO ({catalog.uni_groups.filter((g) => g.degree_level === "onlisans").length})</span>
                </span>
                <span>{catalog.stats.onlisans}</span>
              </button>
              {showMyo && (
                <div className="space-y-0.5">
                  {catalog.uni_groups
                    .filter((g) => g.degree_level === "onlisans")
                    .map((g) => {
                      const isActive = activeGroup === g.id
                      return (
                        <Link
                          key={g.id}
                          to={`/directory?group=${encodeURIComponent(g.id)}`}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                            isActive
                              ? "bg-sky-500/10 font-medium text-sky-600 dark:text-sky-300"
                              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                          }`}
                        >
                          <span className="truncate">{g.title.replace(" MYO", "")}</span>
                          <span className="ml-2 shrink-0 font-mono text-[10px] opacity-70">
                            {g.dept_count}
                          </span>
                        </Link>
                      )
                    })}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Account Switcher Pill */}
      <div className="border-t border-zinc-200 p-2.5 dark:border-zinc-800/80">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false)
            setAuthModalOpen(true)
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          {currentUser?.avatar ? (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              className="h-7 w-7 shrink-0 rounded-lg object-cover ring-1 ring-zinc-200 dark:ring-zinc-700"
            />
          ) : (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600/15 font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
              {currentUser ? currentUser.name.slice(0, 2).toUpperCase() : "G"}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {currentUser ? currentUser.name : "Misafir Oturumu"}
            </div>
            <div className="truncate font-mono text-[10px] text-zinc-400">
              {currentUser
                ? `${currentUser.provider === "google" ? "Google · " : ""}${currentUser.role === "admin" ? "Yönetici" : "Üye"} · Hesap`
                : "Google / E-posta Girişi"}
            </div>
          </div>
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
        {/* Live Dismissible Admin Announcement Banner */}
        {activeAnn && (
          <div
            className={`no-print flex items-center justify-between gap-2 border-b px-4 py-2 text-xs font-medium ${
              activeAnn.tone === "emerald"
                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : activeAnn.tone === "amber"
                  ? "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  : "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
            }`}
          >
            <div className="w-5 shrink-0" />
            <Link to={activeAnn.linkTo || "/"} className="truncate text-center hover:underline">
              {activeAnn.text} →
            </Link>
            <button
              type="button"
              onClick={() => dismissAnnouncement(activeAnn.id)}
              className="rounded p-0.5 opacity-70 hover:opacity-100"
              aria-label="Duyuruyu kapat"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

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
              <span className="truncate">Üniversite bölümü, ders modülü veya monograf ara...</span>
              <kbd className="ml-auto hidden rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] sm:inline dark:border-zinc-700 dark:bg-zinc-950">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAiDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-500"
              title="ULUĞ AI Asistanını aç (Alt+A)"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">ULUĞ AI</span>
            </button>

            {currentUser ? (
              <Link
                to={currentUser.role === "admin" ? "/admin" : "/member"}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-indigo-500/50 dark:border-zinc-800 dark:text-zinc-200"
              >
                {currentUser.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    referrerPolicy="no-referrer"
                    className="h-4 w-4 rounded-full object-cover"
                  />
                ) : currentUser.role === "admin" ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
                ) : (
                  <User className="h-3.5 w-3.5 text-indigo-500" />
                )}
                <span className="hidden md:inline">{currentUser.name.split(" ")[0]}</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              >
                <LogIn className="h-3.5 w-3.5 text-indigo-500" />
                <span className="hidden sm:inline">Giriş Yap</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="hidden rounded-lg border border-zinc-200 p-1.5 text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-50 sm:inline-flex dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              aria-label="Klavye kısayolları"
              title="Klavye Kısayolları (?)"
            >
              <Keyboard className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={openRandom}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              title="Rastgele Bölüm Keşfet"
            >
              <Shuffle className="h-3.5 w-3.5" />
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

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 lg:px-8">
          {children}
          <Footer />
        </main>
      </div>

      <CommandPalette />
      <AuthModal />
      <AiDrawer />
      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <ToastViewport />
    </div>
  )
}
