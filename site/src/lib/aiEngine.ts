import type { AiSettings } from "./auth"
import { foldTurkish } from "./store"
import type { CatalogData, DisciplineItem } from "./types"

export interface AiChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  mode?: string
  links?: Array<{ title: string; to: string; badge: string }>
  ts: number
}

export interface AiHistoryTurn {
  role: "user" | "assistant"
  content: string
}

function findMatchingDepts(query: string, catalog: CatalogData): DisciplineItem[] {
  const folded = foldTurkish(query)
  const stopWords = new Set([
    "ve", "ile", "icin", "hangi", "bolum", "bolumu", "ders", "plan", "plani",
    "calisma", "ozet", "ozetle", "quiz", "test", "soru", "karsilastir", "vs",
    "fark", "nedir", "nasil", "oner", "oneri", "bana", "bir", "bu", "su",
  ])
  const tokens = folded
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2 && !stopWords.has(t))

  const uni = catalog.faculties
    .flatMap((f) => f.disciplines)
    .filter((d) => d.degree_level !== "extra")

  if (tokens.length === 0) {
    return uni.filter((d) => d.flagship).slice(0, 5)
  }

  return uni
    .map((d) => {
      const nameFold = foldTurkish(d.name)
      let score = 0
      for (const t of tokens) {
        if (nameFold === t) score += 20
        else if (nameFold.includes(t)) score += 10
        else if (d.search.includes(t)) score += 4
      }
      if (d.flagship && score > 0) score += 2
      return { d, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.d)
}

function runLocalAcademicAi(
  prompt: string,
  catalog: CatalogData,
): { text: string; links: Array<{ title: string; to: string; badge: string }> } {
  const folded = foldTurkish(prompt)
  const depts = findMatchingDepts(prompt, catalog)
  const links: Array<{ title: string; to: string; badge: string }> = depts.slice(0, 4).map((d) => ({
    title: d.name,
    to: `/p/${d.page_slug}`,
    badge: d.degree_level === "onlisans" ? "MYO" : d.flagship ? "Amiral 7/7" : "Lisans",
  }))

  // 1. Comparison intent
  if ((folded.includes("karsilastir") || folded.includes(" vs ") || folded.includes("fark")) && depts.length >= 2) {
    const [a, b] = depts
    const text = [
      `### ${a.name} vs ${b.name}`,
      "",
      `| Özellik | ${a.name} | ${b.name} |`,
      `| :--- | :--- | :--- |`,
      `| Fakülte / MYO | ${a.uni_group_title} | ${b.uni_group_title} |`,
      `| Derece | ${a.degree_level === "onlisans" ? "Ön Lisans (2 Yıl)" : "Lisans (4 Yıl)"} | ${b.degree_level === "onlisans" ? "Ön Lisans (2 Yıl)" : "Lisans (4 Yıl)"} |`,
      `| Kademe Kapsamı | ${a.tier_count}/7 | ${b.tier_count}/7 |`,
      `| Ders Modülü | ${a.modules} | ${b.modules} |`,
      `| Araştırma Monografı | ${a.monographs} | ${b.monographs} |`,
      "",
      "**Öneri:** İki bölümü detaylı yan yana incelemek için üst menüden **Karşılaştır** aracını kullanabilir veya aşağıdaki bağlantılardan müfredatlarına geçebilirsin.",
    ].join("\n")
    return { text, links: links.slice(0, 2) }
  }

  // 2. Study Plan / Roadmap intent
  if (folded.includes("plan") || folded.includes("program") || folded.includes("yol harita") || folded.includes("nasil calis")) {
    const target = depts[0]
    const targetName = target ? target.name : "Seçtiğin Akademik Alan"
    const mods = target
      ? catalog.modules.filter((m) => m.dept_page_slug === target.page_slug).slice(0, 4)
      : catalog.modules.slice(0, 3)

    for (const m of mods) {
      links.push({ title: m.title, to: `/p/${m.page_slug}`, badge: `Kademe ${m.tier}` })
    }

    const text = [
      `### ${targetName} — 4 Haftalık 00–06 Çalışma Planı`,
      "",
      "- **1. Hafta (Kademe 00–01 · Temeller):** Temel kavram haritasını çıkar, günde 2 Pomodoro (50 dk) ile giriş ders notlarını tamamla.",
      "- **2. Hafta (Kademe 02–03 · Çekirdek & Uygulama):** Çekirdek teoriyi pratik alıştırmalarla pekiştir ve sayfa altı **Kişisel Notlar** bölümüne özetlerini yaz.",
      "- **3. Hafta (Kademe 04–05 · Uzmanlaşma):** Seçili ders modüllerini bitirip her modül sonunda kendini 3 soruluk mini quiz ile sına.",
      "- **4. Hafta (Kademe 06 · Araştırma & Sentez):** İlgili araştırma monografını oku ve öğrendiklerini Üye Panelindeki Haftalık Planlayıcıda tamamlandı işaretle.",
      "",
      mods.length > 0
        ? `Bu alan için doğrudan başlanabilecek **${mods.length} ders modülü** aşağıda listelendi.`
        : "Başlamak için aşağıdaki ilgili bölüm sayfasını açıp **Listeye Ekle** butonuna basabilirsin.",
    ].join("\n")
    return { text, links: links.slice(0, 6) }
  }

  // 3. Quiz / Self-Test intent
  if (folded.includes("quiz") || folded.includes("test") || folded.includes("soru")) {
    const topic = depts[0]?.name || "Akademik Metodoloji"
    const text = [
      `### ${topic} — Hızlı Öz-Değerlendirme Quizi`,
      "",
      `**1. Kavramsal Temel:** ${topic} disiplininde Kademe 00–01 düzeyinde ilk kavranması gereken 3 temel problem alanı nelerdir?`,
      "",
      `**2. Uygulama & Analiz:** ${topic} alanında teorik bir modeli gerçek dünya verisiyle test ederken hangi doğrulama adımlarını izlersin?`,
      "",
      `**3. Disiplinlerarası Sentez:** ${topic} ile yapay zeka veya veri analitiğini birleştiren somut bir proje fikri tasarla.`,
      "",
      "> **İpucu:** 5 soruluk çoktan seçmeli etkileşimli sınav için **AI Stüdyo → İnteraktif Sınav** sekmesine geçebilir veya kendi Gemini/OpenAI anahtarını bağlayabilirsin.",
    ].join("\n")
    return { text, links: links.slice(0, 3) }
  }

  // 3b. Open Academic Data Corpus & Visual Gallery intent
  if (
    folded.includes("mit") ||
    folded.includes("ocw") ||
    folded.includes("makale") ||
    folded.includes("paper") ||
    folded.includes("arxiv") ||
    folded.includes("openalex") ||
    folded.includes("kitap") ||
    folded.includes("openstax") ||
    folded.includes("openlibrary") ||
    folded.includes("diyagram") ||
    folded.includes("galeri") ||
    folded.includes("wikipedia") ||
    folded.includes("taksonomi")
  ) {
    const s = catalog.stats
    const corpusLinks: Array<{ title: string; to: string; badge: string }> = [
      { title: "MIT OpenCourseWare", to: "/corpus?tab=mit", badge: `${(s.mit_courses || 0).toLocaleString("tr-TR")} Ders` },
      { title: "OpenAlex & arXiv Makaleler", to: "/corpus?tab=papers", badge: `${((s.openalex_papers || 0) + (s.arxiv_papers || 0)).toLocaleString("tr-TR")} Makale` },
      { title: "OpenAlex Bilgi Taksonomisi", to: "/corpus?tab=taxonomy", badge: `${(s.openalex_topics || 0).toLocaleString("tr-TR")} Konu` },
      { title: "OpenStax & OpenLibrary Kitapları", to: "/corpus?tab=books", badge: `${((s.openstax_books || 0) + (s.openlibrary_books || 0)).toLocaleString("tr-TR")} Kitap` },
      { title: "Diyagram & Polimat Galerisi", to: "/corpus?tab=gallery", badge: `${(s.diagrams_count || 0) + (s.polymaths_count || 0)} Görsel` },
      { title: "Wikipedia TR/EN Ansiklopedisi", to: "/corpus?tab=wiki", badge: "374 Disiplin" },
    ]
    const text = [
      "### Açık Akademik Veri & Görsel Korpusu",
      "",
      `ULUĞ içinde yerel olarak indekslenmiş **${(s.corpus_records || 0).toLocaleString("tr-TR")} açık akademik kayıt** ve **${(s.corpus_images || 0).toLocaleString("tr-TR")} doğrulanmış görsel** bulunuyor:`,
      "",
      `- **MIT OCW:** ${(s.mit_courses || 0).toLocaleString("tr-TR")} ders müfredatı`,
      `- **OpenAlex & arXiv:** ${((s.openalex_papers || 0) + (s.arxiv_papers || 0)).toLocaleString("tr-TR")} makale ve özet (tek tık APA/BibTeX kopyalama)`,
      `- **Bilgi Taksonomisi:** ${(s.openalex_topics || 0).toLocaleString("tr-TR")} küresel bilimsel konu`,
      `- **Ders Kitapları:** ${(s.openstax_books || 0).toLocaleString("tr-TR")} OpenStax + ${(s.openlibrary_books || 0).toLocaleString("tr-TR")} OpenLibrary kaynağı`,
      `- **Görsel Galeri:** ${(s.diagrams_count || 0)} bilimsel diyagram ve ${(s.polymaths_count || 0)} polimat portresi`,
      "",
      "Doğrudan ilgili sekmeye geçmek için aşağıdaki bağlantılara tıklayabilirsin.",
    ].join("\n")
    return { text, links: corpusLinks }
  }

  // 3c. Research Monographs intent
  if (folded.includes("monograf") || folded.includes("arastirma") || folded.includes("tez")) {
    const queryWords = folded
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3 && !["monograf", "monograflar", "arastirma", "tez", "icin", "bana", "oner"].includes(w))
    const monoHits =
      queryWords.length > 0
        ? catalog.monographs.filter((m) => queryWords.some((w) => m.search.includes(w))).slice(0, 5)
        : catalog.monographs.slice(0, 5)
    const finalMonos = monoHits.length > 0 ? monoHits : catalog.monographs.slice(0, 5)
    const monoLinks = finalMonos.map((m) => ({
      title: m.title,
      to: `/p/${m.page_slug}`,
      badge: m.id,
    }))
    const text = [
      `### Araştırma Monografları (${catalog.stats.monographs} Eser)`,
      "",
      "Sorunla eşleşen seçilmiş ileri düzey araştırma monografları:",
      "",
      ...finalMonos.map((m) => `- **${m.id} · ${m.title}** — *${m.dept_name}* (~${m.read_min} dk)`),
      "",
      "Tüm monografları filtrelemek için **Monograflar** dizinini açabilirsin.",
    ].join("\n")
    return { text, links: monoLinks }
  }

  // 3d. Polymath Tracks & Mental Models intent
  if (
    folded.includes("rota") ||
    folded.includes("polimat") ||
    folded.includes("zihinsel model") ||
    folded.includes("epistemoloji")
  ) {
    const trackLinks = catalog.tracks.slice(0, 4).map((t) => ({
      title: t.title,
      to: `/p/${t.page_slug}`,
      badge: t.code,
    }))
    trackLinks.push({
      title: "16 Zihinsel Model",
      to: "/p/guide--16-zihinsel-model",
      badge: "Epistemoloji",
    })
    trackLinks.push({
      title: "Etkileşimli Müfredat Haritası",
      to: "/map",
      badge: "Harita",
    })
    const sampleModels = catalog.mental_models.slice(0, 4)
    const text = [
      "### Polimatik Rotalar & 16 Zihinsel Model",
      "",
      `ULUĞ, disiplinlerarası sentez için **${catalog.tracks.length} polimatik rota** ve **${catalog.mental_models.length} epistemolojik zihinsel model** sunar.`,
      "",
      "**Örnek Modeller:**",
      ...sampleModels.map((mm) => `- **${mm.code} · ${mm.name}** (*${mm.thinker}*): ${mm.desc}`),
      "",
      "Rotaların fakülteler arası bağlantılarını **Etkileşimli Müfredat Haritası** üzerinde canlı olarak inceleyebilirsin.",
    ].join("\n")
    return { text, links: trackLinks }
  }

  // 4. General Recommendation / Discovery
  const matchingMods = catalog.modules
    .filter((m) =>
      foldTurkish(prompt)
        .split(/\s+/)
        .filter((w) => w.length >= 3)
        .some((w) => m.search.includes(w)),
    )
    .slice(0, 3)

  for (const m of matchingMods) {
    links.push({ title: m.title, to: `/p/${m.page_slug}`, badge: `Modül · ${m.tier}` })
  }

  if (depts.length > 0) {
    const bulletList = depts
      .slice(0, 4)
      .map(
        (d) =>
          `- **${d.name}** (${d.uni_group_title}) — ${d.modules} ders modülü, ${d.monographs} monograf`,
      )
      .join("\n")
    const text = [
      `Sorunla en güçlü eşleşen **ULUĞ** üniversite bölümleri:`,
      "",
      bulletList,
      "",
      "İstersen bu bölümlerden biri için **\"4 haftalık çalışma planı çıkar\"**, **\"iki bölümü karşılaştır\"** veya **\"quiz oluştur\"** yazabilirsin.",
    ].join("\n")
    return { text, links: links.slice(0, 6) }
  }

  return {
    text:
      "ULUĞ Akademik Motoru hazır! Bana şunları sorabilirsin:\n\n" +
      "- **Bölüm Önerisi:** *\"Yapay zeka ve finans ilgimi çekiyor, hangi bölümlere bakmalıyım?\"*\n" +
      "- **Çalışma Planı:** *\"Bilgisayar Mühendisliği için 4 haftalık çalışma planı çıkar\"*\n" +
      "- **Karşılaştırma:** *\"Bilgisayar Mühendisliği vs Yazılım Mühendisliği karşılaştır\"*\n" +
      "- **Quiz:** *\"Psikoloji için 3 soruluk hızlı quiz oluştur\"*",
    links: [],
  }
}

