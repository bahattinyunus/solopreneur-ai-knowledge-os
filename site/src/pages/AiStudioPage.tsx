import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { ArrowUpRight, Award, Bot, CheckCircle2, ClipboardCheck, KeyRound, Send, Settings2, Sparkles } from "lucide-react"
import { useApp } from "../lib/store"
import { usePlatform, type AiSettings } from "../lib/auth"
import { askUlugAi, type AiChatMessage } from "../lib/aiEngine"
import type { CatalogData, DisciplineItem } from "../lib/types"

interface QuizQuestion {
  q: string
  options: string[]
  answerIdx: number
  explanation: string
}

const QUIZ_SCORES_KEY = "ulug_quiz_scores_v1"

function loadBestScores(): Record<string, { score: number; total: number; ts: number }> {
  try {
    const raw = localStorage.getItem(QUIZ_SCORES_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function hashSeed(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

function shuffleWithCorrect(
  correct: string,
  distractors: string[],
  seed: string,
): { options: string[]; answerIdx: number } {
  const unique = [correct]
  for (const d of distractors) {
    const clean = d.trim()
    if (clean && !unique.includes(clean)) unique.push(clean)
    if (unique.length === 4) break
  }
  const fallbackPool = [
    "Genel Kültür ve Seçmeli Dersler",
    "Diğer Kaynaklar (Bölüm Dışı)",
    "Sadece Lisansüstü Seminer Programı",
    "Bağımsız Sertifika Atölyesi",
  ]
  for (const fb of fallbackPool) {
    if (unique.length === 4) break
    if (!unique.includes(fb)) unique.push(fb)
  }
  const indexed = unique.map((text, idx) => ({ text, isCorrect: idx === 0 }))
  const h = hashSeed(seed)
  // Deterministic Fisher-Yates shuffle
  let s = h || 1
  const nextRand = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 0xffffffff
  }
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1))
    const tmp = indexed[i]
    indexed[i] = indexed[j]
    indexed[j] = tmp
  }
  return {
    options: indexed.map((x) => x.text),
    answerIdx: indexed.findIndex((x) => x.isCorrect),
  }
}

