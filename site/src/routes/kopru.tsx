import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { createLovableAuth } from "@lovable.dev/cloud-auth-js";
import { BRIDGE_MESSAGE, bridgeRequest, type BridgeRequest } from "@/lib/bridge";

export const Route = createFileRoute("/kopru")({
  validateSearch: (search: Record<string, unknown>): { kaynak?: string; durum?: string } => {
    const kaynak = search["kaynak"];
    const durum = search["durum"];
    return {
      ...(typeof kaynak === "string" ? { kaynak } : {}),
      ...(typeof durum === "string" ? { durum } : {}),
    };
  },
  head: () => ({
    meta: [{ title: "Giriş — ZEHRA" }, { name: "robots", content: "noindex" }],
  }),
  component: BridgePage,
});

type Phase = "checking" | "refused" | "ready" | "busy" | "done";

/**
 * Shown inside a frame on the github.io copy. The sign-in runs in a window of its own and its session is handed
 * to the copy only; this site's own sign-in state is left untouched, so the two never share one session.
 */
function BridgePage() {
  const search = Route.useSearch();
  const [request, setRequest] = useState<BridgeRequest | null>(null);
  const [phase, setPhase] = useState<Phase>("checking");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const asked = window.self !== window.top ? bridgeRequest(search, import.meta.env.DEV) : null;
    setRequest(asked);
    setPhase(asked ? "ready" : "refused");
  }, [search]);

  const signIn = async () => {
    if (!request) return;
    setPhase("busy");
    setError(null);
    // The site's usual sign-in call would also sign this site in; the bridge only passes the session on.
    const result = await createLovableAuth().signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error || result.redirected) {
      if (result.error) console.error("bridge sign-in failed", result.error);
      setError("Google ile giriş tamamlanamadı. Yeniden dene.");
      setPhase("ready");
      return;
    }
    window.parent.postMessage(
      { type: BRIDGE_MESSAGE, state: request.state, access_token: result.tokens.access_token, refresh_token: result.tokens.refresh_token },
      request.origin,
    );
    setPhase("done");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-card p-4 text-center">
      {phase === "refused" ? (
        <p className="max-w-sm text-sm text-muted-foreground">Bu sayfa yalnızca ZEHRA'nın github.io sitesindeki giriş penceresinde çalışır.</p>
      ) : phase === "done" ? (
        <p className="text-sm text-muted-foreground" role="status">Giriş tamamlandı.</p>
      ) : (
        <>
          <button
            type="button"
            onClick={() => void signIn()}
            disabled={phase !== "ready"}
            className="inline-flex h-10 items-center justify-center gap-2.5 rounded-md border border-[#8E918F] bg-[#131314] px-3 text-sm font-medium leading-5 text-[#E3E3E3] transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-[18px] shrink-0">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
              <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            Google ile devam et
          </button>
          {error && (
            <p className="text-xs text-destructive" role="alert">
              {error}
            </p>
          )}
        </>
      )}
    </div>
  );
}
