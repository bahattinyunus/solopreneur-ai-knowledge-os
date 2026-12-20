import { useState } from "react"
import { Link } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { ArrowUpRight, Bot, CheckCircle2, ClipboardCheck, KeyRound, Send, Settings2, Sparkles } from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform, type AiSettings } from "../lib/auth"
import { askUlugAi, type AiChatMessage } from "../lib/aiEngine"

interface QuizQuestion {
  q: string
  options: string[]
  answerIdx: number
  explanation: string
}

function buildDeptQuiz(deptName: string, facultyTitle: string, isMyo: boolean): QuizQuestion[] {
  return [
    {
      q: `${deptName} programında ULUĞ 00–06 müfredat protokolüne göre ilk öğrenilmesi gereken katman hangisidir?`,
      options: [
        "Kademe 00 — Temel Kavramlar, Ön Koşullar ve Metodoloji",
        "Kademe 06 — İleri Araştırma Monografları",
        "Yalnızca son sınıf seçmeli proje dersleri",
        "Hiçbir ön koşul olmadan tez yazımı",
      ],
      answerIdx: 0,
      explanation: "ULUĞ protokolü her disiplinde önce Kademe 00 temelleriyle sağlam kavramsal zemin kurar.",
    },
    {
      q: `${deptName} programı ULUĞ akademik sınıflandırmasında hangi birim altında yer alır?`,
      options: [
        facultyTitle,
        "Diğer Kaynaklar (Bölüm Dışı)",
        "Yalnızca Doktora Enstitüsü",
        "Sertifika Programları",
      ],
      answerIdx: 0,
      explanation: `${deptName}, ${facultyTitle} bünyesinde ${isMyo ? "2 yıllık Ön Lisans (MYO)" : "4 yıllık Lisans"} programı olarak sınıflandırılır.`,
    },
    {
      q: `${deptName} alanında kalıcı uzmanlık kazanmak için en etkili çalışma döngüsü hangisidir?`,
      options: [
        "Kademe 00–06 sırasıyla ilerlemek, kişisel sayfa notları almak ve Pomodoro + quiz ile pekiştirmek",
        "Sadece ders başlıklarına göz atıp not tutmamak",
        "Temel dersleri atlayıp yalnızca ileri makale okumak",
        "Tek seferde mola vermeden ezber yapmak",
      ],
      answerIdx: 0,
      explanation: "Aktif hatırlama (quiz), aralıklı tekrar (Pomodoro) ve kendi notlarını üretmek öğrenme verimini en üst düzeye çıkarır.",
    },
  ]
}

const STUDIO_PRESETS = [
  {
    title: "Bölüm & Kariyer Danışmanı",
    prompt: "Yapay zeka, veri ve ekonomi alanlarını birleştiren en iyi üniversite bölümlerini öner",
  },
  {
    title: "4 Haftalık Çalışma Planı",
    prompt: "Bilgisayar Mühendisliği için 4 haftalık 00-06 çalışma planı çıkar",
  },
  {
    title: "İki Bölümü Karşılaştır",
    prompt: "Bilgisayar Mühendisliği vs Yazılım Mühendisliği karşılaştır",
  },
  {
    title: "Hızlı Quiz Oluştur",
    prompt: "Psikoloji bölümü için 3 soruluk hızlı quiz oluştur",
  },
]

