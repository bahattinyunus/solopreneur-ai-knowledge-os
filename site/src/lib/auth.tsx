import React, { createContext, useContext, useEffect, useState } from "react"

export type UserRole = "member" | "admin"

export interface UserAccount {
  id: string
  name: string
  email: string
  role: UserRole
  targetDept: string
  xp: number
  streakDays: number
  pomodorosDone: number
  joinedAt: string
}

export interface SiteAnnouncement {
  id: string
  text: string
  linkTo: string
  active: boolean
  tone: "indigo" | "emerald" | "amber"
}

export interface CustomDraftItem {
  id: string
  title: string
  facultyGroup: string
  kind: "module" | "monograph" | "announcement"
  summary: string
  createdBy: string
  createdAt: string
}

export interface PlannerTask {
  id: string
  day: string
  title: string
  pageSlug?: string
  done: boolean
}

export interface AiSettings {
  provider: "local" | "gemini" | "openai" | "openrouter"
  apiKey: string
  model: string
}

interface PlatformState {
  users: UserAccount[]
  currentUserId: string | null
  notesBySlug: Record<string, string>
  planner: PlannerTask[]
  announcements: SiteAnnouncement[]
  customDrafts: CustomDraftItem[]
  aiSettings: AiSettings
}

const STORAGE_KEY = "ulug_platform_v7"

const DEFAULT_STATE: PlatformState = {
  users: [
    {
      id: "u-admin",
      name: "Dr. Uluğ Yönetici",
      email: "admin@ulug.edu.tr",
      role: "admin",
      targetDept: "Bilgisayar Mühendisliği",
      xp: 1240,
      streakDays: 14,
      pomodorosDone: 22,
      joinedAt: "2026-09-01",
    },
    {
      id: "u-student",
      name: "Ayşe Yılmaz",
      email: "ogrenci@ulug.edu.tr",
      role: "member",
      targetDept: "Yapay Zeka ve Veri Mühendisliği",
      xp: 380,
      streakDays: 5,
      pomodorosDone: 7,
      joinedAt: "2026-11-12",
    },
  ],
  currentUserId: "u-student",
  notesBySlug: {},
  planner: [
    {
      id: "p-1",
      day: "Pazartesi",
      title: "Kademe 00 — Temel Kavramlar Tekrarı",
      done: true,
    },
    {
      id: "p-2",
      day: "Çarşamba",
      title: "1 Ders Modülü Oku + AI Quiz Çöz",
      done: false,
    },
    {
      id: "p-3",
      day: "Cuma",
      title: "Araştırma Monografı Özeti Çıkar",
      done: false,
    },
  ],
  announcements: [
    {
      id: "ann-1",
      text: "ULUĞ v7 yayında: 13 Fakülte, 5 MYO, ULUĞ AI Çalışma Stüdyosu ve Üye/Admin Panelleri aktif!",
      linkTo: "/ai",
      active: true,
      tone: "indigo",
    },
  ],
  customDrafts: [],
  aiSettings: {
    provider: "local",
    apiKey: "",
    model: "gemini-2.5-flash",
  },
}

function loadState(): PlatformState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_STATE,
      ...parsed,
      users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : DEFAULT_STATE.users,
      announcements: Array.isArray(parsed.announcements) ? parsed.announcements : DEFAULT_STATE.announcements,
      planner: Array.isArray(parsed.planner) ? parsed.planner : DEFAULT_STATE.planner,
      customDrafts: Array.isArray(parsed.customDrafts) ? parsed.customDrafts : [],
      notesBySlug: parsed.notesBySlug && typeof parsed.notesBySlug === "object" ? parsed.notesBySlug : {},
      aiSettings: { ...DEFAULT_STATE.aiSettings, ...(parsed.aiSettings || {}) },
    }
  } catch {
    return DEFAULT_STATE
  }
}

interface PlatformContextValue {
  state: PlatformState
  currentUser: UserAccount | null
  authModalOpen: boolean
  setAuthModalOpen: (open: boolean) => void
  aiDrawerOpen: boolean
  setAiDrawerOpen: (open: boolean) => void
  aiContextPrompt: string | null
  openAiWithPrompt: (prompt: string) => void
  clearAiContextPrompt: () => void
  loginAs: (userId: string) => void
  loginWithEmail: (email: string) => boolean
  registerUser: (name: string, email: string, targetDept: string, role?: UserRole) => void
  logout: () => void
  addXp: (amount: number, incrementPomodoro?: boolean) => void
  saveNote: (slug: string, text: string) => void
  addPlannerTask: (day: string, title: string, pageSlug?: string) => void
  togglePlannerTask: (id: string) => void
  deletePlannerTask: (id: string) => void
  setUserRole: (userId: string, role: UserRole) => void
  deleteUser: (userId: string) => void
  saveAnnouncement: (ann: Omit<SiteAnnouncement, "id">) => void
  toggleAnnouncement: (id: string) => void
  deleteAnnouncement: (id: string) => void
  addCustomDraft: (draft: Omit<CustomDraftItem, "id" | "createdAt">) => void
  deleteCustomDraft: (id: string) => void
  updateAiSettings: (next: Partial<AiSettings>) => void
  resetPlatformDemo: () => void
}