function buildCatalogDeptQuiz(dept: DisciplineItem, catalog: CatalogData): QuizQuestion[] {
  const isMyo = dept.degree_level === "onlisans"
  const otherGroups = catalog.uni_groups
    .filter((g) => g.id !== dept.uni_group)
    .map((g) => g.title)
  const gStart = hashSeed(dept.page_slug) % Math.max(1, otherGroups.length - 3)
  const q1 = shuffleWithCorrect(
    dept.uni_group_title,
    otherGroups.slice(gStart, gStart + 4),
    `${dept.page_slug}-q1`,
  )

  const deptMods = catalog.modules.filter((m) => m.dept_page_slug === dept.page_slug)
  const otherMods = catalog.modules.filter((m) => m.dept_page_slug !== dept.page_slug)
  const mIdx = hashSeed(`${dept.page_slug}-m`) % Math.max(1, deptMods.length)
  const targetMod = deptMods[mIdx]
  const omStart = hashSeed(`${dept.page_slug}-om`) % Math.max(1, otherMods.length - 4)
  const q2 = targetMod
    ? shuffleWithCorrect(
        `${targetMod.title} (Kademe ${targetMod.tier})`,
        otherMods.slice(omStart, omStart + 5).map((m) => `${m.title} (Kademe ${m.tier})`),
        `${dept.page_slug}-q2`,
      )
    : shuffleWithCorrect(
        "Kademe 00 — Temel Kavramlar ve Akademik Hazırlık",
        [
          "Kademe 06 — İleri Araştırma Monografları",
          "Yalnızca Bitirme Tezi Savunması",
          "Hiçbir ön koşul olmadan staj",
        ],
        `${dept.page_slug}-q2`,
      )

  const q3 = shuffleWithCorrect(
    isMyo ? "Ön Lisans (MYO · 2 Yıl)" : "Lisans (Fakülte · 4 Yıl)",
    [
      isMyo ? "Lisans (Fakülte · 4 Yıl)" : "Ön Lisans (MYO · 2 Yıl)",
      "Yalnızca Doktora (4 Yıl)",
      "Hafta Sonu Mikro-Sertifika (2 Hafta)",
    ],
    `${dept.page_slug}-q3`,
  )

  const q4 = shuffleWithCorrect(
    "Kademe 00 (Temeller) → 01–03 (Çekirdek & Uygulama) → 04–06 (Araştırma & Sentez)",
    [
      "Kademe 06 (Araştırma) → 00 (Temeller) sırasıyla tersine ilerlemek",
      "Sadece ders başlıklarına göz atıp not tutmamak",
      "Tüm temel kademeleri atlayıp doğrudan monograf yazmak",
    ],
    `${dept.page_slug}-q4`,
  )

  const deptMonos = catalog.monographs.filter((m) => m.dept_page_slug === dept.page_slug)
  const otherMonos = catalog.monographs.filter((m) => m.dept_page_slug !== dept.page_slug)
  const moStart = hashSeed(`${dept.page_slug}-mo`) % Math.max(1, otherMonos.length - 4)
  const q5 =
    deptMonos.length > 0
      ? shuffleWithCorrect(
          deptMonos[0].title,
          otherMonos.slice(moStart, moStart + 5).map((m) => m.title),
          `${dept.page_slug}-q5`,
        )
      : shuffleWithCorrect(
          "Kademe notları, aktif hatırlama (quiz), Pomodoro döngüleri ve açık veri literatürü sentezi",
          [
            "Tek seferde mola vermeden pasif okuma ve ezber",
            "Kaynak ve atıf doğrulamadan özet çıkarmak",
            "Disiplinlerarası bağlantıları tamamen görmezden gelmek",
          ],
          `${dept.page_slug}-q5`,
        )

  return [
    {
      q: `${dept.name} programı ULUĞ akademik yapısında hangi Fakülte veya MYO altında yer alır?`,
      options: q1.options,
      answerIdx: q1.answerIdx,
      explanation: `${dept.name}, ${dept.uni_group_title} bünyesinde yer almaktadır.`,
    },
    {
      q: targetMod
        ? `Aşağıdaki ders modüllerinden hangisi doğrudan ${dept.name} müfredatına aittir?`
        : `${dept.name} programında ULUĞ 00–06 protokolüne göre ilk tamamlanması gereken katman hangisidir?`,
      options: q2.options,
      answerIdx: q2.answerIdx,
      explanation: targetMod
        ? `"${targetMod.title}", ${dept.name} bölümünün Kademe ${targetMod.tier} (${targetMod.tier_label}) modülüdür.`
        : "ULUĞ protokolü her disiplinde önce Kademe 00 temelleriyle sağlam kavramsal zemin kurar.",
    },
    {
      q: `${dept.name} hangi derece düzeyinde ve sürede yapılandırılmıştır?`,
      options: q3.options,
      answerIdx: q3.answerIdx,
      explanation: `${dept.name}, ${isMyo ? "2 yıllık uygulamalı Ön Lisans (MYO)" : "4 yıllık Lisans"} programı olarak sınıflandırılır.`,
    },
    {
      q: `${dept.name} alanında kalıcı uzmanlık için ULUĞ 00–06 kademe sırası nasıl izlenmelidir?`,
      options: q4.options,
      answerIdx: q4.answerIdx,
      explanation: "Kademe 00 temellerinden başlayıp 06 araştırma ve sentez katmanına aşamalı yükselmek en yüksek verimi sağlar.",
    },
    {
      q:
        deptMonos.length > 0
          ? `Aşağıdaki araştırma monograflarından hangisi ${dept.name} bölümüne aittir?`
          : `${dept.name} çalışmasında en etkili bilimsel öğrenme stratejisi hangisidir?`,
      options: q5.options,
      answerIdx: q5.answerIdx,
      explanation:
        deptMonos.length > 0
          ? `"${deptMonos[0].title}" (${deptMonos[0].id}), ${dept.name} bölümünün hakemli düzeydeki araştırma monografıdır.`
          : "Aktif hatırlama, aralıklı tekrar ve açık erişim makale sentezi uzun süreli uzmanlık oluşturur.",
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
    title: "Açık Veri & MIT OCW",
    prompt: "MIT OCW, OpenAlex makaleler ve açık ders kitaplarına nasıl ulaşırım?",
  },
]

export function AiStudioPage() {
  const { catalog, uniDisciplines } = useApp()
  const { state, updateAiSettings, addXp, pushToast } = usePlatform()
  const [searchParams, setSearchParams] = useSearchParams()
  const [studioTab, setStudioTab] = useState<"chat" | "quiz">(() =>
    searchParams.get("tab") === "quiz" ? "quiz" : "chat",
  )
  const [showSettings, setShowSettings] = useState(false)
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [bestScores, setBestScores] = useState(() => loadBestScores())

  // Interactive Quiz State
  const [quizSlug, setQuizSlug] = useState(() => {
    const paramDept = searchParams.get("dept")
    if (paramDept && uniDisciplines.some((d) => d.page_slug === paramDept)) return paramDept
    return (
      uniDisciplines.find((d) => d.slug === "bilgisayar_muhendisligi")?.page_slug ||
      uniDisciplines[0]?.page_slug ||
      ""
    )
  })
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const t = searchParams.get("tab")
    if (t === "quiz" || t === "chat") setStudioTab(t)
    const d = searchParams.get("dept")
    if (d && uniDisciplines.some((x) => x.page_slug === d) && d !== quizSlug) {
      setQuizSlug(d)
      setAnswers({})
      setSubmitted(false)
    }
  }, [searchParams, uniDisciplines])

  const quizDept = uniDisciplines.find((d) => d.page_slug === quizSlug) || uniDisciplines[0]
  const quizQuestions = useMemo(
    () => (quizDept && catalog ? buildCatalogDeptQuiz(quizDept, catalog) : []),
    [quizDept, catalog],
  )
  const score = quizQuestions.filter((qq, idx) => answers[idx] === qq.answerIdx).length
  const bestForDept = quizDept ? bestScores[quizDept.page_slug] : undefined

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      mode: "Yerel Akademik Motor",
      content:
        "### ULUĞ AI Çalışma Stüdyosuna Hoş Geldin\n\n" +
        "Şu an **Yerel Akademik Motor** ile ücretsiz ve anlık çalışıyorsun. İstersen sağ üstteki **API Ayarları** bölümünden kendi **Gemini, OpenAI veya OpenRouter** anahtarını ekleyerek çok turlu canlı LLM moduna geçebilirsin.",
      ts: Date.now(),
    },
  ])

  const send = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || !catalog || busy) return
    const history = messages.map((m) => ({ role: m.role, content: m.content }))
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: trimmed, ts: Date.now() },
    ])
    setInput("")
    setBusy(true)
    const res = await askUlugAi(trimmed, catalog, state.aiSettings, history)
    addXp(5)
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: "assistant",
        mode: res.mode,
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
              onClick={() => {
                setStudioTab("chat")
                setSearchParams({ tab: "chat" }, { replace: true })
              }}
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
              onClick={() => {
                setStudioTab("quiz")
                setSearchParams(
                  quizSlug ? { tab: "quiz", dept: quizSlug } : { tab: "quiz" },
                  { replace: true },
                )
              }}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 font-medium transition ${
                studioTab === "quiz"
                  ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500"
              }`}
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>İnteraktif Sınav (5 Soru)</span>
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
            <div className="flex flex-wrap items-center gap-2">
              {bestForDept && (
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-600 dark:text-amber-300">
                  <Award className="h-4 w-4" />
                  <span>
                    En İyi: {bestForDept.score}/{bestForDept.total}
                  </span>
                </div>
              )}
              {submitted && (
                <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    Skor: {score} / {quizQuestions.length}
                  </span>
                </div>
              )}
            </div>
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
                  if (quizDept) {
                    setBestScores((prev) => {
                      const prevBest = prev[quizDept.page_slug]
                      if (prevBest && prevBest.score >= score) return prev
                      const next = {
                        ...prev,
                        [quizDept.page_slug]: {
                          score,
                          total: quizQuestions.length,
                          ts: Date.now(),
                        },
                      }
                      try {
                        localStorage.setItem(QUIZ_SCORES_KEY, JSON.stringify(next))
                      } catch {
                        // ignore
                      }
                      return next
                    })
                  }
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
                  <div className="space-y-1.5">
                    {m.mode && (
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-500">
                        {m.mode}
                      </div>
                    )}
                    <div className="prose prose-sm prose-zinc dark:prose-invert max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                    </div>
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
