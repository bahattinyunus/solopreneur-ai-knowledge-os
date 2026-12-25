import { describe, expect, it } from "vitest";
import { FACULTIES } from "@/data/catalog.generated";
import { LEARNING_ROUTES } from "@/data/content";
import { routeVisualName, visualUrl } from "@/lib/visuals";

describe("site illustrations", () => {
  it("has an illustration for every faculty", () => {
    const missing = FACULTIES.filter((f) => !visualUrl(f.slug)).map((f) => f.slug);
    expect(missing).toEqual([]);
  });

  it("has an illustration for every learning route", () => {
    const missing = LEARNING_ROUTES.filter((_, i) => !visualUrl(routeVisualName(i))).map((r) => r.title);
    expect(missing).toEqual([]);
  });

  it("has every page banner", () => {
    const banners = ["safak", "manifesto", "kademeler", "fakulteler", "bolumler", "rotalar", "monograflar", "metodoloji", "panteon"];
    expect(banners.filter((name) => !visualUrl(name))).toEqual([]);
  });
});
