import { useSyncExternalStore } from "react";
import {
  ASSISTANT_ENDPOINT,
  ASSISTANT_LIMITS,
  applyAssistantEvent,
  messageText,
  type AssistantEvent,
  type AssistantRequest,
  type ChatMessage,
} from "@/lib/assistant";
import { parseStoredConversation } from "@/lib/assistant-history";
import { IS_STATIC_SITE } from "@/lib/static-site";

export type ChatStatus = "ready" | "submitted" | "streaming" | "error";
export type ChatState = {
  messages: ChatMessage[];
  status: ChatStatus;
  error: string | null;
  /** The account whose saved conversation is shown; null for a visitor who is not signed in. */
  owner: string | null;
  /** A problem with saving to the account, shown under the conversation. */
  notice: string | null;
};

const EMPTY: ChatState = { messages: [], status: "ready", error: null, owner: null, notice: null };
let state: ChatState = EMPTY;
let controller: AbortController | null = null;
const listeners = new Set<() => void>();

/** Where the GitHub Pages copy, which has no accounts, keeps the conversation in the browser. */
const BROWSER_KEY = "zehra:yardimci:v1";
let restored = false;

function keepInBrowser() {
  if (!IS_STATIC_SITE || !restored || isBusy(state.status)) return;
  try {
    const finished = state.messages.filter((m) => m.parts.length > 0).slice(-200);
    if (finished.length > 0) window.localStorage.setItem(BROWSER_KEY, JSON.stringify(finished));
    else window.localStorage.removeItem(BROWSER_KEY);
  } catch {
    // Blocked or full storage: the conversation still works in this tab.
  }
}

/** Brings back the conversation kept in this browser; called after the page has hydrated. */
export function restoreBrowserConversation() {
  if (!IS_STATIC_SITE || restored) return;
  restored = true;
  if (state.messages.length > 0) return;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(BROWSER_KEY);
  } catch {
    return;
  }
  const messages = parseStoredConversation(raw);
  if (messages.length > 0) set({ messages });
}

function set(next: Partial<ChatState>) {
  state = { ...state, ...next };
  keepInBrowser();
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The one conversation of this tab, shared by the side panel and the assistant page. */
export function useChatState(): ChatState {
  return useSyncExternalStore(subscribe, () => state, () => EMPTY);
}

export function isBusy(status: ChatStatus): boolean {
  return status === "submitted" || status === "streaming";
}

/** Shows a conversation loaded from the account (or an empty one after signing out). */
export function showConversation(messages: ChatMessage[], owner: string | null) {
  if (isBusy(state.status)) return;
  set({ messages, owner, error: null, status: "ready" });
}

/**
 * How the conversation is kept in the signed-in visitor's account. The account bar sets these while
 * someone is signed in; without them the conversation lives only in this tab.
 */
export const account: {
  save: ((exchange: { question: ChatMessage; answer: ChatMessage }) => Promise<unknown>) | null;
  clear: (() => Promise<unknown>) | null;
} = { save: null, clear: null };

export function setNotice(notice: string | null) {
  set({ notice });
}

export function stopAnswer() {
  controller?.abort();
}

export function resetConversation() {
  controller?.abort();
  set({ messages: [], status: "ready", error: null, notice: null });
}

function updateAnswer(id: string, event: AssistantEvent) {
  set({ messages: state.messages.map((m) => (m.id === id ? applyAssistantEvent(m, event) : m)) });
}

/**
 * Sends a question with the earlier turns and streams the answer into the conversation. Resolves
 * with the question and the finished answer, or null when it was stopped or failed.
 */
export async function askAssistant(
  question: string,
  context: Pick<AssistantRequest, "page" | "finished">,
): Promise<{ question: ChatMessage; answer: ChatMessage } | null> {
  const text = question.trim().slice(0, ASSISTANT_LIMITS.question);
  if (!text || isBusy(state.status)) return null;

  const user: ChatMessage = { id: crypto.randomUUID(), role: "user", parts: [{ type: "text", text }] };
  const answerId = crypto.randomUUID();
  const earlier = state.messages
    .map((m) => ({ role: m.role, text: messageText(m).slice(0, ASSISTANT_LIMITS.turn) }))
    .filter((m) => m.text)
    .slice(-(ASSISTANT_LIMITS.history - 1));
  // The history must open with a question, never with an answer whose question was cut off.
  while (earlier[0]?.role === "assistant") earlier.shift();

  set({ messages: [...state.messages, user, { id: answerId, role: "assistant", parts: [] }], status: "submitted", error: null });
  controller = new AbortController();
  let failure: string | null = null;
  let finished = false;

  try {
    const body: AssistantRequest = { messages: [...earlier, { role: "user", text }], ...context };
    const response = await fetch(ASSISTANT_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let newline = buffer.indexOf("\n");
      while (newline >= 0) {
        const line = buffer.slice(0, newline).trim();
        buffer = buffer.slice(newline + 1);
        newline = buffer.indexOf("\n");
        if (!line) continue;
        const event = JSON.parse(line) as AssistantEvent;
        if (event.type === "error") failure = event.message;
        else if (event.type === "done") finished = true;
        else {
          if (state.status === "submitted") set({ status: "streaming" });
          updateAnswer(answerId, event);
        }
      }
    }
    if (!finished && !failure) failure = "Bağlantı yanıt tamamlanmadan kesildi. Lütfen yeniden deneyin.";
  } catch (error) {
    if (!controller.signal.aborted) {
      console.error("assistant request failed", error);
      failure = "Yardımcıya ulaşılamadı. Bağlantınızı kontrol edip yeniden deneyin.";
    }
  }

  const stopped = controller.signal.aborted;
  controller = null;
  const answer = state.messages.find((m) => m.id === answerId);
  const hasText = answer ? messageText(answer) !== "" : false;
  // An answer with nothing in it is dropped, so the visitor is not left with an empty bubble.
  if (!hasText) set({ messages: state.messages.filter((m) => m.id !== answerId) });
  set({ status: failure ? "error" : "ready", error: failure });
  return answer && hasText && finished && !stopped && !failure ? { question: user, answer } : null;
}
