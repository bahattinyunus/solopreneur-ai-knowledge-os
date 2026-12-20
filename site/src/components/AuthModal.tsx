import { useEffect, useRef, useState } from "react"
import { ArrowRight, Check, KeyRound, Mail, ShieldCheck, User, X } from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string
            callback: (response: { credential?: string }) => void
            auto_select?: boolean
            ux_mode?: "popup" | "redirect"
          }) => void
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: "outline" | "filled_blue" | "filled_black"
              size?: "large" | "medium" | "small"
              text?: "signin_with" | "signup_with" | "continue_with" | "signin"
              shape?: "rectangular" | "pill"
              width?: number
              locale?: string
            },
          ) => void
        }
      }
    }
  }
}

function GoogleLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
      />
    </svg>
  )
}

export function AuthModal() {
  const { dark } = useApp()
  const {
    authModalOpen,
    setAuthModalOpen,
    loginAs,
    loginWithEmail,
    loginWithGoogleCredential,
    effectiveGoogleClientId,
    updateGoogleClientId,
    registerUser,
  } = usePlatform()

  const [mode, setMode] = useState<"login" | "register">("login")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [targetDept, setTargetDept] = useState("Bilgisayar Mühendisliği")
  const [err, setErr] = useState("")
  const [showGoogleSetup, setShowGoogleSetup] = useState(false)
  const [clientIdInput, setClientIdInput] = useState("")
  const [gisReady, setGisReady] = useState(false)
  const googleBtnRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!authModalOpen) return
    setClientIdInput(effectiveGoogleClientId)
    setErr("")
  }, [authModalOpen, effectiveGoogleClientId])

  useEffect(() => {
    if (!authModalOpen || !effectiveGoogleClientId) {
      setGisReady(false)
      return
    }

    let cancelled = false
    let attempts = 0

    const initGoogle = () => {
      if (cancelled) return
      const gis = window.google?.accounts?.id
      const container = googleBtnRef.current
      if (!gis || !container) {
        if (attempts < 20) {
          attempts += 1
          window.setTimeout(initGoogle, 200)
        }
        return
      }
      try {
        container.innerHTML = ""
        gis.initialize({
          client_id: effectiveGoogleClientId,
          callback: (resp) => {
            if (resp.credential) {
              loginWithGoogleCredential(resp.credential)
            }
          },
          ux_mode: "popup",
        })
        gis.renderButton(container, {
          theme: dark ? "filled_black" : "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: 368,
          locale: "tr",
        })
        setGisReady(true)
      } catch {
        setGisReady(false)
      }
    }

    initGoogle()
    return () => {
      cancelled = true
    }
  }, [authModalOpen, effectiveGoogleClientId, dark])

  if (!authModalOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErr("")
    if (mode === "login") {
      if (!loginWithEmail(email)) {
        setErr("Bu e-posta ile kayıtlı hesap bulunamadı. Google ile giriş yapabilir veya yeni hesap oluşturabilirsiniz.")
      }
    } else {
      if (!name.trim() || !email.trim()) {
        setErr("Lütfen ad soyad ve e-posta alanlarını doldurun.")
        return
      }
      registerUser(name, email, targetDept, "member")
    }
  }

  const originUrl = typeof window !== "undefined" ? window.location.origin : "https://bahattinyunus.github.io"

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        className="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="ULUĞ Hesap Girişi"
      >
        {/* Subtle top brand hairline */}
        <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-sky-500 to-indigo-600" />

        <div className="p-6 sm:p-7">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" strokeOpacity="0.45" />
                  <rect x="6.5" y="6.5" width="11" height="11" rx="1" transform="rotate(45 12 12)" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </svg>
              </span>
              <div>
                <h2 className="text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                  {mode === "login" ? "ULUĞ Hesabına Giriş Yap" : "ULUĞ Hesabı Oluştur"}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Çalışma ilerlemen, notların ve AI planların güvende.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Primary Google Sign-In Section */}
          <div className="mt-6 space-y-2.5">
            {effectiveGoogleClientId ? (
              <div className="space-y-2">
                <div
                  ref={googleBtnRef}
                  className="flex min-h-[44px] w-full items-center justify-center overflow-hidden rounded-xl"
                />
                {!gisReady && (
                  <div className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
                    <GoogleLogo />
                    <span>Google kimlik servisi yükleniyor...</span>
                  </div>
                )}
                <div className="flex items-center justify-between px-0.5 text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3 w-3" /> Google OAuth 2.0 aktif
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowGoogleSetup((v) => !v)}
                    className="hover:text-zinc-700 hover:underline dark:hover:text-zinc-200"
                  >
                    Client ID düzenle
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowGoogleSetup((v) => !v)}
                  className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-800 shadow-xs transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/80"
                >
                  <GoogleLogo className="h-4 w-4" />
                  <span>Google ile Devam Et</span>
                </button>
              </div>
            )}

            {/* Collapsible Clean Google OAuth Client ID Setup */}
            {showGoogleSetup && (
              <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-300">
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>Google OAuth 2.0 Client ID Bağla</span>
                </div>
                <p className="mt-1 leading-relaxed text-[11px] text-zinc-500 dark:text-zinc-400">
                  Google Cloud Console &rarr; <em>Credentials &rarr; OAuth Client ID (Web)</em>{" "}
                  ekranından aldığın Client ID&apos;yi girin. Yetkili kaynak (Authorized JS Origin):{" "}
                  <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[10px] text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                    {originUrl}
                  </code>
                </p>
                <div className="mt-2.5 flex gap-1.5">
                  <input
                    type="text"
                    value={clientIdInput}
                    onChange={(e) => setClientIdInput(e.target.value)}
                    placeholder="123456789-xxxx.apps.googleusercontent.com"
                    className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-[11px] outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      updateGoogleClientId(clientIdInput)
                      setShowGoogleSetup(false)
                    }}
                    className="shrink-0 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500"
                  >
                    Kaydet
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3 text-[11px] text-zinc-400">
            <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
            <span>veya e-posta ile devam et</span>
            <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </div>

          {/* Segmented Mode Switcher */}
          <div className="mb-4 grid grid-cols-2 rounded-xl border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => {
                setMode("login")
                setErr("")
              }}
              className={`rounded-lg py-1.5 font-semibold transition ${
                mode === "login"
                  ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400"
              }`}
            >
              Giriş Yap
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register")
                setErr("")
              }}
              className={`rounded-lg py-1.5 font-semibold transition ${
                mode === "register"
                  ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400"
              }`}
            >
              Yeni Hesap
            </button>
          </div>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === "register" && (
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Ad Soyad
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn: Bahattin Yunus"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                E-posta Adresi
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ad@ornek.com"
                  className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pr-3.5 pl-10 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            </div>

            {mode === "register" && (
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Hedef Bölüm
                </label>
                <input
                  type="text"
                  value={targetDept}
                  onChange={(e) => setTargetDept(e.target.value)}
                  placeholder="Örn: Bilgisayar Mühendisliği"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            )}

            {err && (
              <p className="rounded-lg border border-red-500/25 bg-red-500/8 px-3 py-2 text-xs text-red-500">
                {err}
              </p>
            )}

            <button
              type="submit"
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-500"
            >
              <span>{mode === "login" ? "E-posta ile Giriş Yap" : "Hesap Oluştur ve Başla"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* Discreet Quick Preview Sessions */}
          <div className="mt-5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
            <div className="mb-2 text-center font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Hızlı Önizleme Oturumları
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => loginAs("u-student")}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-[11px] font-medium text-zinc-700 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-indigo-300"
              >
                <User className="h-3.5 w-3.5" />
                <span>Öğrenci Demo</span>
              </button>
              <button
                type="button"
                onClick={() => loginAs("u-admin")}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-[11px] font-medium text-zinc-700 transition hover:border-amber-500/40 hover:text-amber-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-amber-300"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Yönetici Demo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
