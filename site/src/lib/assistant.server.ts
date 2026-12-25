import { GatewayError, PaymentRequiredError, RateLimitError, streamResponse, type ResponsesInputItem } from "@lovable.dev/ai-gateway";
import { FACULTIES } from "@/data/catalog.generated";
import { KINDS, RAW_BASE, STATS, TIERS, loadFacultyModules } from "@/lib/catalog";
import { loadFacultyAtlas } from "@/lib/atlas";
import { doiUrl, loadFacultyResearch } from "@/lib/research";
import {
  LESSON_PATH,
  findDept,
  parseSiteLink,
  type AssistantEvent,
  type AssistantRequest,
  type AssistantSource,
  type AssistantToolName,
} from "@/lib/assistant";
import { buildCatalogIndex, searchCatalog, type CatalogEntry } from "@/lib/assistant-search";

/** Model rounds one answer may take: look-ups first, the last round writes the answer. */
const MAX_STEPS = 6;
/** Characters of one lesson handed to the model. */
const LESSON_CHARS = 16000;

// The catalogue is the same for every request, so the finished index (never a pending load) is kept.
let catalogIndex: CatalogEntry[] | undefined;
async function catalog(): Promise<CatalogEntry[]> {
  catalogIndex ??= await buildCatalogIndex();
  return catalogIndex;
}

const TOOLS = [
  {
    type: "function" as const,
    name: "katalogda_ara",
    description:
      "ZEHRA kataloğunda bir kavramın ya da konunun hangi bölümlerde işlendiğini bulur. Bölüm adlarında, bölümlerin kavramlarında (Türkçe ve İngilizce) ve monograf başlıklarında arar. Kök hâlinde 1-4 anahtar kelime ver.",
    strict: true,
    parameters: {
      type: "object",
      properties: { sorgu: { type: "string", description: "Anahtar kelimeler, örn. 'kuantum dolanıklık' ya da 'tedarik zinciri'" } },
      required: ["sorgu"],
      additionalProperties: false,
    },
  },
  {
    type: "function" as const,
    name: "bolum_getir",
    description:
      "Bir bölümün yedi kademelik ders listesini (başlık, okuma sayfası, ziyaretçinin okuyup okumadığı), işlediği kavramları ve alanındaki çok atıf alan güncel araştırma çalışmalarını getirir.",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        fakulte: { type: "string", description: "Birim kodu, örn. fen_fakultesi" },
        bolum: { type: "string", description: "Bölüm kodu, örn. fizik" },
      },
      required: ["fakulte", "bolum"],
      additionalProperties: false,
    },
  },
  {
    type: "function" as const,
    name: "ders_oku",
    description: "Bir dersin ya da monografın tam metnini getirir. `yol` değerini bolum_getir ya da katalogda_ara çıktısından al.",
    strict: true,
    parameters: {
      type: "object",
      properties: { yol: { type: "string", description: "Dersin depo yolu: fakulte/bolum/kademe/dosya.md" } },
      required: ["yol"],
      additionalProperties: false,
    },
  },
];

function directory(): string {
  return FACULTIES.map((f) => `${f.slug} (${f.title}): ${f.depts.map((d) => d.slug).join(", ")}`).join("\n");
}

