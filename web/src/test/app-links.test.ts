import { describe, expect, it } from "vitest";
import { androidDownload, showAppStrip } from "@/lib/app-links";

describe("androidDownload", () => {
  it("offers nothing while no address is set", () => {
    expect(androidDownload("")).toEqual({ kind: "none" });
    expect(androidDownload("   ")).toEqual({ kind: "none" });
  });

  it("offers nothing for an address that is not a secure web address", () => {
    expect(androidDownload("http://example.com/zehra.apk")).toEqual({ kind: "none" });
    expect(androidDownload("zehra.apk")).toEqual({ kind: "none" });
  });

  it("treats a Google Play page as the store", () => {
    const url = "https://play.google.com/store/apps/details?id=app.zehrastudycompass.rvmmsk";
    expect(androidDownload(url)).toEqual({ kind: "store", url });
  });

  it("treats any other secure address as an install file", () => {
    const url = "https://github.com/bahattinyunus/zehra-university/releases/latest/download/zehra.apk";
    expect(androidDownload(` ${url} `)).toEqual({ kind: "apk", url });
  });
});

describe("showAppStrip", () => {
  const android = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36";
  const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
  const desktop = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36";

  it("shows on an Android phone", () => {
    expect(showAppStrip({ userAgent: android, path: "/", dismissed: false })).toBe(true);
    expect(showAppStrip({ userAgent: android, path: "/bolumler", dismissed: false })).toBe(true);
  });

  it("stays hidden on iPhone and desktop", () => {
    expect(showAppStrip({ userAgent: iphone, path: "/", dismissed: false })).toBe(false);
    expect(showAppStrip({ userAgent: desktop, path: "/", dismissed: false })).toBe(false);
  });

  it("stays hidden once the visitor closed it", () => {
    expect(showAppStrip({ userAgent: android, path: "/", dismissed: true })).toBe(false);
  });

  it("stays hidden inside the installed app", () => {
    expect(showAppStrip({ userAgent: android, path: "/", dismissed: false, standalone: true })).toBe(false);
  });

  it("stays hidden on the app page itself", () => {
    expect(showAppStrip({ userAgent: android, path: "/uygulama", dismissed: false })).toBe(false);
    expect(showAppStrip({ userAgent: android, path: "/zehra-university/uygulama/", dismissed: false })).toBe(false);
  });
});
