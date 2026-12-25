import { Link, useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAppInstall } from "@/lib/app-install";
import { APP_STRIP_DISMISSED_KEY, showAppStrip } from "@/lib/app-links";

/** A strip above the header that points Android visitors to the app; the server never renders it. */
export function AppStrip() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const { install, standalone } = useAppInstall();
  const [device, setDevice] = useState<{ userAgent: string; dismissed: boolean } | null>(null);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(APP_STRIP_DISMISSED_KEY) === "1";
    } catch {
      // Storage can be blocked; the strip then shows on each visit.
    }
    setDevice({ userAgent: window.navigator.userAgent, dismissed });
  }, []);

  if (!device || !showAppStrip({ ...device, path, standalone })) return null;

  const close = () => {
    try {
      window.localStorage.setItem(APP_STRIP_DISMISSED_KEY, "1");
    } catch {
      // Closing still works for this visit.
    }
    setDevice({ ...device, dismissed: true });
  };

  return (
    <aside aria-label="Android uygulaması" className="border-b border-border bg-card print:hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 py-2 pl-5 pr-2 sm:px-8">
        <p className="min-w-0 text-sm text-foreground">ZEHRA'yı telefonuna uygulama olarak kur.</p>
        {install ? (
          <button type="button" onClick={install} className="inline-flex h-11 shrink-0 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            Uygulamayı kur
          </button>
        ) : (
          <Link to="/uygulama" className="inline-flex h-11 shrink-0 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            Nasıl kurulur?
          </Link>
        )}
        <button
          type="button"
          onClick={close}
          aria-label="Şeridi kapat"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