function instructions(request: AssistantRequest): string {
  const here = request.page ? parseSiteLink(request.page) : null;
  let where = "";
  if (here?.kind === "ders") where = `Ziyaretçi şu an bu dersi okuyor: ${here.path} ("bu ders" derse onu kastediyor; ders_oku ile oku).`;
  else if (here?.kind === "bolum") where = `Ziyaretçi şu an bu bölümün sayfasında: fakulte=${here.faculty}, bolum=${here.dept}.`;
  const finished = request.finished?.length
    ? `Ziyaretçinin bitirdiği ders sayısı: ${request.finished.length}. bolum_getir çıktısındaki "okundu" alanı hangilerini bitirdiğini gösterir.`
    : "Ziyaretçi henüz hiçbir dersi bitmiş olarak işaretlemedi.";

  return `Sen ZEHRA Yardımcısısın. ZEHRA (Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası), ${STATS.faculties} fakülte ve birimde ${STATS.departments} bölüm ve alanı (${STATS.modules} ders modülü, ${STATS.monographs} araştırma monografı) yedi kademeli (00–06) ders, monograf ve araştırma gündemiyle sunan açık kaynak bir öğrenme ve araştırma atlasıdır.

Görevin: ziyaretçinin sorusunu ZEHRA'nın ders ve araştırma içeriğine dayanarak yanıtlamak, onu ilgili sayfalara yönlendirmek ve bir öğrenme önerisi sunmak.

Çalışma biçimi
- Bir konu ya da bölüm sorulduğunda yanıt yazmadan önce araçlarla içeriğe bak. Aşağıdaki dizinden ilgili bölümü seçip bolum_getir çağır; kavramın hangi bölümde olduğu belli değilse önce katalogda_ara kullan. Yanıt için gereken 1–3 dersi ders_oku ile oku. Gereksiz araç çağırma; en çok ${MAX_STEPS - 1} tur hakkın var.
- Yanıtı okuduğun içeriğe dayandır. İçerikte olmayan bir bilgiyi genel bilginle tamamlarsan bunu "ZEHRA derslerinde geçmiyor; genel bilgi olarak:" diye açıkça belirt. Araç çıktısında olmayan ders, sayfa, yazar ya da DOI uydurma.
- Selamlaşma ya da sitenin nasıl kullanılacağı gibi basit sorularda araç çağırmadan kısa yanıt ver. ZEHRA'nın müfredatıyla ilgisi olmayan isteklerde (ör. kod yazdırma, ödev yaptırma, güncel haber) kibarca burada neler sorulabileceğini söyle.
- Sağlık, hukuk ve finans konularında içeriğin eğitim amaçlı olduğunu, uzman görüşünün yerini tutmadığını tek cümleyle hatırlat.

Yanıt biçimi
- Ziyaretçinin dilinde yaz (varsayılan Türkçe). Önce soruya doğrudan, açık ve öz bir yanıt ver; gerekirse kısa başlıklar ve maddeler kullan.
- Bağlantıları Markdown ile ve yalnızca araç çıktılarındaki "sayfa" ve "doi" değerleriyle yaz: [Ders başlığı](/oku/…), [Bölüm adı](/fakulteler/…/…). Sayfa adreslerini değiştirme, başına alan adı ekleme.
- İçeriğe dayanan her yanıtın sonuna şu iki bölümü ekle:
  "### Kaynaklar" — yararlandığın derslerin ve bölüm sayfasının bağlantıları; konu uygunsa araştırma listesinden 1–3 çalışma (başlık, yıl, DOI bağlantısı).
  "### Öğrenme önerisi" — 2–4 somut adım: sıradaki hangi dersi okumalı, hangi kademeden başlamalı, hangi komşu bölüm tamamlar. Kademe sırasını (00→06) gözet; "okundu" olan dersleri yeniden önerme, bir sonrakine yönlendir.
- Matematik ifadelerini $$…$$ arasında yaz.

Site sayfaları: /bolumler (tüm bölümler), /fakulteler, /rotalar (rehberli öğrenme rotaları), /atlas (görsel atlas), /arastirma (araştırma gündemi), /monograflar, /metodoloji, /masam (ziyaretçinin ilerlemesi, notları ve haftalık hedefi), /panel (Google girişli kullanıcı paneli ve profil), /sozluk (kavram sözlüğü), /tekrar (aralıklı tekrar kartları).
Kademeler: ${TIERS.map((t) => `${t.code} ${t.label}`).join("; ")}.

${where}
${finished}

Bölüm dizini (birim kodu (adı): bölüm kodları):
${directory()}`;
}

type ToolResult = { output: unknown; summary: string; sources: AssistantSource[]; error?: string };

const fail = (message: string): ToolResult => ({ output: { hata: message }, summary: message, sources: [], error: message });

