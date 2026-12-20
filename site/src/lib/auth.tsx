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
  avatar?: string
  provider?: "google" | "local"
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

export interface ToastMessage {
  id: string
  text: string
  tone: "success" | "info" | "ai"
}

interface PlatformState {
  users: UserAccount[]
  currentUserId: string | null
  notesBySlug: Record<string, string>
  planner: PlannerTask[]
  announcements: SiteAnnouncement[]
  dismissedAnnouncementIds: string[]
  customDrafts: CustomDraftItem[]
  aiSettings: AiSettings
  googleClientId: string
}

const STORAGE_KEY = "ulug_platform_v8"
const LEGACY_STORAGE_KEY = "ulug_platform_v7"
const ENV_GOOGLE_CLIENT_ID =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_GOOGLE_CLIENT_ID) ||
  ""

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split(".")
    if (parts.length < 2) return null
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/")
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=")
    const binary = atob(padded)
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    const json = new TextDecoder().decode(bytes)
    return JSON.parse(json) as Record<string, unknown>
  } catch {
    return null
  }
}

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
      name: "Demo Öğrenci",
      email: "ogrenci@ulug.edu.tr",
      role: "member",
      targetDept: "Yapay Zeka ve Veri Mühendisliği",
      xp: 380,
      streakDays: 5,
      pomodorosDone: 7,
      joinedAt: "2026-11-12",
    },
  ],
  currentUserId: null,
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
      text: "ULUĞ v8.5 yayında: 374/374 bölümde 7/7 kademe tam alt içerik, 2.558 ders modülü, 60 araştırma monografı ve 5.795+ okunabilir sayfa aktif.",
      linkTo: "/modules",
      active: true,
      tone: "indigo",
    },
  ],
  dismissedAnnouncementIds: [],
  customDrafts: [],
  aiSettings: {
    provider: "local",
    apiKey: "",
    model: "gemini-2.5-flash",
  },
  googleClientId: ENV_GOOGLE_CLIENT_ID,
}

function loadState(): PlatformState {
  try {
    const rawV8 = localStorage.getItem(STORAGE_KEY)
    const raw = rawV8 || localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    const migratedFromLegacy = !rawV8
    const parsedUsers: UserAccount[] =
      Array.isArray(parsed.users) && parsed.users.length > 0
        ? parsed.users.map((u: UserAccount) =>
            u.id === "u-student" && u.name === "Ayşe Yılmaz"
              ? { ...u, name: "Demo Öğrenci" }
              : u,
          )
        : DEFAULT_STATE.users

    // If migrating from v7 and user was only on the default demo student account, start cleanly logged out
    const resolvedUserId =
      migratedFromLegacy && parsed.currentUserId === "u-student"
        ? null
        : typeof parsed.currentUserId === "string"
          ? parsed.currentUserId
          : null

    return {
      ...DEFAULT_STATE,
      ...parsed,
      users: parsedUsers,
      currentUserId: resolvedUserId,
      announcements: Array.isArray(parsed.announcements) ? parsed.announcements : DEFAULT_STATE.announcements,
      dismissedAnnouncementIds: Array.isArray(parsed.dismissedAnnouncementIds)
        ? parsed.dismissedAnnouncementIds
        : [],
      planner: Array.isArray(parsed.planner) ? parsed.planner : DEFAULT_STATE.planner,
      customDrafts: Array.isArray(parsed.customDrafts) ? parsed.customDrafts : [],
      notesBySlug: parsed.notesBySlug && typeof parsed.notesBySlug === "object" ? parsed.notesBySlug : {},
      aiSettings: { ...DEFAULT_STATE.aiSettings, ...(parsed.aiSettings || {}) },
      googleClientId:
        typeof parsed.googleClientId === "string" && parsed.googleClientId.trim()
          ? parsed.googleClientId.trim()
          : ENV_GOOGLE_CLIENT_ID,
    }
  } catch {
    return DEFAULT_STATE
  }
}

interface PlatformContextValue {
  state: PlatformState
  currentUser: UserAccount | null
  toasts: ToastMessage[]
  pushToast: (text: string, tone?: ToastMessage["tone"]) => void
  authModalOpen: boolean
  setAuthModalOpen: (open: boolean) => void
  aiDrawerOpen: boolean
  setAiDrawerOpen: (open: boolean) => void
  aiContextPrompt: string | null
  openAiWithPrompt: (prompt: string) => void
  clearAiContextPrompt: () => void
  loginAs: (userId: string) => void
  loginWithEmail: (email: string) => boolean
  loginWithGoogleCredential: (credential: string) => boolean
  effectiveGoogleClientId: string
  updateGoogleClientId: (clientId: string) => void
  registerUser: (name: string, email: string, targetDept: string, role?: UserRole) => void
  updateCurrentProfile: (name: string, targetDept: string) => void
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
  dismissAnnouncement: (id: string) => void
  deleteAnnouncement: (id: string) => void
  addCustomDraft: (draft: Omit<CustomDraftItem, "id" | "createdAt">) => void
  deleteCustomDraft: (id: string) => void
  updateAiSettings: (next: Partial<AiSettings>) => void
  resetPlatformDemo: () => void
}

