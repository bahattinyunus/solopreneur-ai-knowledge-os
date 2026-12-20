import { useState } from "react"
import { ShieldCheck, User, UserPlus, X } from "lucide-react"
import { usePlatform } from "../lib/auth"

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, loginAs, loginWithEmail, registerUser } = usePlatform()
  const [mode, setMode] = useState<"login" | "register">("login")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [targetDept, setTargetDept] = useState("Bilgisayar Mühendisliği")
  const [err, setErr] = useState("")

  if (!authModalOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErr("")
    if (mode === "login") {
      if (!loginWithEmail(email)) {
        setErr("Bu e-posta bulunamadı. Hızlı demo girişini kullanabilir veya kayıt olabilirsiniz.")
      }
    } else {
      if (!name.trim() || !email.trim()) {
        setErr("Lütfen ad soyad ve e-posta alanlarını doldurun.")
        return
      }
      registerUser(name, email, targetDept, "member")
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-sm"
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Hesap Girişi ve Kayıt"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-500">
              ULUĞ Hesap Sistemi
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-zinc-950 dark:text-white">
              {mode === "login" ? "Hesabına Giriş Yap" : "Yeni Üye Hesabı Oluştur"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Preview Sessions */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => loginAs("u-student")}
            className="flex items-center justify-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-500/20 dark:text-indigo-300"
          >
            <User className="h-3.5 w-3.5" />
            <span>Öğrenci Oturumu</span>
          </button>
          <button
            type="button"
            onClick={() => loginAs("u-admin")}
            className="flex items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-xs font-semibold text-amber-600 transition hover:bg-amber-500/20 dark:text-amber-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Yönetici Oturumu</span>
          </button>
        </div>

        <div className="my-4 flex items-center gap-3 text-[11px] text-zinc-400">
          <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          <span>veya e-posta ile</span>
          <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </div>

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
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              E-posta
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={mode === "login" ? "ogrenci@ulug.edu.tr veya admin@ulug.edu.tr" : "ad@ornek.com"}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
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
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
              />
            </div>
          )}

          {err && <p className="text-xs text-red-500">{err}</p>}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>{mode === "login" ? "Giriş Yap" : "Kayıt Ol ve Başla (+50 XP)"}</span>
          </button>
        </form>

        <div className="mt-4 text-center text-xs text-zinc-500">
          {mode === "login" ? (
            <>
              Hesabın yok mu?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("register")
                  setErr("")
                }}
                className="font-semibold text-indigo-500 hover:underline"
              >
                Kayıt Ol
              </button>
            </>
          ) : (
            <>
              Zaten üye misin?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("login")
                  setErr("")
                }}
                className="font-semibold text-indigo-500 hover:underline"
              >
                Giriş Yap
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
