import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Json } from "@/integrations/supabase/types";
import { exchangeSchema, rowToMessage } from "@/lib/assistant-history";

/** Most messages of the saved conversation that are sent back to the browser. */
const HISTORY_ROWS = 200;

/** The signed-in visitor's saved conversation, oldest message first. */
export const getAssistantHistory = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("assistant_messages")
      .select("id, role, content, details, seq")
      .eq("user_id", context.userId)
      .order("seq", { ascending: false })
      .limit(HISTORY_ROWS);
    if (error) {
      console.error("assistant history read failed", error);
      throw new Error("Sohbet geçmişi okunamadı.");
    }
    return data.reverse().map(rowToMessage);
  });

/** Adds one finished question and its answer to the signed-in visitor's conversation. */
export const saveAssistantExchange = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => exchangeSchema.parse(data))
  .handler(async ({ data, context }) => {
    const answerText = data.answer.map((p) => (p.type === "text" ? p.text : "")).join("").trim();
    const { error } = await context.supabase.from("assistant_messages").insert([
      { user_id: context.userId, role: "user", content: data.question, details: [] },
      { user_id: context.userId, role: "assistant", content: answerText.slice(0, 30000), details: data.answer as Json[] },
    ]);
    if (error) {
      console.error("assistant history save failed", error);
      throw new Error("Sohbet kaydedilemedi.");
    }
    return { saved: true };
  });

/** Deletes the signed-in visitor's saved conversation ("Yeni sohbet"). */
export const clearAssistantHistory = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { error } = await context.supabase.from("assistant_messages").delete().eq("user_id", context.userId);
    if (error) {
      console.error("assistant history clear failed", error);
      throw new Error("Sohbet silinemedi.");
    }
    return { cleared: true };
  });