const PlatformContext = createContext<PlatformContextValue | null>(null)

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlatformState>(() => loadState())
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false)
  const [aiContextPrompt, setAiContextPrompt] = useState<string | null>(null)

  const pushToast = (text: string, tone: ToastMessage["tone"] = "success") => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id))
    }, 2800)
  }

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
    const hit = state.users.find((u) => u.id === userId)
    setState((s) => ({ ...s, currentUserId: userId }))
    setAuthModalOpen(false)
    if (hit) pushToast(`${hit.name} olarak oturum açıldı.`, "info")
  }

  const effectiveGoogleClientId = (state.googleClientId || ENV_GOOGLE_CLIENT_ID || "").trim()

  const updateGoogleClientId = (clientId: string) => {
    const clean = clientId.trim()
    setState((s) => ({ ...s, googleClientId: clean }))
    pushToast(
      clean
        ? "Google OAuth Client ID kaydedildi."
        : "Google OAuth Client ID temizlendi.",
      "info",
    )
  }

  const loginWithGoogleCredential = (credential: string): boolean => {
    const payload = decodeJwtPayload(credential)
    if (!payload || typeof payload.email !== "string") {
      pushToast("Google kimlik doğrulaması çözümlenemedi.", "info")
      return false
    }
    const email = payload.email.trim().toLowerCase()
    const name =
      (typeof payload.name === "string" && payload.name.trim()) ||
      email.split("@")[0] ||
      "Google Kullanıcısı"
    const avatar = typeof payload.picture === "string" ? payload.picture : undefined
    const sub = typeof payload.sub === "string" ? payload.sub : String(Date.now())

    const existing = state.users.find((u) => u.email.toLowerCase() === email)
    if (existing) {
      setState((s) => ({
        ...s,
        currentUserId: existing.id,
        users: s.users.map((u) =>
          u.id === existing.id
            ? { ...u, name, avatar: avatar || u.avatar, provider: "google" }
            : u,
        ),
      }))
      setAuthModalOpen(false)
      pushToast(`Google ile hoş geldin, ${name}!`, "success")
      return true
    }

    const newUser: UserAccount = {
      id: `g-${sub}`,
      name,
      email,
      role: "member",
      targetDept: "Bilgisayar Mühendisliği",
      xp: 100,
      streakDays: 1,
      pomodorosDone: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
      avatar,
      provider: "google",
    }
    setState((s) => ({
      ...s,
      users: [newUser, ...s.users],
      currentUserId: newUser.id,
    }))
    setAuthModalOpen(false)
    pushToast(`Google hesabın bağlandı, hoş geldin ${name} (+100 XP)!`, "success")
    return true
  }

  const loginWithEmail = (email: string): boolean => {
    const norm = email.trim().toLowerCase()
    const hit = state.users.find((u) => u.email.toLowerCase() === norm)
    if (!hit) return false
    setState((s) => ({ ...s, currentUserId: hit.id }))
    setAuthModalOpen(false)
    pushToast(`Hoş geldin, ${hit.name}!`, "success")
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
    pushToast("Hesap oluşturuldu (+50 XP).", "success")
  }

  const updateCurrentProfile = (name: string, targetDept: string) => {
    setState((s) => {
      if (!s.currentUserId) return s
      return {
        ...s,
        users: s.users.map((u) =>
          u.id === s.currentUserId
            ? {
                ...u,
                name: name.trim() || u.name,
                targetDept: targetDept.trim() || u.targetDept,
              }
            : u,
        ),
      }
    })
    pushToast("Profil bilgileri güncellendi.", "success")
  }

  const logout = () => {
    setState((s) => ({ ...s, currentUserId: null }))
    pushToast("Oturum kapatıldı.", "info")
  }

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
    pushToast("Yeni duyuru bandı yayınlandı.", "success")
  }

  const toggleAnnouncement = (id: string) => {
    setState((s) => ({
      ...s,
      announcements: s.announcements.map((a) => (a.id === id ? { ...a, active: !a.active } : a)),
    }))
  }

  const dismissAnnouncement = (id: string) => {
    setState((s) => ({
      ...s,
      dismissedAnnouncementIds: Array.from(new Set([...s.dismissedAnnouncementIds, id])),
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
        toasts,
        pushToast,
        authModalOpen,
        setAuthModalOpen,
        aiDrawerOpen,
        setAiDrawerOpen,
        aiContextPrompt,
        openAiWithPrompt,
        clearAiContextPrompt: () => setAiContextPrompt(null),
        loginAs,
        loginWithEmail,
        loginWithGoogleCredential,
        effectiveGoogleClientId,
        updateGoogleClientId,
        registerUser,
        updateCurrentProfile,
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
        dismissAnnouncement,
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
