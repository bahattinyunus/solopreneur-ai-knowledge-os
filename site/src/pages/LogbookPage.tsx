import { useRef } from "react"
import { Link } from "react-router-dom"
import { Bookmark, CheckCircle2, Clock, Download, FileText, Trash2, Upload } from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"

export function LogbookPage() {
  const { study, toggleBookmark, toggleCompleted, importStudy, clearStudy } = useApp()
  const { pushToast } = usePlatform()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(study, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "ulug-calisma-defteri.json"
    a.click()
    URL.revokeObjectURL(url)
    pushToast("Çalışma defteri JSON olarak indirildi.", "success")
  }

  const exportMarkdown = () => {
    const lines = [
      "# ULUĞ Kişisel Çalışma Defteri",
      "",
      `- **Kayıtlı İçerik:** ${study.bookmarks.length}`,
      `- **Tamamlanan İçerik:** ${study.completed.length}`,
      `- **Son Ziyaret:** ${study.recent.length}`,
      "",
      "## Çalışma Listem",
      ...(study.bookmarks.length
        ? study.bookmarks.map((x) => `- [ ] **${x.title}** (${x.badge})`)
        : ["- Henüz kayıt yok."]),
      "",
      "## Tamamlananlar",
      ...(study.completed.length
        ? study.completed.map((x) => `- [x] **${x.title}** (${x.badge})`)
        : ["- Henüz tamamlanan yok."]),
      "",
    ]
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "ulug-calisma-raporu.md"
    a.click()
    URL.revokeObjectURL(url)
    pushToast("Markdown çalışma raporu indirildi.", "success")
  }

  const handleImportFile = async (file?: File | null) => {
    if (!file) return
    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      if (!parsed || typeof parsed !== "object") throw new Error("Geçersiz JSON")
      importStudy({
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        recent: Array.isArray(parsed.recent) ? parsed.recent : [],
      })
      pushToast("Çalışma defteri yedeği başarıyla birleştirildi.", "success")
    } catch {
      pushToast("Yedek dosyası okunamadı. Geçerli bir ULUĞ JSON dosyası seçin.", "info")
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
            Kişisel Çalışma Takibi
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Çalışma Defterim
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Tüm kayıtların tarayıcında yerel olarak saklanır; hesap gerektirmez.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => handleImportFile(e.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>JSON İçe Aktar</span>
          </button>
          <button
            type="button"
            onClick={exportMarkdown}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Markdown Rapor</span>
          </button>
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Download className="h-3.5 w-3.5" />
            <span>JSON İndir</span>
          </button>
          <button
            type="button"
            onClick={() => {
              clearStudy()
              pushToast("Çalışma defteri temizlendi.", "info")
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-500 hover:border-red-500/40 hover:text-red-500 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Temizle</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div className="text-xs text-zinc-500">Kayıtlı</div>
          <div className="mt-1 font-mono text-2xl font-bold">{study.bookmarks.length}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div className="text-xs text-zinc-500">Tamamlanan</div>
          <div className="mt-1 font-mono text-2xl font-bold text-emerald-500">
            {study.completed.length}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <div className="text-xs text-zinc-500">Son Ziyaret</div>
          <div className="mt-1 font-mono text-2xl font-bold">{study.recent.length}</div>
        </div>
      </div>

      {/* Bookmarks */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Bookmark className="h-4 w-4 text-indigo-500" /> Çalışma Listem
        </h2>
        {study.bookmarks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
            Henüz çalışma listene bölüm veya modül eklemedin.
          </p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {study.bookmarks.map((item) => (
              <div
                key={item.page_slug}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <Link to={`/p/${item.page_slug}`} className="min-w-0 flex-1 pr-3">
                  <div className="truncate text-sm font-medium hover:text-indigo-500">
                    {item.title}
                  </div>
                  <div className="font-mono text-[10px] text-zinc-400">{item.badge}</div>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleBookmark(item)}
                  className="text-xs text-zinc-400 hover:text-red-500"
                >
                  Kaldır
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Completed */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Tamamlananlar
        </h2>
        {study.completed.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
            Tamamladığın içerikler burada görünür.
          </p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {study.completed.map((item) => (
              <div
                key={item.page_slug}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <Link to={`/p/${item.page_slug}`} className="min-w-0 flex-1 pr-3">
                  <div className="truncate text-sm font-medium hover:text-indigo-500">
                    {item.title}
                  </div>
                  <div className="font-mono text-[10px] text-zinc-400">{item.badge}</div>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleCompleted(item)}
                  className="text-xs text-zinc-400 hover:text-red-500"
                >
                  Kaldır
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Clock className="h-4 w-4 text-zinc-400" /> Son Ziyaret Edilenler
        </h2>
        {study.recent.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
            Gezdiğin sayfalar burada otomatik listelenir.
          </p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {study.recent.map((item) => (
              <Link
                key={item.page_slug}
                to={`/p/${item.page_slug}`}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-3 transition hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div className="truncate text-sm font-medium">{item.title}</div>
                <div className="font-mono text-[10px] text-zinc-400">{item.badge}</div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
