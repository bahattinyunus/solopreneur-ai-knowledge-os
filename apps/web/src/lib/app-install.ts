import { useEffect, useState } from "react";

/** The browser's "install this site as an app" offer; Chrome on Android raises it, most other browsers never do. */
type InstallOffer = Event & { prompt: () => Promise<unknown> };

declare global {
  interface Window {
    __zehraKur?: InstallOffer | null;
  }
}

/** Raised on window when the offer arrives or is used up; the listener that stores it is in the root head. */
export const INSTALL_EVENT = "zehra:kur";

/**
 * Runs before the app's own code so an early offer is not lost: keeps the browser's offer for the install button
 * and drops it once the app is installed.
 */
export const INSTALL_CAPTURE_SCRIPT = `window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__zehraKur=e;window.dispatchEvent(new Event("${INSTALL_EVENT}"))});window.addEventListener("appinstalled",function(){window.__zehraKur=null;window.dispatchEvent(new Event("${INSTALL_EVENT}"))});`;

/** `install` opens the browser's install dialog, or is null while the browser has made no offer. */
export function useAppInstall(): { install: (() => void) | null; standalone: boolean } {
  const [offer, setOffer] = useState<InstallOffer | null>(null);
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    const read = () => setOffer(window.__zehraKur ?? null);
    read();
    setStandalone(window.matchMedia("(display-mode: standalone)").matches);
    window.addEventListener(INSTALL_EVENT, read);
    return () => window.removeEventListener(INSTALL_EVENT, read);
  }, []);

  if (!offer) return { install: null, standalone };
  return {
    standalone,
    install: () => {
      // An offer can be shown once; the browser raises a new one if the visitor declines.
      window.__zehraKur = null;
      setOffer(null);
      void offer.prompt();
    },
  };
}
