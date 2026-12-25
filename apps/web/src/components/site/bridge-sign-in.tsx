import { useEffect, useRef, useState } from "react";
import { ACCOUNT_SITE } from "@/lib/account-config";
import { acceptSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

const MESSAGE = "zehra:oturum";

function oneTimeCode(): string {
  return [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Google sign-in for the github.io copy. Google only returns to the main site's address, so the button lives in a
 * frame served by the main site; it hands the new session to this page, which accepts it only from that frame and
 * only with the one-time code this page made.
 */
export function BridgeSignIn({ className }: { className?: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const made = oneTimeCode();
    setCode(made);
    const bridge = new URL(ACCOUNT_SITE).origin;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== bridge || event.source !== frame.current?.contentWindow) return;
      const data = event.data as Record<string, unknown> | null;
      if (!data || typeof data !== "object" || data["type"] !== MESSAGE || data["state"] !== made) return;
      const access = data["access_token"];
      const refresh = data["refresh_token"];
      if (typeof access !== "string" || typeof refresh !== "string") return;
      void acceptSession({ access_token: access, refresh_token: refresh }).then((ok) => {
        setError(ok ? null : "Giriş tamamlanamadı. Yeniden dene.");
      });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className={cn("flex max-w-full flex-col gap-2", className)}>
      {code ? (
        <iframe
          ref={frame}
          title="Google ile giriş"
          src={`${ACCOUNT_SITE}/kopru?kaynak=${encodeURIComponent(window.location.origin)}&durum=${code}`}
          className="h-24 w-full max-w-xs rounded-md border border-border bg-card"
        />
      ) : (
        <div className="h-24 w-full max-w-xs rounded-md border border-border bg-card" aria-hidden="true" />
      )}
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
