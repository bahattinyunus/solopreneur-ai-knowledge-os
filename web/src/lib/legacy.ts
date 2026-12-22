/** Old repository folder names, kept so links shared before the faculty/department restructure still open. */
type LegacyPaths = { containers: Record<string, string>; departments: Record<string, string> };

/** Pure lookup: the new path for an old "faculty", "faculty/department" or deeper path, if it moved. */
export function mapLegacyPath(map: LegacyPaths, path: string): string | undefined {
  const parts = path.split("/").filter(Boolean);
  const [container, dept, ...rest] = parts;
  if (!container) return undefined;
  if (dept) {
    const moved = map.departments[`${container}/${dept}`];
    if (!moved) return undefined;
    return [moved, ...rest].join("/");
  }
  return map.containers[container];
}

let loaded: Promise<LegacyPaths> | undefined;

export async function resolveLegacyPath(path: string): Promise<string | undefined> {
  loaded ??= import("@/data/legacy-paths.json").then((m) => m.default as LegacyPaths);
  return mapLegacyPath(await loaded, path);
}
