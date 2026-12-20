import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  Award,
  Bookmark,
  Calendar,
  CheckCircle2,
  Flame,
  LogOut,
  NotebookPen,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Trash2,
  UserCheck,
} from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"

const DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]

export function MemberDashboardPage() {
  const { study } = useApp()
  const {
    state,
    currentUser,
    setAuthModalOpen,
    updateCurrentProfile,
    logout,
    addXp,
    addPlannerTask,
    togglePlannerTask,
    deletePlannerTask,
  } = usePlatform()

  const [editingProfile, setEditingProfile] = useState(false)
  const [editName, setEditName] = useState(currentUser?.name || "")
  const [editDept, setEditDept] = useState(currentUser?.targetDept || "")

  // Pomodoro state (25 min focus / 5 min break)
  const [pomoMode, setPomoMode] = useState<"focus" | "break">("focus")
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)

  // Planner input
  const [taskDay, setTaskDay] = useState("Pazartesi")
  const [taskTitle, setTaskTitle] = useState("")

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          if (pomoMode === "focus") {
            addXp(25, true)
            setPomoMode("break")
            return 5 * 60
          }
          setPomoMode("focus")
          return 25 * 60
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, pomoMode, addXp])

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
        <UserCheck className="mx-auto h-8 w-8 text-indigo-500" />
        <h1 className="mt-3 text-xl font-bold">Üye Paneline Giriş Yap</h1>
        <p className="mt-2 text-xs text-zinc-500">
          Çalışma planlayıcısı, Pomodoro (+XP), kişisel ders notları ve ilerleme takibi için giriş
          yapın veya tek tıkla demo hesabı deneyin.
        </p>
        <button
          type="button"
          onClick={() => setAuthModalOpen(true)}
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          Giriş Yap / Kayıt Ol
        </button>
      </div>
    )
  }

  const level = Math.floor(currentUser.xp / 200) + 1
  const levelProgress = Math.min(100, Math.round(((currentUser.xp % 200) / 200) * 100))
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0")
  const ss = String(secondsLeft % 60).padStart(2, "0")
  const noteEntries = Object.entries(state.notesBySlug)

  return (
    <div className="space-y-8 pb-12">
      {/* Profile Header */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="flex items-center gap-4">
          {currentUser.avatar ? (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-2xl object-cover ring-2 ring-indigo-500/30"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white">
              {currentUser.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-zinc-950 dark:text-white">{currentUser.name}</h1>
              <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-indigo-600 dark:text-indigo-300">
                {currentUser.role === "admin" ? "Admin" : "Üye"} · Seviye {level}
              </span>
              {currentUser.provider === "google" && (
                <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Google Doğrulandı
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-zinc-500">
              {currentUser.email} · Hedef: <strong>{currentUser.targetDept}</strong>
            </p>
            <div className="mt-2.5 flex items-center gap-2.5">
              <div className="h-2 w-44 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all"
                  style={{ width: `${levelProgress}%` }}
                />
              </div>
              <span className="font-mono text-[11px] text-zinc-500">{currentUser.xp} XP</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setEditName(currentUser.name)
              setEditDept(currentUser.targetDept)
              setEditingProfile((v) => !v)
            }}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:text-zinc-300"
          >
            Profili Düzenle
          </button>
          {currentUser.role === "admin" && (
            <Link
              to="/admin"
              className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-600 dark:text-amber-300"
            >
              Admin Paneli →
            </Link>
          )}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 hover:border-red-500/40 hover:text-red-500 dark:border-zinc-800 dark:text-zinc-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Çıkış</span>
          </button>
        </div>
      </section>

      {editingProfile && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            updateCurrentProfile(editName, editDept)
            setEditingProfile(false)
          }}
          className="flex flex-wrap items-end gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-4"
        >
          <div className="min-w-[180px] flex-1">
            <label className="mb-1 block text-[11px] font-medium text-zinc-500">Ad Soyad</label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
          <div className="min-w-[200px] flex-1">
            <label className="mb-1 block text-[11px] font-medium text-zinc-500">Hedef Bölüm</label>
            <input
              type="text"
              value={editDept}
              onChange={(e) => setEditDept(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            Kaydet
          </button>
        </form>
      )}

      {/* 4 Telemetry Cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Toplam XP", value: currentUser.xp, icon: Award, color: "text-indigo-500" },
          { label: "Günlük Seri", value: `${currentUser.streakDays} gün`, icon: Flame, color: "text-amber-500" },
          { label: "Kayıtlı İçerik", value: study.bookmarks.length, icon: Bookmark, color: "text-sky-500" },
          { label: "Tamamlanan", value: study.completed.length, icon: CheckCircle2, color: "text-emerald-500" },
        ].map((st) => {
          const Icon = st.icon
          return (
            <div
              key={st.label}
              className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40"
            >
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{st.label}</span>
                <Icon className={`h-4 w-4 ${st.color}`} />
              </div>
              <div className="mt-2 font-mono text-2xl font-bold">{st.value}</div>
            </div>
          )
        })}
      </section>

      {/* Pomodoro + Weekly Study Planner */}
      <section className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Pomodoro Widget */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <Timer className="h-4 w-4 text-indigo-500" /> Pomodoro Odak
              </span>
              <span className="font-mono text-[10px] text-zinc-400">
                {currentUser.pomodorosDone} oturum · +25 XP
              </span>
            </div>

            <div className="mt-4 flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setRunning(false)
                  setPomoMode("focus")
                  setSecondsLeft(25 * 60)
                }}
                className={`flex-1 rounded-lg py-1.5 text-xs font-medium ${
                  pomoMode === "focus"
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-200 dark:border-zinc-800"
                }`}
              >
                Odak (25 dk)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false)
                  setPomoMode("break")
                  setSecondsLeft(5 * 60)
                }}
                className={`flex-1 rounded-lg py-1.5 text-xs font-medium ${
                  pomoMode === "break"
                    ? "bg-emerald-600 text-white"
                    : "border border-zinc-200 dark:border-zinc-800"
                }`}
              >
                Mola (5 dk)
              </button>
            </div>

            <div className="my-6 text-center font-mono text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {mm}:{ss}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{running ? "Duraklat" : "Başlat"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false)
                setSecondsLeft(pomoMode === "focus" ? 25 * 60 : 5 * 60)
              }}
              className="rounded-xl border border-zinc-200 px-3 text-zinc-500 hover:text-zinc-900 dark:border-zinc-800 dark:hover:text-zinc-100"
              aria-label="Sıfırla"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Weekly Study Planner */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <Calendar className="h-4 w-4 text-indigo-500" /> Haftalık Çalışma Planlayıcısı
            </span>
            <span className="font-mono text-xs text-zinc-400">
              {state.planner.filter((p) => p.done).length}/{state.planner.length} tamamlandı
            </span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!taskTitle.trim()) return
              addPlannerTask(taskDay, taskTitle)
              setTaskTitle("")
            }}
            className="mb-4 flex flex-wrap gap-2"
          >
            <select
              value={taskDay}
              onChange={(e) => setTaskDay(e.target.value)}
              className="rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Yeni çalışma hedefi ekle (örn: Lineer Cebir Kademe 01)..."
              className="min-w-[180px] flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              <Plus className="h-3.5 w-3.5" /> Ekle
            </button>
          </form>

          <div className="space-y-2">
            {state.planner.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 px-3.5 py-2.5 text-xs dark:border-zinc-800"
              >
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => {
                      if (!task.done) addXp(10)
                      togglePlannerTask(task.id)
                    }}
                    className="h-4 w-4 rounded accent-indigo-600"
                  />
                  <span className="shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-800">
                    {task.day}
                  </span>
                  <span className={`truncate ${task.done ? "text-zinc-400 line-through" : ""}`}>
                    {task.title}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => deletePlannerTask(task.id)}
                  className="text-zinc-400 hover:text-red-500"
                  aria-label="Sil"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Page Notes */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
            <NotebookPen className="h-4 w-4 text-indigo-500" /> Kişisel Ders Notlarım ({noteEntries.length})
          </h2>
          <Link to="/logbook" className="text-xs font-medium text-indigo-500 hover:underline">
            Kayıt &amp; Geçmiş →
          </Link>
        </div>

        {noteEntries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
            Henüz sayfa notu eklemedin. Herhangi bir bölüm veya ders modülü sayfasını açıp{" "}
            <strong>Kişisel Notlar</strong> bölümüne yazabilirsin.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {noteEntries.map(([slug, content]) => (
              <Link
                key={slug}
                to={`/p/${slug}`}
                className="rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
              >
                <div className="font-mono text-[11px] text-indigo-500">{slug}</div>
                <p className="mt-1.5 line-clamp-3 whitespace-pre-wrap text-xs text-zinc-600 dark:text-zinc-300">
                  {content}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
