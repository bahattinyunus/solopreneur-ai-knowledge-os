import { useState } from "react"
import {
  BarChart3,
  Download,
  FilePlus2,
  KeyRound,
  Megaphone,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform, type SiteAnnouncement } from "../lib/auth"

type AdminTab = "overview" | "announcements" | "cms" | "users"

export function AdminDashboardPage() {
  const { catalog } = useApp()
  const {
    state,
    currentUser,
    loginAs,
    setUserRole,
    deleteUser,
    registerUser,
    saveAnnouncement,
    toggleAnnouncement,
    deleteAnnouncement,
    addCustomDraft,
    deleteCustomDraft,
    effectiveGoogleClientId,
    updateGoogleClientId,
    resetPlatformDemo,
  } = usePlatform()

  const [tab, setTab] = useState<AdminTab>("overview")
  const [googleIdDraft, setGoogleIdDraft] = useState(effectiveGoogleClientId)

  // Announcement form
  const [annText, setAnnText] = useState("")
  const [annLink, setAnnLink] = useState("/directory")
  const [annTone, setAnnTone] = useState<SiteAnnouncement["tone"]>("indigo")

  // CMS Draft form
  const [draftTitle, setDraftTitle] = useState("")
  const [draftGroup, setDraftGroup] = useState("Bilişim ve Yapay Zeka Fakültesi")
  const [draftKind, setDraftKind] = useState<"module" | "monograph" | "announcement">("module")
  const [draftSummary, setDraftSummary] = useState("")

  // New user form
  const [newName, setNewName] = useState("")
  const [newEmail, setNewEmail] = useState("")

  if (!catalog) return null

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-amber-500/30 bg-amber-500/5 p-8 text-center">
        <ShieldCheck className="mx-auto h-9 w-9 text-amber-500" />
        <h1 className="mt-3 text-xl font-bold">Yönetici Yetkisi Gerekli</h1>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Admin Paneli (Telemetri, Canlı Duyuru Yönetimi, İçerik CMS ve Üye Rol Yönetimi) yalnızca
          yönetici hesaplarına açıktır.
        </p>
        <button
          type="button"
          onClick={() => loginAs("u-admin")}
          className="mt-5 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
        >
          Yönetici Oturumuna Geç
        </button>
      </div>
    )
  }

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "ulug-admin-export.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-500">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>ULUĞ Yönetim Merkezi</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Admin Paneli &amp; CMS
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportBackup}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900"
          >
            <Download className="h-3.5 w-3.5" /> JSON Dışa Aktar
          </button>
          <button
            type="button"
            onClick={resetPlatformDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-500 hover:text-red-500 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Demo Sıfırla
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: "overview", label: "Telemetri & Kapsam", icon: BarChart3 },
          { id: "announcements", label: `Duyuru Bandı (${state.announcements.length})`, icon: Megaphone },
          { id: "cms", label: `İçerik Taslakları (${state.customDrafts.length})`, icon: FilePlus2 },
          { id: "users", label: `Üyeler & Roller (${state.users.length})`, icon: Users },
        ].map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as AdminTab)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition ${
                tab === t.id
                  ? "bg-indigo-600 text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: Overview Telemetry */}
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="text-xs text-zinc-500">Toplam Sayfa</div>
              <div className="mt-1 font-mono text-2xl font-bold">{catalog.stats.total_pages}</div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="text-xs text-zinc-500">Lisans / MYO</div>
              <div className="mt-1 font-mono text-2xl font-bold">
                {catalog.stats.lisans} / {catalog.stats.onlisans}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="text-xs text-zinc-500">Aktif Duyuru</div>
              <div className="mt-1 font-mono text-2xl font-bold text-indigo-500">
                {state.announcements.filter((a) => a.active).length}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="text-xs text-zinc-500">Kayıtlı Üye</div>
              <div className="mt-1 font-mono text-2xl font-bold text-emerald-500">
                {state.users.length}
              </div>
            </div>
          </div>

          {/* Google OAuth 2.0 Configuration Card */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <KeyRound className="h-4 w-4 text-indigo-500" />
                <span>Google OAuth 2.0 (Google ile Giriş) Yapılandırması</span>
              </div>
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                  effectiveGoogleClientId
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {effectiveGoogleClientId ? "AKTİF" : "YAPILANDIRILMADI"}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              Tüm ziyaretçiler için kalıcı aktif etmek üzere GitHub Repo Settings &rarr; Variables
              kısmına <code className="font-mono text-[11px]">VITE_GOOGLE_CLIENT_ID</code> ekleyin
              veya bu tarayıcıda anında test etmek için aşağıya girin. Authorized JS Origin:{" "}
              <code className="font-mono text-[11px]">
                {typeof window !== "undefined" ? window.location.origin : "https://bahattinyunus.github.io"}
              </code>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <input
                type="text"
                value={googleIdDraft}
                onChange={(e) => setGoogleIdDraft(e.target.value)}
                placeholder="123456789-xxxx.apps.googleusercontent.com"
                className="min-w-[260px] flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
              />
              <button
                type="button"
                onClick={() => updateGoogleClientId(googleIdDraft)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                Client ID Kaydet
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
            <h2 className="mb-4 text-sm font-semibold">
              13 Fakülte &amp; 5 MYO İçerik Yoğunluğu (Bölüm · Modül · Monograf)
            </h2>
            <div className="space-y-3">
              {catalog.uni_groups.map((g) => {
                const pct = Math.min(100, Math.round((g.dept_count / 54) * 100))
                return (
                  <div key={g.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">
                        <span className="mr-2 font-mono text-[10px] text-indigo-500">{g.code}</span>
                        {g.title}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {g.dept_count} bölüm · {g.module_count} modül · {g.monograph_count} monograf
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className={`h-full rounded-full ${
                          g.degree_level === "onlisans" ? "bg-sky-500" : "bg-indigo-500"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Live Announcements */}
      {tab === "announcements" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!annText.trim()) return
              saveAnnouncement({ text: annText.trim(), linkTo: annLink || "/", active: true, tone: annTone })
              setAnnText("")
            }}
            className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <h2 className="text-sm font-semibold">Yeni Site Duyuru Bandı Yayınla</h2>
            <input
              type="text"
              value={annText}
              onChange={(e) => setAnnText(e.target.value)}
              placeholder="Örn: Bahar dönemi yeni Yapay Zeka ders modülleri eklendi!"
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
            />
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={annLink}
                onChange={(e) => setAnnLink(e.target.value)}
                placeholder="Hedef rota (örn: /ai veya /directory)"
                className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950"
              />
              <select
                value={annTone}
                onChange={(e) => setAnnTone(e.target.value as SiteAnnouncement["tone"])}
                className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option value="indigo">İndigo</option>
                <option value="emerald">Zümrüt</option>
                <option value="amber">Amber</option>
              </select>
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                Yayınla
              </button>
            </div>
          </form>

          <div className="space-y-2">
            {state.announcements.map((a) => (
              <div
                key={a.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-medium">{a.text}</div>
                  <div className="font-mono text-[10px] text-zinc-400">
                    Hedef: {a.linkTo} · Durum: {a.active ? "Yayında" : "Pasif"}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleAnnouncement(a.id)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                      a.active
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                        : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {a.active ? "Aktif" : "Pasif"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAnnouncement(a.id)}
                    className="text-zinc-400 hover:text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CMS Drafts */}
      {tab === "cms" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!draftTitle.trim()) return
              addCustomDraft({
                title: draftTitle.trim(),
                facultyGroup: draftGroup,
                kind: draftKind,
                summary: draftSummary.trim(),
                createdBy: currentUser.name,
              })
              setDraftTitle("")
              setDraftSummary("")
            }}
            className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <h2 className="text-sm font-semibold">Yeni Ders Modülü / Monograf Taslağı Oluştur</h2>
            <div className="grid gap-2.5 sm:grid-cols-3">
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="Başlık (örn: Kuantum Algoritmaları)"
                className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950"
              />
              <select
                value={draftKind}
                onChange={(e) => setDraftKind(e.target.value as "module" | "monograph" | "announcement")}
                className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option value="module">Ders Modülü</option>
                <option value="monograph">Araştırma Monografı</option>
                <option value="announcement">Fakülte Duyurusu</option>
              </select>
            </div>
            <select
              value={draftGroup}
              onChange={(e) => setDraftGroup(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
            >
              {catalog.uni_groups.map((g) => (
                <option key={g.id} value={g.title}>
                  {g.title}
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              value={draftSummary}
              onChange={(e) => setDraftSummary(e.target.value)}
              placeholder="İçerik özeti veya müfredat hedefleri..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              Taslağı Kaydet
            </button>
          </form>

          <div className="space-y-2">
            {state.customDrafts.length === 0 ? (
              <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
                Henüz taslak içerik oluşturulmadı.
              </p>
            ) : (
              state.customDrafts.map((dr) => (
                <div
                  key={dr.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900/40"
                >
                  <div>
                    <div className="font-semibold">{dr.title}</div>
                    <div className="mt-0.5 font-mono text-[10px] text-indigo-500">
                      {dr.kind.toUpperCase()} · {dr.facultyGroup} · {dr.createdAt}
                    </div>
                    {dr.summary && <p className="mt-1.5 text-zinc-500">{dr.summary}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const md = `---\ntitle: "${dr.title}"\nfaculty: "${dr.facultyGroup}"\nkind: "${dr.kind}"\ncreated_by: "${dr.createdBy}"\ndate: "${dr.createdAt}"\n---\n\n# ${dr.title}\n\n${dr.summary}\n`
                        const blob = new Blob([md], { type: "text/markdown" })
                        const url = URL.createObjectURL(blob)
                        const a = document.createElement("a")
                        a.href = url
                        a.download = `${dr.id}.md`
                        a.click()
                        URL.revokeObjectURL(url)
                      }}
                      className="rounded-md border border-zinc-200 px-2 py-1 font-mono text-[10px] text-zinc-600 hover:border-indigo-500/50 hover:text-indigo-500 dark:border-zinc-800 dark:text-zinc-300"
                    >
                      .md İndir
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCustomDraft(dr.id)}
                      className="text-zinc-400 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: Users & Roles */}
      {tab === "users" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!newName.trim() || !newEmail.trim()) return
              registerUser(newName, newEmail, "Bilgisayar Mühendisliği", "member")
              setNewName("")
              setNewEmail("")
            }}
            className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Yeni üye adı"
              className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
            />
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="E-posta"
              className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              Üye Ekle
            </button>
          </form>

          <div className="space-y-2">
            {state.users.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div>
                  <div className="font-semibold">
                    {u.name}{" "}
                    <span className="font-mono text-[10px] text-zinc-400">({u.email})</span>
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    Hedef: {u.targetDept} · {u.xp} XP · {u.streakDays} gün seri
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setUserRole(u.id, u.role === "admin" ? "member" : "admin")}
                    className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold uppercase ${
                      u.role === "admin"
                        ? "bg-amber-500/20 text-amber-600 dark:text-amber-300"
                        : "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                    }`}
                  >
                    {u.role}
                  </button>
                  {u.id !== currentUser.id && (
                    <button
                      type="button"
                      onClick={() => deleteUser(u.id)}
                      className="text-zinc-400 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