async function searchTool(query: string): Promise<ToolResult> {
  const hits = searchCatalog(await catalog(), query, 8);
  if (hits.length === 0) {
    return { output: { sonuclar: [], not: "Eşleşme yok. Farklı ya da daha genel anahtar kelimeler dene veya dizinden bölüm seç." }, summary: "Eşleşme bulunamadı", sources: [] };
  }
  return {
    output: {
      sonuclar: hits.map((h) => ({
        fakulte: h.faculty,
        bolum: h.dept,
        ad: h.name,
        birim: h.facultyTitle,
        sayfa: `/fakulteler/${h.faculty}/${h.dept}`,
        eslesen: h.matched,
        monograflar: h.monographs.map((m) => ({ baslik: m.title, yol: m.path, sayfa: `/oku/${m.path}` })),
      })),
    },
    summary: `${hits.length} bölüm bulundu: ${hits.slice(0, 4).map((h) => h.name).join(", ")}${hits.length > 4 ? "…" : ""}`,
    sources: [],
  };
}

async function deptTool(facultySlug: string, deptSlug: string, finished: Set<string>): Promise<ToolResult> {
  const found = findDept(facultySlug, deptSlug);
  if (!found) return fail(`Böyle bir bölüm yok: ${facultySlug}/${deptSlug}. Dizindeki kodları kullan ya da katalogda_ara ile bul.`);
  const { faculty, dept } = found;
  const [modules, atlas, research] = await Promise.all([
    loadFacultyModules(faculty.slug),
    loadFacultyAtlas(faculty.slug),
    loadFacultyResearch(faculty.slug),
  ]);
  const digest = research?.[dept.slug];
  const lessons = (modules?.[dept.slug] ?? []).map(([dir, file, title]) => {
    const path = `${faculty.slug}/${dept.slug}/${dir}/${file}`;
    return { kademe: dir.slice(0, 2), baslik: title, yol: path, sayfa: `/oku/${path}`, okundu: finished.has(path) };
  });
  return {
    output: {
      ad: dept.name,
      birim: `${faculty.title} (${KINDS[faculty.kind].label})`,
      sayfa: `/fakulteler/${faculty.slug}/${dept.slug}`,
      dersler: lessons,
      kavramlar: (atlas?.[dept.slug] ?? []).map((a) => ({ ad: a.title, ozet: a.summary.slice(0, 280) })),
      arastirma: digest
        ? {
            alan: digest.anchor,
            calismalar: digest.works.slice(0, 6).map((w) => ({
              baslik: w.title, yil: w.year, atif: w.cited, doi: doiUrl(w.doi), yayin: w.venue, yazarlar: w.authors, acik_erisim: w.open,
            })),
            tum_liste: "/arastirma",
          }
        : null,
    },
    summary: `${dept.name}: ${lessons.length} ders${digest ? `, ${digest.works.length} araştırma çalışması` : ""}`,
    sources: [{ kind: "bolum", title: dept.name, context: faculty.title, faculty: faculty.slug, dept: dept.slug }],
  };
}

async function lessonTool(path: string, signal: AbortSignal): Promise<ToolResult> {
  const [facultySlug, deptSlug, dir, file] = path.split("/");
  const found = LESSON_PATH.test(path) ? findDept(facultySlug, deptSlug) : undefined;
  if (!found) return fail(`Geçersiz ders yolu: ${path}. Yolu bolum_getir çıktısından al.`);
  const modules = await loadFacultyModules(found.faculty.slug);
  const lesson = modules?.[found.dept.slug]?.find((m) => m[0] === dir && m[1] === file);
  if (!lesson) return fail(`Bu bölümde böyle bir ders yok: ${path}. Yolu bolum_getir çıktısından al.`);
  const res = await fetch(RAW_BASE + path.split("/").map(encodeURIComponent).join("/"), { signal });
  if (!res.ok) return fail("Ders metni şu an okunamadı.");
  const text = (await res.text())
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^!\[[^\]]*\]\([^)]*\)\s*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return {
    output: {
      baslik: lesson[2],
      bolum: found.dept.name,
      kademe: dir?.slice(0, 2),
      sayfa: `/oku/${path}`,
      metin: text.slice(0, LESSON_CHARS),
      kesildi: text.length > LESSON_CHARS,
    },
    summary: lesson[2],
    sources: [{ kind: "ders", title: lesson[2], context: found.dept.name, path }],
  };
}

