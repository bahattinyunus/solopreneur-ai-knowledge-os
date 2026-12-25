/** Site illustrations on Lovable's asset CDN, keyed by the pointer file's name. */
const files = import.meta.glob<{ url: string }>("../assets/visuals/*.asset.json", {
  eager: true,
  import: "default",
});

const VISUALS: Record<string, string> = {};
for (const [path, asset] of Object.entries(files)) {
  const name = path.split("/").pop()?.replace(/\.asset\.json$/, "");
  if (name) VISUALS[name] = asset.url;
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
