import { z } from "zod";
import type { ChatMessage, ChatPart } from "@/lib/assistant";

const sourceSchema = z.union([
  z.object({ kind: z.literal("ders"), title: z.string().max(300), context: z.string().max(300), path: z.string().max(300) }),
  z.object({ kind: z.literal("bolum"), title: z.string().max(300), context: z.string().max(300), faculty: z.string().max(120), dept: z.string().max(120) }),
]);

const partSchema = z.union([
  z.object({ type: z.literal("text"), text: z.string().max(30000) }),
  z.object({
    type: z.literal("dynamic-tool"),
    toolCallId: z.string().max(120),
    toolName: z.enum(["katalogda_ara", "bolum_getir", "ders_oku"]),
    state: z.enum(["input-available", "output-available", "output-error"]),
    input: z.record(z.string().max(40), z.string().max(300)),
    summary: z.string().max(600).optional(),
    sources: z.array(sourceSchema).max(12).optional(),
    errorText: z.string().max(600).optional(),
  }),
]);

/** What is kept of one answer: its text and look-ups, in order. */
export const partsSchema = z.array(partSchema).max(40);

export const exchangeSchema = z.object({
  question: z.string().min(1).max(2000),
  answer: partsSchema.min(1),
});

/** Drops fields a stored look-up does not have, so the parts match ChatPart exactly. */
function toParts(value: z.infer<typeof partsSchema>): ChatPart[] {
  return value.map((p) =>
    p.type === "text"
      ? p
      : {
          type: p.type, toolCallId: p.toolCallId, toolName: p.toolName, state: p.state, input: p.input,
          ...(p.summary !== undefined ? { summary: p.summary } : {}),
          ...(p.sources !== undefined ? { sources: p.sources } : {}),
          ...(p.errorText !== undefined ? { errorText: p.errorText } : {}),
        },
  );
}

/** Turns a saved row back into a chat message; a row whose details cannot be read keeps its text. */
export function rowToMessage(row: { id: string; role: string; content: string; details: unknown }): ChatMessage {
  const role = row.role === "user" ? "user" : "assistant";
  const parsed = role === "assistant" ? partsSchema.safeParse(row.details) : undefined;
  const parts: ChatPart[] = parsed?.success && parsed.data.length > 0 ? toParts(parsed.data) : [{ type: "text", text: row.content }];
  return { id: row.id, role, parts };
}

const storedSchema = z
  .array(z.object({ id: z.string().min(1).max(80), role: z.enum(["user", "assistant"]), parts: partsSchema.min(1) }))
  .max(200);

/** Reads a conversation kept in the browser; anything unreadable gives an empty conversation. */
export function parseStoredConversation(raw: string | null): ChatMessage[] {
  if (!raw) return [];
  try {
    const parsed = storedSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data.map((m) => ({ id: m.id, role: m.role, parts: toParts(m.parts) })) : [];
  } catch {
    return [];
  }
}
