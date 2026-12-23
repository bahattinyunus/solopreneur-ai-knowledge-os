import { FACULTIES } from "@/data/catalog.generated";
import { IS_STATIC_SITE } from "@/lib/static-site";

/** Longest question, most earlier turns and most finished lessons one request to the assistant may carry. */
export const ASSISTANT_LIMITS = { question: 2000, turn: 8000, history: 24, finished: 200 } as const;

/**
 * Where the browser sends a question. The GitHub Pages copy has no server of its own, so it asks the
 * Lovable deployment, which answers that origin (see src/routes/api/yardimci.ts).
 */
export const PAGES_SITE = "https://bahattinyunus.github.io/zehra-university";
export const LOVABLE_HOST = "solo-learning-compass.lovable.app";
export const ASSISTANT_ENDPOINT = IS_STATIC_SITE
  ? `https://${LOVABLE_HOST}/api/yardimci`
  : `${import.meta.env.BASE_URL}api/yardimci`;

/** A lesson file of the catalogue: faculty/department/tier/file.md. */
export const LESSON_PATH = /^[a-z0-9_]+\/[a-z0-9_]+\/\d{2}_[A-Za-z0-9_]+\/[a-z0-9_]+\.md$/;

export type AssistantToolName = "katalogda_ara" | "bolum_getir" | "ders_oku";

/** A page of the site the assistant looked at while answering. */
export type AssistantSource =
  | { kind: "ders"; title: string; context: string; path: string }
  | { kind: "bolum"; title: string; context: string; faculty: string; dept: string };

/** One line of the answer stream (newline-delimited JSON). */
export type AssistantEvent =
  | { type: "text"; delta: string }
  | { type: "tool"; id: string; name: AssistantToolName; input: Record<string, string> }
  | { type: "tool-result"; id: string; summary: string; sources: AssistantSource[]; error?: string }
  | { type: "error"; message: string }
  | { type: "done" };

export type AssistantTurn = { role: "user" | "assistant"; text: string };
export type AssistantRequest = { messages: AssistantTurn[]; page?: string; finished?: string[] };

const PAGES = ["/bolumler", "/fakulteler", "/monograflar", "/rotalar", "/atlas", "/arastirma", "/metodoloji", "/panteon", "/masam", "/yardimci"] as const;
export type SitePage = (typeof PAGES)[number];

export type SiteLink =
  | { kind: "ders"; path: string }
  | { kind: "bolum"; faculty: string; dept: string }
  | { kind: "fakulte"; faculty: string }
  | { kind: "sayfa"; to: SitePage | "/" }
  | { kind: "dis"; href: string };

/**
 * Reads a link the assistant wrote (or the address of the page the visitor is on) as a place of this
 * site. Anything that is neither a known page nor an http(s) address is refused, so an invented
 * path never becomes a broken link.
 */
export function parseSiteLink(href: string): SiteLink | null {
  if (/^https?:\/\//i.test(href)) return { kind: "dis", href };
  if (!href.startsWith("/")) return null;
  let path: string;
  try {
    path = decodeURI(href.split(/[?#]/)[0] ?? "").replace(/\/+$/, "");
  } catch {
    return null;
  }
  if (path === "") return { kind: "sayfa", to: "/" };
  if (path.startsWith("/oku/")) {
    const lesson = path.slice("/oku/".length);
    const [faculty, dept] = lesson.split("/");
    return LESSON_PATH.test(lesson) && findDept(faculty, dept) ? { kind: "ders", path: lesson } : null;
  }
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "fakulteler" && parts.length === 3) {
    const [, faculty, dept] = parts;
    return faculty && dept && findDept(faculty, dept) ? { kind: "bolum", faculty, dept } : null;
  }
  if (parts[0] === "fakulteler" && parts.length === 2) {
    const faculty = parts[1];
    return faculty && FACULTIES.some((f) => f.slug === faculty) ? { kind: "fakulte", faculty } : null;
  }
  const page = PAGES.find((p) => p === path);
  return page ? { kind: "sayfa", to: page } : null;
}

export function findDept(faculty: string | undefined, dept: string | undefined) {
  const f = FACULTIES.find((x) => x.slug === faculty);
  const d = f?.depts.find((x) => x.slug === dept);
  return f && d ? { faculty: f, dept: d } : undefined;
}

/** One piece of a chat message, in the order it happened: a look-up the assistant made, or answer text. */
export type ChatPart =
  | { type: "text"; text: string }
  | {
      type: "dynamic-tool";
      toolCallId: string;
      toolName: AssistantToolName;
      state: "input-available" | "output-available" | "output-error";
      input: Record<string, string>;
      summary?: string;
      sources?: AssistantSource[];
      errorText?: string;
    };

export type ChatMessage = { id: string; role: "user" | "assistant"; parts: ChatPart[] };

export function messageText(message: ChatMessage): string {
  return message.parts.map((p) => (p.type === "text" ? p.text : "")).join("").trim();
}

/** The pages the assistant looked at for one answer, each once, in the order it opened them. */
export function messageSources(message: ChatMessage): AssistantSource[] {
  const seen = new Set<string>();
  const out: AssistantSource[] = [];
  for (const part of message.parts) {
    if (part.type !== "dynamic-tool") continue;
    for (const source of part.sources ?? []) {
      const key = source.kind === "ders" ? source.path : `${source.faculty}/${source.dept}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(source);
    }
  }
  return out;
}

/** Folds one line of the answer stream into the assistant message being written. */
export function applyAssistantEvent(message: ChatMessage, event: AssistantEvent): ChatMessage {
  const parts = [...message.parts];
  if (event.type === "text") {
    const last = parts[parts.length - 1];
    if (last?.type === "text") parts[parts.length - 1] = { type: "text", text: last.text + event.delta };
    else parts.push({ type: "text", text: event.delta.replace(/^\n+/, "") });
  } else if (event.type === "tool") {
    parts.push({ type: "dynamic-tool", toolCallId: event.id, toolName: event.name, state: "input-available", input: event.input });
  } else if (event.type === "tool-result") {
    const index = parts.findIndex((p) => p.type === "dynamic-tool" && p.toolCallId === event.id);
    const part = parts[index];
    if (part?.type === "dynamic-tool") {
      parts[index] = event.error
        ? { ...part, state: "output-error", errorText: event.error }
        : { ...part, state: "output-available", summary: event.summary, sources: event.sources };
    }
  } else {
    return message;
  }
  return { ...message, parts };
}
