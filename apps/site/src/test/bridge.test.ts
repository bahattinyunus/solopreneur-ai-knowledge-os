import { describe, expect, it } from "vitest";
import { bridgeRequest } from "@/lib/bridge";

const state = "0123456789abcdef0123456789abcdef";

describe("bridgeRequest", () => {
  it("accepts the github.io copy with a one-time code", () => {
    expect(bridgeRequest({ kaynak: "https://bahattinyunus.github.io", durum: state })).toEqual({
      origin: "https://bahattinyunus.github.io",
      state,
    });
  });

  it("refuses any other site", () => {
    expect(bridgeRequest({ kaynak: "https://evil.example.com", durum: state })).toBeNull();
    expect(bridgeRequest({ kaynak: "https://bahattinyunus.github.io.evil.example.com", durum: state })).toBeNull();
    expect(bridgeRequest({ durum: state })).toBeNull();
  });

  it("refuses a missing or malformed code", () => {
    expect(bridgeRequest({ kaynak: "https://bahattinyunus.github.io" })).toBeNull();
    expect(bridgeRequest({ kaynak: "https://bahattinyunus.github.io", durum: "abc" })).toBeNull();
  });

  it("accepts a local build only in development", () => {
    expect(bridgeRequest({ kaynak: "http://localhost:4173", durum: state })).toBeNull();
    expect(bridgeRequest({ kaynak: "http://localhost:4173", durum: state }, true)).toEqual({ origin: "http://localhost:4173", state });
  });
});
