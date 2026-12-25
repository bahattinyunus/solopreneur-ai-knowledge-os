/**
 * Where the Android app is downloaded from: the address of the install file (APK), or of the Google Play page once
 * the app is listed there. While it is empty the download page says the app is on its way and shows no button.
 */
export const ANDROID_APP_URL: string = "";

export type AndroidDownload =
  | { kind: "none" }
  /** An install file the visitor opens on the phone; Android asks for permission to install it. */
  | { kind: "apk"; url: string }
  /** The app's Google Play page. */
  | { kind: "store"; url: string };

/** Decides what the download page offers for an address; anything that is not a secure web address offers nothing. */
export function androidDownload(address: string): AndroidDownload {
  const trimmed = address.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: "none" };
  }
  if (parsed.protocol !== "https:") return { kind: "none" };
  if (parsed.hostname === "play.google.com") return { kind: "store", url: trimmed };
  return { kind: "apk", url: trimmed };
}

/** Browser storage key that remembers the visitor closed the app strip. */
export const APP_STRIP_DISMISSED_KEY = "zehra:uygulama-seridi-kapali";

/**
 * Whether to show the "get the app" strip: only on Android phones and tablets, never on the app page itself, never
 * inside the installed app, and never again once the visitor has closed it.
 */
export function showAppStrip(input: { userAgent: string; path: string; dismissed: boolean; standalone?: boolean }): boolean {
  if (input.dismissed || input.standalone) return false;
  if (!/android/i.test(input.userAgent)) return false;
  const path = input.path.replace(/\/+$/, "");
  return !path.endsWith("/uygulama");
}
