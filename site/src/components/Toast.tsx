import { CheckCircle2, Info, Sparkles } from "lucide-react"
import { usePlatform } from "../lib/auth"

export function ToastViewport() {
  const { toasts } = usePlatform()
  if (toasts.length === 0) return null

  return (
    <div
      className="no-print pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col gap-2 sm:right-6 sm:bottom-6"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white/95 px-4 py-2.5 text-xs font-medium text-zinc-900 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-100"
        >
          {t.tone === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
          ) : t.tone === "ai" ? (
            <Sparkles className="h-4 w-4 shrink-0 text-indigo-500" />
          ) : (
            <Info className="h-4 w-4 shrink-0 text-sky-500" />
          )}
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  )
}
