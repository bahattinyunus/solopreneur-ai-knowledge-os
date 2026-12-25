import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ASSISTANT_LIMITS, LESSON_PATH, type AssistantEvent, type AssistantRequest } from "@/lib/assistant";

// The GitHub Pages copy of the site has no server, so its assistant asks this deployment.
const PAGES_ORIGIN = "https://bahattinyunus.github.io";

function cors(request: Request): Record<string, string> {
  if (request.headers.get("origin") !== PAGES_ORIGIN) return {};
  return {
    "Access-Control-Allow-Origin": PAGES_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().min(1).max(ASSISTANT_LIMITS.turn) }))
    .min(1)
    .max(ASSISTANT_LIMITS.history),
  page: z.string().max(400).optional(),
  finished: z.array(z.string().max(300)).max(ASSISTANT_LIMITS.finished).optional(),
});

export const Route = createFileRoute("/api/yardimci")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => new Response(null, { status: 204, headers: cors(request) }),
      POST: async ({ request }) => {
        const headers = cors(request);
        const parsed = bodySchema.safeParse(await request.json().catch(() => null));
        const last = parsed.success ? parsed.data.messages[parsed.data.messages.length - 1] : undefined;
        if (!parsed.success || last?.role !== "user" || last.text.length > ASSISTANT_LIMITS.question) {
          return Response.json({ error: "Geçersiz istek." }, { status: 400, headers });
        }
        const input: AssistantRequest = {
          messages: parsed.data.messages,
          ...(parsed.data.page ? { page: parsed.data.page } : {}),
          finished: (parsed.data.finished ?? []).filter((p) => LESSON_PATH.test(p)),
        };

        const { runAssistant } = await import("@/lib/assistant.server");
        const encoder = new TextEncoder();
        // Stopping in the browser closes the connection, which ends the model call too.
        const stop = new AbortController();
        request.signal.addEventListener("abort", () => stop.abort());
        const events = runAssistant(input, stop.signal);
        const body = new ReadableStream<Uint8Array>({
          async pull(controller) {
            try {
              const next = await events.next();
              if (next.done) controller.close();
              else controller.enqueue(encoder.encode(`${JSON.stringify(next.value satisfies AssistantEvent)}\n`));
            } catch (error) {
              console.error("assistant stream failed", error);
              controller.close();
            }
          },
          async cancel() {
            stop.abort();
            await events.return(undefined);
          },
        });
        return new Response(body, {
          headers: { ...headers, "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