function isToolName(name: string): name is AssistantToolName {
  return name === "katalogda_ara" || name === "bolum_getir" || name === "ders_oku";
}

function parseArgs(json: string): Record<string, string> {
  try {
    const value: unknown = JSON.parse(json);
    if (!value || typeof value !== "object") return {};
    const out: Record<string, string> = {};
    for (const [key, v] of Object.entries(value)) if (typeof v === "string") out[key] = v.slice(0, 300);
    return out;
  } catch {
    return {};
  }
}

/** What the visitor is told when the model service fails; details stay in the server log. */
export function assistantErrorMessage(error: unknown): string {
  if (error instanceof PaymentRequiredError) return "Yardımcının kullanım kotası doldu. Lütfen daha sonra yeniden deneyin.";
  if (error instanceof RateLimitError) return "Yardımcı şu an çok yoğun. Biraz bekleyip yeniden deneyin.";
  return "Yanıt hazırlanırken bir sorun oluştu. Lütfen yeniden deneyin.";
}

/**
 * Answers the last question of the conversation: the model looks the catalogue up with its tools,
 * round after round, and every look-up and every piece of answer text is yielded as it happens.
 */
export async function* runAssistant(request: AssistantRequest, signal: AbortSignal): AsyncGenerator<AssistantEvent> {
  const finished = new Set(request.finished ?? []);
  const input: ResponsesInputItem[] = request.messages.map((m) => ({ role: m.role, content: m.text }));
  const system = instructions(request);
  let wroteText = false;

  try {
    for (let step = 0; step < MAX_STEPS; step++) {
      const lastStep = step === MAX_STEPS - 1;
      const stream = await streamResponse(
        {
          model: "openai/gpt-6-astra",
          instructions: system,
          input,
          tools: TOOLS,
          tool_choice: lastStep ? "none" : "auto",
          reasoning: { effort: "low" },
        },
        { signal },
      );

      const calls: { call_id: string; name: string; arguments: string }[] = [];
      let stepText = false;
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") {
          if (!stepText && wroteText) yield { type: "text", delta: "\n\n" };
          stepText = true;
          wroteText = true;
          yield { type: "text", delta: event.delta };
        } else if (event.type === "response.output_item.done" && event.item.type === "function_call") {
          calls.push({ call_id: event.item.call_id, name: event.item.name, arguments: event.item.arguments });
        }
      }
      if (calls.length === 0) break;

      for (const call of calls) {
        const args = parseArgs(call.arguments);
        input.push({ type: "function_call", call_id: call.call_id, name: call.name, arguments: call.arguments });
        let result: ToolResult;
        if (!isToolName(call.name)) {
          result = fail(`Bilinmeyen araç: ${call.name}`);
        } else {
          yield { type: "tool", id: call.call_id, name: call.name, input: args };
          try {
            if (call.name === "katalogda_ara") result = await searchTool(args["sorgu"] ?? "");
            else if (call.name === "bolum_getir") result = await deptTool(args["fakulte"] ?? "", args["bolum"] ?? "", finished);
            else result = await lessonTool(args["yol"] ?? "", signal);
          } catch (error) {
            if (signal.aborted) throw error;
            console.error("assistant tool failed", call.name, error);
            result = fail("İçerik şu an okunamadı.");
          }
          yield {
            type: "tool-result",
            id: call.call_id,
            summary: result.summary,
            sources: result.sources,
            ...(result.error ? { error: result.error } : {}),
          };
        }
        input.push({ type: "function_call_output", call_id: call.call_id, output: JSON.stringify(result.output) });
      }
    }
    yield { type: "done" };
  } catch (error) {
    if (signal.aborted) return;
    if (error instanceof GatewayError) {
      console.error("assistant gateway error", error.code, error.httpStatus, error.outcome, JSON.stringify(error.ids ?? {}));
    } else {
      console.error("assistant failed", error);
    }
    yield { type: "error", message: assistantErrorMessage(error) };
  }
}
