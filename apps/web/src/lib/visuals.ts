/** Site illustrations bundled from src/assets/visuals, keyed by file name without extension. */
const files = import.meta.glob<string>("../assets/visuals/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const VISUALS: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  const name = path.split("/").pop()?.replace(/\.webp$/, "");
  if (name) VISUALS[name] = url;
}

/** Banner-shaped illustrations (16:9); every other one is a 3:2 card. */
const WIDE = new Set(["safak", "hero", "kademeler", "panteon", "monograflar", "metodoloji", "fakulteler", "rotalar", "bolumler"]);

export function visualUrl(name: string): string | undefined {
  return VISUALS[name];
}

export function visualSize(name: string): { width: number; height: number } {
  if (WIDE.has(name)) return { width: 1600, height: 900 };
  if (name === "manifesto") return { width: 1200, height: 900 };
  return { width: 960, height: 640 };
}

export function routeVisualName(index: number): string {
  return `rota-${index + 1}`;
}
