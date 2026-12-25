import { describe, expect, it } from "vitest";
import { applyAssistantEvent, messageSources, messageText, parseSiteLink, type ChatMessage } from "@/lib/assistant";
import { parseStoredConversation, rowToMessage } from "@/lib/assistant-history";
import { queryTerms, searchCatalog, type CatalogEntry } from "@/lib/assistant-search";

const entries: CatalogEntry[] = [
  { faculty: "fen_fakultesi", facultyTitle: "Fen Fakültesi", dept: "fizik", name: "Fizik", concepts: ["Kuantum mekaniği", "Quantum mechanics"], monographs: [] },
  { faculty: "disiplinlerarasi_alanlar", facultyTitle: "Disiplinlerarası Alanlar", dept: "kuantum_iletisim_ve_kriptografi", name: "Kuantum İletişim ve Kriptografi", concepts: ["Kuantum dolanıklık"], monographs: [] },
  { faculty: "fen_fakultesi", facultyTitle: "Fen Fakültesi", dept: "kimya", name: "Kimya", concepts: ["Periyodik tablo"], monographs: [{ title: "Katalizör Tasarımı", path: "fen_fakultesi/kimya/04_Arastirma_ve_Bitirme/arastirma_katalizor.md" }] },
];

describe("assistant catalogue search", () => {
  it("drops filler words and diacritics from a question", () => {
    expect(queryTerms("Kuantum dolanıklık nedir ve nasıl çalışır?")).toEqual(["kuantum", "dolaniklik", "calisir"]);
  });

  it("ranks a department whose name matches above one that only shares a concept", () => {
    const hits = searchCatalog(entries, "kuantum");
    expect(hits.map((h) => h.dept)).toEqual(["kuantum_iletisim_ve_kriptografi", "fizik"]);
  });

  it("finds a department through a suffixed concept word, a monograph title or an English concept", () => {
    expect(searchCatalog(entries, "dolanıklığı")[0]?.dept).toBe("kuantum_iletisim_ve_kriptografi");
    expect(searchCatalog(entries, "katalizör")[0]?.dept).toBe("kimya");
    expect(searchCatalog(entries, "quantum mechanics")[0]?.dept).toBe("fizik");
  });

  it("returns nothing for filler-only or unrelated questions", () => {
    expect(searchCatalog(entries, "bu nedir")).toEqual([]);
    expect(searchCatalog(entries, "balıkçılık")).toEqual([]);
  });
});

describe("assistant links", () => {
  it("opens lessons and departments of the catalogue in the site", () => {
    expect(parseSiteLink("/fakulteler/fen_fakultesi/fizik")).toEqual({ kind: "bolum", faculty: "fen_fakultesi", dept: "fizik" });
    expect(parseSiteLink("/oku/fen_fakultesi/fizik/02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md")).toEqual({
      kind: "ders",
      path: "fen_fakultesi/fizik/02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md",
    });
    expect(parseSiteLink("/arastirma")).toEqual({ kind: "sayfa", to: "/arastirma" });
    expect(parseSiteLink("https://doi.org/10.1/x")).toEqual({ kind: "dis", href: "https://doi.org/10.1/x" });
  });

  it("refuses pages and departments that do not exist", () => {
    expect(parseSiteLink("/fakulteler/fen_fakultesi/simya")).toBeNull();
    expect(parseSiteLink("/oku/olmayan/bolum/02_Alan_Dersleri/ders.md")).toBeNull();
    expect(parseSiteLink("/gizli-sayfa")).toBeNull();
    expect(parseSiteLink("javascript:alert(1)")).toBeNull();
  });
});

describe("assistant answer stream", () => {
  const empty: ChatMessage = { id: "a", role: "assistant", parts: [] };

  it("keeps look-ups and text in the order they arrive and lists each looked-at page once", () => {
    const source = { kind: "bolum" as const, title: "Fizik", context: "Fen Fakültesi", faculty: "fen_fakultesi", dept: "fizik" };
    let message = applyAssistantEvent(empty, { type: "tool", id: "1", name: "bolum_getir", input: { bolum: "fizik" } });
    message = applyAssistantEvent(message, { type: "tool-result", id: "1", summary: "Fizik: 7 ders", sources: [source] });
    message = applyAssistantEvent(message, { type: "tool", id: "2", name: "bolum_getir", input: { bolum: "fizik" } });
    message = applyAssistantEvent(message, { type: "tool-result", id: "2", summary: "Fizik: 7 ders", sources: [source] });
    message = applyAssistantEvent(message, { type: "text", delta: "Fizik " });
    message = applyAssistantEvent(message, { type: "text", delta: "doğayı inceler." });
    expect(message.parts.map((p) => p.type)).toEqual(["dynamic-tool", "dynamic-tool", "text"]);
    expect(messageText(message)).toBe("Fizik doğayı inceler.");
    expect(messageSources(message)).toEqual([source]);
  });

  it("marks a failed look-up as an error", () => {
    let message = applyAssistantEvent(empty, { type: "tool", id: "1", name: "ders_oku", input: { yol: "x" } });
    message = applyAssistantEvent(message, { type: "tool-result", id: "1", summary: "", sources: [], error: "Geçersiz ders yolu" });
    expect(message.parts[0]).toMatchObject({ state: "output-error", errorText: "Geçersiz ders yolu" });
  });
});

describe("saved assistant conversation", () => {
  it("restores an answer with its look-ups, and falls back to the text when the details are unreadable", () => {
    const parts = [{ type: "text", text: "Merhaba" }];
    expect(rowToMessage({ id: "1", role: "assistant", content: "Merhaba", details: parts }).parts).toEqual(parts);
    expect(rowToMessage({ id: "2", role: "assistant", content: "Merhaba", details: { bozuk: true } }).parts).toEqual([{ type: "text", text: "Merhaba" }]);
    expect(rowToMessage({ id: "3", role: "user", content: "Soru", details: [] })).toEqual({ id: "3", role: "user", parts: [{ type: "text", text: "Soru" }] });
  });
});

describe("conversation kept in the browser", () => {
  it("brings back a stored conversation and ignores anything unreadable", () => {
    const stored: ChatMessage[] = [
      { id: "q1", role: "user", parts: [{ type: "text", text: "Fizik nereden başlar?" }] },
      { id: "a1", role: "assistant", parts: [{ type: "text", text: "Temel kademeden." }] },
    ];
    expect(parseStoredConversation(JSON.stringify(stored))).toEqual(stored);
    expect(parseStoredConversation(null)).toEqual([]);
    expect(parseStoredConversation("{bozuk")).toEqual([]);
    expect(parseStoredConversation(JSON.stringify([{ id: "x", role: "system", parts: [] }]))).toEqual([]);
  });
});