export function AiStudioPage() {
  const { catalog, uniDisciplines } = useApp()
  const { state, updateAiSettings, addXp, pushToast } = usePlatform()
  const [studioTab, setStudioTab] = useState<"chat" | "quiz">("chat")
  const [showSettings, setShowSettings] = useState(false)
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)

  // Interactive Quiz State
  const [quizSlug, setQuizSlug] = useState(
    uniDisciplines.find((d) => d.slug === "bilgisayar_muhendisligi")?.page_slug ||
      uniDisciplines[0]?.page_slug ||
      "",
  )
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)

  const quizDept = uniDisciplines.find((d) => d.page_slug === quizSlug) || uniDisciplines[0]
  const quizQuestions = quizDept
    ? buildDeptQuiz(quizDept.name, quizDept.uni_group_title, quizDept.degree_level === "onlisans")
    : []
  const score = quizQuestions.filter((qq, idx) => answers[idx] === qq.answerIdx).length
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      content:
        "### ULUĞ AI Çalışma Stüdyosuna Hoş Geldin\n\n" +
        "Şu an **Yerel Akademik Motor** ile ücretsiz ve anlık çalışıyorsun. İstersen sağ üstteki **API Ayarları** bölümünden kendi **Gemini, OpenAI veya OpenRouter** anahtarını ekleyerek canlı LLM moduna geçebilirsin.",
      ts: Date.now(),
    },
  ])

  const send = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || !catalog || busy) return
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: trimmed, ts: Date.now() },
    ])
    setInput("")
    setBusy(true)
    const res = await askUlugAi(trimmed, catalog, state.aiSettings)
    addXp(5)
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: res.text,
        links: res.links,
        ts: Date.now(),
      },
    ])
    setBusy(false)
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Yapay Zeka Destekli Akademik Danışman</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            ULUĞ AI Stüdyo
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100/70 p-0.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setStudioTab("chat")}
              className={`rounded-md px-3 py-1.5 font-medium transition ${
                studioTab === "chat"
                  ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500"
              }`}
            >
              AI Sohbet
            </button>
            <button
              type="button"
              onClick={() => setStudioTab("quiz")}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 font-medium transition ${
                studioTab === "quiz"
                  ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500"
              }`}
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>İnteraktif Sınav</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowSettings((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-indigo-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span>API Ayarları</span>
          </button>
        </div>
      </div>

      {/* Optional BYOK Settings Panel */}
      {showSettings && (
        <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
            <KeyRound className="h-4 w-4" />
            <span>Sağlayıcı ve API Anahtarı (Yalnızca tarayıcında saklanır)</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-zinc-500">Motor</label>
              <select
                value={state.aiSettings.provider}
                onChange={(e) =>
                  updateAiSettings({ provider: e.target.value as AiSettings["provider"] })
                }
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option value="local">Yerel Akademik Motor (Ücretsiz / Anlık)</option>
                <option value="gemini">Google Gemini API</option>
                <option value="openai">OpenAI API</option>
                <option value="openrouter">OpenRouter API</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-zinc-500">Model</label>
              <input
                type="text"
                value={state.aiSettings.model}
                onChange={(e) => updateAiSettings({ model: e.target.value })}
                placeholder="gemini-2.5-flash / gpt-4o-mini"
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-zinc-500">API Key</label>
              <input
                type="password"
                value={state.aiSettings.apiKey}
                onChange={(e) => updateAiSettings({ apiKey: e.target.value })}
                placeholder="Opsiyonel — yerel modda boş bırak"
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
          </div>
        </div>
      )}

      {studioTab === "quiz" ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
            <div className="min-w-[240px] flex-1">
              <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
                Sınav Bölümü Seç
              </label>
              <select
                value={quizSlug}
                onChange={(e) => {
                  setQuizSlug(e.target.value)
                  setAnswers({})
                  setSubmitted(false)
                }}
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-950"
              >
                {[...uniDisciplines]
                  .sort((a, b) => a.name.localeCompare(b.name, "tr"))
                  .map((d) => (
                    <option key={d.page_slug} value={d.page_slug}>
                      {d.name} ({d.uni_group_title})
                    </option>
                  ))}
              </select>
            </div>
            {submitted && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  Skor: {score} / {quizQuestions.length}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {quizQuestions.map((item, qIdx) => (
              <div
                key={item.q}
                className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                  {qIdx + 1}. {item.q}
                </div>
                <div className="mt-3 grid gap-2">
                  {item.options.map((opt, oIdx) => {
                    const picked = answers[qIdx] === oIdx
                    const isRight = submitted && oIdx === item.answerIdx
                    const isWrong = submitted && picked && oIdx !== item.answerIdx
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition ${
                          isRight
                            ? "border-emerald-500 bg-emerald-500/15 font-medium text-emerald-700 dark:text-emerald-300"
                            : isWrong
                              ? "border-red-500 bg-red-500/15 text-red-600 dark:text-red-300"
                              : picked
                                ? "border-indigo-500 bg-indigo-500/10 font-medium text-indigo-600 dark:text-indigo-300"
                                : "border-zinc-200 bg-zinc-50/70 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
                {submitted && (
                  <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <strong>Açıklama:</strong> {item.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            {!submitted ? (
              <button
                type="button"
                disabled={Object.keys(answers).length < quizQuestions.length}
                onClick={() => {
                  setSubmitted(true)
                  addXp(20)
                  pushToast(`Sınav tamamlandı: ${score}/${quizQuestions.length} (+20 XP).`, "success")
                }}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-40"
              >
                Sınavı Bitir &amp; Puanla (+20 XP)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAnswers({})
                  setSubmitted(false)
                }}
                className="rounded-xl border border-zinc-200 px-4 py-2.5 text-xs font-semibold dark:border-zinc-800"
              >
                Tekrar Çöz
              </button>
            )}
          </div>
        </div>
      ) : (
      <>
      {/* Quick Presets */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {STUDIO_PRESETS.map((p) => (
          <button
            key={p.title}
            type="button"
            onClick={() => void send(p.prompt)}
            className="rounded-xl border border-zinc-200 bg-white p-3.5 text-left transition hover:border-indigo-500/50 dark:border-zinc-800/80 dark:bg-zinc-900/40"
          >
            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{p.title}</div>
            <div className="mt-1 line-clamp-2 text-[11px] text-zinc-500">{p.prompt}</div>
          </button>
        ))}
      </div>

      {/* Chat Surface */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="max-h-[55vh] min-h-[340px] space-y-4 overflow-y-auto p-5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                }`}
              >
                {m.role === "assistant" ? (
                  <div className="prose prose-sm prose-zinc dark:prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  m.content
                )}
              </div>

              {m.links && m.links.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.links.map((lk) => (
                    <Link
                      key={lk.to + lk.title}
                      to={lk.to}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 hover:border-indigo-500/60 hover:text-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      <span>{lk.title}</span>
                      <span className="font-mono text-[10px] opacity-65">{lk.badge}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {busy && (
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Bot className="h-4 w-4 animate-pulse text-indigo-500" />
              <span>Yanıt hazırlanıyor...</span>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            void send(input)
          }}
          className="flex items-center gap-2 border-t border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Bölüm önerisi, çalışma planı, karşılaştırma veya quiz iste..."
            className="flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-40"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Gönder</span>
          </button>
        </form>
      </div>
      </>
      )}
    </div>
  )
}