const PlatformContext = createContext<PlatformContextValue | null>(null)

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlatformState>(() => loadState())
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false)
  const [aiContextPrompt, setAiContextPrompt] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage quota errors
    }
  }, [state])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "a") {
        e.preventDefault()
        setAiDrawerOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const currentUser = state.users.find((u) => u.id === state.currentUserId) || null

  const openAiWithPrompt = (prompt: string) => {
    setAiContextPrompt(prompt)
    setAiDrawerOpen(true)
  }

  const loginAs = (userId: string) => {
    setState((s) => ({ ...s, currentUserId: userId }))
    setAuthModalOpen(false)
  }

  const loginWithEmail = (email: string): boolean => {
    const norm = email.trim().toLowerCase()
    const hit = state.users.find((u) => u.email.toLowerCase() === norm)
    if (!hit) return false
    setState((s) => ({ ...s, currentUserId: hit.id }))
    setAuthModalOpen(false)
    return true
  }

  const registerUser = (name: string, email: string, targetDept: string, role: UserRole = "member") => {
    const newUser: UserAccount = {
      id: `u-${Date.now()}`,
      name: name.trim() || "Yeni Öğrenci",
      email: email.trim().toLowerCase(),
      role,
      targetDept: targetDept.trim() || "Bilgisayar Mühendisliği",
      xp: 50,
      streakDays: 1,
      pomodorosDone: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
    }
    setState((s) => ({
      ...s,
      users: [newUser, ...s.users],
      currentUserId: newUser.id,
    }))
    setAuthModalOpen(false)
  }

  const logout = () => setState((s) => ({ ...s, currentUserId: null }))

  const addXp = (amount: number, incrementPomodoro = false) => {
    setState((s) => {
      if (!s.currentUserId) return s
      return {
        ...s,
        users: s.users.map((u) =>
          u.id === s.currentUserId
            ? {
                ...u,
                xp: u.xp + amount,
                pomodorosDone: u.pomodorosDone + (incrementPomodoro ? 1 : 0),
              }
            : u,
        ),
      }
    })
  }

  const saveNote = (slug: string, text: string) => {
    setState((s) => {
      const next = { ...s.notesBySlug }
      if (!text.trim()) delete next[slug]
      else next[slug] = text
      return { ...s, notesBySlug: next }
    })
  }

  const addPlannerTask = (day: string, title: string, pageSlug?: string) => {
    if (!title.trim()) return
    setState((s) => ({
      ...s,
      planner: [
        { id: `p-${Date.now()}`, day, title: title.trim(), pageSlug, done: false },
        ...s.planner,
      ],
    }))
  }

  const togglePlannerTask = (id: string) => {
    setState((s) => ({
      ...s,
      planner: s.planner.map((p) => (p.id === id ? { ...p, done: !p.done } : p)),
    }))
  }

  const deletePlannerTask = (id: string) => {
    setState((s) => ({
      ...s,
      planner: s.planner.filter((p) => p.id !== id),
    }))
  }

  const setUserRole = (userId: string, role: UserRole) => {
    setState((s) => ({
      ...s,
      users: s.users.map((u) => (u.id === userId ? { ...u, role } : u)),
    }))
  }

  const deleteUser = (userId: string) => {
    setState((s) => ({
      ...s,
      users: s.users.filter((u) => u.id !== userId),
      currentUserId: s.currentUserId === userId ? null : s.currentUserId,
    }))
  }

  const saveAnnouncement = (ann: Omit<SiteAnnouncement, "id">) => {
    setState((s) => ({
      ...s,
      announcements: [{ ...ann, id: `ann-${Date.now()}` }, ...s.announcements],
    }))
  }

  const toggleAnnouncement = (id: string) => {
    setState((s) => ({
      ...s,
      announcements: s.announcements.map((a) => (a.id === id ? { ...a, active: !a.active } : a)),
    }))
  }

  const deleteAnnouncement = (id: string) => {
    setState((s) => ({
      ...s,
      announcements: s.announcements.filter((a) => a.id !== id),
    }))
  }

  const addCustomDraft = (draft: Omit<CustomDraftItem, "id" | "createdAt">) => {
    setState((s) => ({
      ...s,
      customDrafts: [
        { ...draft, id: `dr-${Date.now()}`, createdAt: new Date().toISOString().slice(0, 10) },
        ...s.customDrafts,
      ],
    }))
  }

  const deleteCustomDraft = (id: string) => {
    setState((s) => ({
      ...s,
      customDrafts: s.customDrafts.filter((d) => d.id !== id),
    }))
  }

  const updateAiSettings = (next: Partial<AiSettings>) => {
    setState((s) => ({ ...s, aiSettings: { ...s.aiSettings, ...next } }))
  }

  const resetPlatformDemo = () => {
    setState(DEFAULT_STATE)
  }

  return (
    <PlatformContext.Provider
      value={{
        state,
        currentUser,
        authModalOpen,
        setAuthModalOpen,
        aiDrawerOpen,
        setAiDrawerOpen,
        aiContextPrompt,
        openAiWithPrompt,
        clearAiContextPrompt: () => setAiContextPrompt(null),
        loginAs,
        loginWithEmail,
        registerUser,
        logout,
        addXp,
        saveNote,
        addPlannerTask,
        togglePlannerTask,
        deletePlannerTask,
        setUserRole,
        deleteUser,
        saveAnnouncement,
        toggleAnnouncement,
        deleteAnnouncement,
        addCustomDraft,
        deleteCustomDraft,
        updateAiSettings,
        resetPlatformDemo,
      }}
    >
      {children}
    </PlatformContext.Provider>
  )
}

export function usePlatform() {
  const ctx = useContext(PlatformContext)
  if (!ctx) throw new Error("usePlatform must be used inside PlatformProvider")
  return ctx
}