export async function askUlugAi(
  prompt: string,
  catalog: CatalogData,
  settings: AiSettings,
  history: AiHistoryTurn[] = [],
): Promise<{ text: string; links: Array<{ title: string; to: string; badge: string }>; mode: string }> {
  const local = runLocalAcademicAi(prompt, catalog)

  // Local zero-key mode
  if (settings.provider === "local" || !settings.apiKey.trim()) {
    return { ...local, mode: "Yerel Akademik Motor" }
  }

  const contextSummary = local.links
    .map((l) => `- ${l.title} (${l.badge})`)
    .join("\n")

  const stats = catalog.stats
  const systemPrompt =
    "Sen ULUĞ Evrensel Akademik Sisteminin Türkçe konuşan kıdemli akademik danışmanısın. " +
    `Kısa, net, yapılandırılmış Markdown yanıtlar ver. ULUĞ kataloğunda ${stats.lisans} Lisans, ${stats.onlisans} Ön Lisans (MYO), ${stats.course_modules.toLocaleString("tr-TR")} ders modülü, ${stats.monographs.toLocaleString("tr-TR")} araştırma monografı ve ${(stats.corpus_records || 0).toLocaleString("tr-TR")} açık akademik veri kaydı (MIT OCW, OpenAlex, arXiv, OpenStax, Wikipedia TR/EN) bulunur.\n` +
    (contextSummary ? `İlgili katalog kayıtları:\n${contextSummary}` : "")

  const recentHistory = history.slice(-6).filter((h) => h.content.trim().length > 0)

  try {
    if (settings.provider === "gemini") {
      const model = settings.model || "gemini-2.5-flash"
      const contents = [
        ...recentHistory.map((h) => ({
          role: h.role === "assistant" ? "model" : "user",
          parts: [{ text: h.content }],
        })),
        { role: "user", parts: [{ text: prompt }] },
      ]
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(settings.apiKey.trim())}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
          }),
        },
      )
      if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`)
      const data = await res.json()
      const text =
        data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("") ||
        local.text
      return { text, links: local.links, mode: `Gemini (${model})` }
    }

    const endpoint =
      settings.provider === "openrouter"
        ? "https://openrouter.ai/api/v1/chat/completions"
        : "https://api.openai.com/v1/chat/completions"
    const model =
      settings.model ||
      (settings.provider === "openrouter" ? "google/gemini-2.5-flash" : "gpt-4o-mini")

    const messages = [
      { role: "system", content: systemPrompt },
      ...recentHistory.map((h) => ({ role: h.role, content: h.content })),
      { role: "user", content: prompt },
    ]

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${settings.apiKey.trim()}`,
      },
      body: JSON.stringify({
        model,
        messages,
      }),
    })
    if (!res.ok) throw new Error(`LLM HTTP ${res.status}`)
    const data = await res.json()
    const text = data?.choices?.[0]?.message?.content || local.text
    return { text, links: local.links, mode: `${settings.provider.toUpperCase()} (${model})` }
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Bağlantı hatası"
    return {
      text: `${local.text}\n\n---\n*Not: Harici API çağrısı başarısız oldu (${msg}); yanıt Yerel Akademik Motor ile üretildi.*`,
      links: local.links,
      mode: "Yerel Yedek",
    }
  }
}
