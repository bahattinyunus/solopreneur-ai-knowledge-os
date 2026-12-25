import { describe, expect, it } from "vitest";
import { androidDownload } from "@/lib/app-links";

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
