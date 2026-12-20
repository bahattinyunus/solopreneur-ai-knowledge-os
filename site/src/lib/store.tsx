import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { CatalogData, DisciplineItem, StudyEntry, StudyState } from "./types"

const STUDY_KEY = "ulug_study_v6"
const THEME_KEY = "ulug_theme"

export function foldTurkish(text: string): string {
  return (text || "")
    .replace(/Ç|ç/g, "c")
    .replace(/Ğ|ğ/g, "g")
    .replace(/İ|I|ı/g, "i")
    .replace(/Ö|ö/g, "o")
    .replace(/Ş|ş/g, "s")
    .replace(/Ü|ü/g, "u")
    .toLowerCase()
    .trim()
}

export function slugifyHeading(text: string): string {
  return (
    foldTurkish(text.replace(/[`*_~[\]()]/g, ""))
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  )
}

function readStudy(): StudyState {
  try {
    const raw = localStorage.getItem(STUDY_KEY)
    if (!raw) return { bookmarks: [], completed: [], recent: [] }
    const parsed = JSON.parse(raw)
    return {
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      recent: Array.isArray(parsed.recent) ? parsed.recent : [],
    }
  } catch {
    return { bookmarks: [], completed: [], recent: [] }
  }
}

interface AppContextValue {
  catalog: CatalogData | null
  allDisciplines: DisciplineItem[]
  uniDisciplines: DisciplineItem[]
  extraDisciplines: DisciplineItem[]
  loading: boolean
  error: string | null
  dark: boolean
  toggleTheme: () => void
  paletteOpen: boolean
  setPaletteOpen: (open: boolean) => void
  study: StudyState
  isBookmarked: (slug: string) => boolean
  isCompleted: (slug: string) => boolean
  toggleBookmark: (entry: Omit<StudyEntry, "ts">) => void
  toggleCompleted: (entry: Omit<StudyEntry, "ts">) => void
  recordVisit: (entry: Omit<StudyEntry, "ts">) => void
  importStudy: (incoming: StudyState) => void
  clearStudy: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [catalog, setCatalog] = useState<CatalogData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [study, setStudy] = useState<StudyState>(() => readStudy())
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY)
      return saved ? saved === "dark" : true
    } catch {
      return true
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light")
    } catch {
      // ignore
    }
  }, [dark])

  useEffect(() => {
    let active = true
    fetch("./data/catalog.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Katalog yüklenemedi (${res.status})`)
        return res.json() as Promise<CatalogData>
      })
      .then((data) => {
        if (active) {
          setCatalog(data)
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
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const persistStudy = (next: StudyState) => {
    setStudy(next)
    try {
      localStorage.setItem(STUDY_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }

  const toggleBookmark = (entry: Omit<StudyEntry, "ts">) => {
    const exists = study.bookmarks.some((x) => x.page_slug === entry.page_slug)
    const bookmarks = exists
      ? study.bookmarks.filter((x) => x.page_slug !== entry.page_slug)
      : [{ ...entry, ts: Date.now() }, ...study.bookmarks]
    persistStudy({ ...study, bookmarks })
  }

  const toggleCompleted = (entry: Omit<StudyEntry, "ts">) => {
    const exists = study.completed.some((x) => x.page_slug === entry.page_slug)
    const completed = exists
      ? study.completed.filter((x) => x.page_slug !== entry.page_slug)
      : [{ ...entry, ts: Date.now() }, ...study.completed]
    persistStudy({ ...study, completed })
  }

  const recordVisit = (entry: Omit<StudyEntry, "ts">) => {
    setStudy((prev) => {
      const recent = [
        { ...entry, ts: Date.now() },
        ...prev.recent.filter((x) => x.page_slug !== entry.page_slug),
      ].slice(0, 12)
      const next = { ...prev, recent }
      try {
        localStorage.setItem(STUDY_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  const importStudy = (incoming: StudyState) => {
    const mergeEntries = (a: StudyEntry[], b: StudyEntry[]) => {
      const map = new Map<string, StudyEntry>()
      for (const item of [...a, ...b]) {
        if (item && typeof item.page_slug === "string" && typeof item.title === "string") {
          const prev = map.get(item.page_slug)
          if (!prev || (item.ts || 0) >= (prev.ts || 0)) {
            map.set(item.page_slug, {
              page_slug: item.page_slug,
              title: item.title,
              badge: item.badge || "",
              ts: typeof item.ts === "number" ? item.ts : Date.now(),
            })
          }
        }
      }
      return Array.from(map.values()).sort((x, y) => y.ts - x.ts)
    }

    persistStudy({
      bookmarks: mergeEntries(study.bookmarks, Array.isArray(incoming.bookmarks) ? incoming.bookmarks : []),
      completed: mergeEntries(study.completed, Array.isArray(incoming.completed) ? incoming.completed : []),
      recent: mergeEntries(study.recent, Array.isArray(incoming.recent) ? incoming.recent : []).slice(0, 12),
    })
  }

  const clearStudy = () => persistStudy({ bookmarks: [], completed: [], recent: [] })

  const allDisciplines = useMemo(
    () => (catalog ? catalog.faculties.flatMap((f) => f.disciplines) : []),
    [catalog],
  )

  const uniDisciplines = useMemo(
    () => allDisciplines.filter((d) => d.degree_level !== "extra"),
    [allDisciplines],
  )

  const extraDisciplines = useMemo(
    () => allDisciplines.filter((d) => d.degree_level === "extra"),
    [allDisciplines],
  )

  const value: AppContextValue = {
    catalog,
    allDisciplines,
    uniDisciplines,
    extraDisciplines,
    loading,
    error,
    dark,
    toggleTheme: () => setDark((d) => !d),
    paletteOpen,
    setPaletteOpen,
    study,
    isBookmarked: (slug) => study.bookmarks.some((x) => x.page_slug === slug),
    isCompleted: (slug) => study.completed.some((x) => x.page_slug === slug),
    toggleBookmark,
    toggleCompleted,
    recordVisit,
    importStudy,
    clearStudy,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used inside AppProvider")
  return ctx
}
