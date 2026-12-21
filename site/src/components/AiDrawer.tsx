import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { ArrowUpRight, Bot, Send, Sparkles, X } from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform } from "../lib/auth"
import { askUlugAi, type AiChatMessage } from "../lib/aiEngine"

const QUICK_PROMPTS = [
  "Yapay zeka ve veri için en iyi bölümleri öner",
  "Bilgisayar Mühendisliği için 4 haftalık çalışma planı çıkar",
  "Bilgisayar Mühendisliği vs Yazılım Mühendisliği karşılaştır",
  "Tıp için hızlı öz-değerlendirme quizi oluştur",
]

export function AiDrawer() {
  const { catalog } = useApp()
  const { state, aiDrawerOpen, setAiDrawerOpen, aiContextPrompt, clearAiContextPrompt } =
    usePlatform()
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<AiChatMessage[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!catalog) return
    setMessages((prev) => {
      if (prev.length > 0) return prev
      const s = catalog.stats
      return [
        {
          id: "welcome",
          role: "assistant",
          content: `Merhaba! Ben **ULUĞ AI**. ${s.uni_disciplines.toLocaleString("tr-TR")} üniversite bölümü, ${s.course_modules.toLocaleString("tr-TR")} ders modülü, ${s.monographs.toLocaleString("tr-TR")} araştırma monografı ve ${(s.corpus_records || 0).toLocaleString("tr-TR")} açık akademik veri kaydı (MIT OCW, OpenAlex, arXiv, OpenStax) üzerinde sana çalışma planı çıkarabilir, bölüm karşılaştırabilir veya quiz üretebilirim.`,
          ts: Date.now(),
        },
      ]
    })
  }, [catalog])

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || !catalog || busy) return
    const userMsg: AiChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      ts: Date.now(),
    }
    const history = messages.map((m) => ({ role: m.role, content: m.content }))
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setBusy(true)
    const reply = await askUlugAi(trimmed, catalog, state.aiSettings, history)
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: "assistant",
        mode: reply.mode,
        content: reply.text,
        links: reply.links,
        ts: Date.now(),
      },
    ])
    setBusy(false)
  }

  useEffect(() => {
    if (aiDrawerOpen && aiContextPrompt) {
      const p = aiContextPrompt
      clearAiContextPrompt()
      void sendPrompt(p)
    }
  }, [aiDrawerOpen, aiContextPrompt])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, busy])

  if (!aiDrawerOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={() => setAiDrawerOpen(false)}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="ULUĞ AI Akademik Asistan"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="text-sm font-semibold text-zinc-950 dark:text-white">ULUĞ AI</div>
              <div className="font-mono text-[10px] text-zinc-500">
                {state.aiSettings.provider === "local" || !state.aiSettings.apiKey
                  ? "Yerel Akademik Motor · Anlık"
                  : `${state.aiSettings.provider.toUpperCase()} · Canlı API`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              to="/ai"
              onClick={() => setAiDrawerOpen(false)}
              className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 hover:border-indigo-500/50 hover:text-indigo-500 dark:border-zinc-800 dark:text-zinc-300"
            >
              Tam Ekran
            </Link>
            <button
              type="button"
              onClick={() => setAiDrawerOpen(false)}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                }`}
              >
                {m.role === "assistant" ? (
                  <div className="space-y-1">
                    {m.mode && (
                      <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-indigo-500">
                        {m.mode}
                      </div>
                    )}
                    <div className="prose prose-xs prose-zinc dark:prose-invert max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                    </div>
                  </div>
                ) : (
                  m.content
                )}
              </div>

              {m.links && m.links.length > 0 && (
                <div className="mt-2 flex max-w-[92%] flex-wrap gap-1.5">
                  {m.links.map((lk) => (
                    <Link
                      key={lk.to + lk.title}
                      to={lk.to}
                      onClick={() => setAiDrawerOpen(false)}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-indigo-300"
                    >
                      <span>{lk.title}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {busy && (
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Bot className="h-4 w-4 animate-pulse text-indigo-500" />
              <span>ULUĞ AI düşünüyor...</span>
            </div>
          )}

          {messages.length <= 1 && (
            <div className="space-y-1.5 pt-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Hızlı Sorular
              </div>
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendPrompt(q)}
                  className="block w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-left text-xs text-zinc-600 transition hover:border-indigo-500/50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void sendPrompt(input)
          }}
          className="flex items-center gap-2 border-t border-zinc-200 p-3 dark:border-zinc-800"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Bir soru sor, plan veya quiz iste..."
            className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white transition hover:bg-indigo-500 disabled:opacity-40"
            aria-label="Gönder"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </aside>
    </div>
  )
}
