import { useEffect } from "react"
import { Keyboard, X } from "lucide-react"

interface ShortcutsModalProps {
  open: boolean
  onClose: () => void
}

const SHORTCUTS = [
  { keys: ["Ctrl", "K"], desc: "Hızlı Arama ve Komut Paletini aç / kapat" },
  { keys: ["Alt", "A"], desc: "ULUĞ AI Asistan çekmecesini aç / kapat" },
  { keys: ["?"], desc: "Klavye kısayolları penceresini göster" },
  { keys: ["T"], desc: "Aydınlık / Karanlık tema arasında geçiş yap" },
  { keys: ["G", "H"], desc: "Ana Sayfa (Keşfet)" },
  { keys: ["G", "D"], desc: "Üniversite Bölümleri Dizini" },
  { keys: ["G", "M"], desc: "Etkileşimli Müfredat Haritası" },
  { keys: ["G", "A"], desc: "Tam Depo Arşivi" },
  { keys: ["G", "C"], desc: "Açık Veri & Görsel Galeri" },
  { keys: ["G", "S"], desc: "ULUĞ AI Stüdyo & Sınav" },
  { keys: ["G", "L"], desc: "Çalışma Defterim" },
  { keys: ["G", "P"], desc: "Üye Paneli & Pomodoro" },
  { keys: ["Esc"], desc: "Açık pencere veya arama paletini kapat" },
]

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Klavye Kısayolları"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <Keyboard className="h-4 w-4 text-indigo-500" />
            <span>Klavye Kısayolları</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            aria-label="Kapat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-zinc-100 px-5 py-2 dark:divide-zinc-900">
          {SHORTCUTS.map((item) => (
            <div key={item.desc} className="flex items-center justify-between gap-4 py-2.5">
              <span className="text-xs text-zinc-600 dark:text-zinc-300">{item.desc}</span>
              <span className="flex shrink-0 items-center gap-1">
                {item.keys.map((k, idx) => (
                  <span key={`${k}-${idx}`} className="inline-flex items-center gap-1">
                    {idx > 0 && <span className="text-[10px] text-zinc-400">+</span>}
                    <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                      {k}
                    </kbd>
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
