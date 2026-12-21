import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  Network,
  Search,
  Sparkles,
  X,
} from "lucide-react"
import { foldTurkish, useApp } from "../lib/store"

type MapMode = "constellation" | "tracks"

export function MapPage() {
  const { catalog, uniDisciplines, isCompleted, isBookmarked } = useApp()
  const [mode, setMode] = useState<MapMode>("constellation")
  const [selectedGroupId, setSelectedGroupId] = useState<string>("fak-bilisim")
  const [selectedTrackId, setSelectedTrackId] = useState<string>("")
  const [mapQuery, setMapQuery] = useState("")

  if (!catalog) return null

  const lisansGroups = useMemo(
    () => catalog.uni_groups.filter((g) => g.degree_level === "lisans"),
    [catalog],
  )
  const myoGroups = useMemo(
    () => catalog.uni_groups.filter((g) => g.degree_level === "onlisans"),
    [catalog],
  )

  const activeTrack =
    catalog.tracks.find((t) => t.id === selectedTrackId) || catalog.tracks[0] || null

  const foldedTokens = useMemo(() => {
    const f = foldTurkish(mapQuery)
    return f ? f.split(/\s+/).filter(Boolean) : []
  }, [mapQuery])

  const searchMatchingDepts = useMemo(() => {
    if (foldedTokens.length === 0) return []
    return uniDisciplines.filter((d) => foldedTokens.every((t) => d.search.includes(t)))
  }, [uniDisciplines, foldedTokens])

  const searchMatchingGroupIds = useMemo(() => {
    const ids = new Set<string>()
    for (const d of searchMatchingDepts) ids.add(d.uni_group)
    return ids
  }, [searchMatchingDepts])

  const activeTrackGroupOrder = useMemo(() => {
    if (mode !== "tracks" || !activeTrack) return []
    const deptBySlug = new Map(uniDisciplines.map((d) => [d.page_slug, d]))
    const ordered: string[] = []
    for (const s of activeTrack.stops) {
      const d = deptBySlug.get(s.page_slug)
      if (d && ordered[ordered.length - 1] !== d.uni_group) {
        ordered.push(d.uni_group)
      }
    }
    return ordered
  }, [mode, activeTrack, uniDisciplines])

  const activeTrackGroupIds = useMemo(() => new Set(activeTrackGroupOrder), [activeTrackGroupOrder])

  const selectedGroup =
    catalog.uni_groups.find((g) => g.id === selectedGroupId) || catalog.uni_groups[0]

  const groupDepts = useMemo(
    () => uniDisciplines.filter((d) => d.uni_group === selectedGroup?.id),
    [uniDisciplines, selectedGroup],
  )

  const completedCountByGroup = useMemo(() => {
    const map: Record<string, number> = {}
    for (const d of uniDisciplines) {
      if (isCompleted(d.page_slug)) {
        map[d.uni_group] = (map[d.uni_group] || 0) + 1
      }
    }
    return map
  }, [uniDisciplines, isCompleted])

  const totalCompletedUni = Object.values(completedCountByGroup).reduce((a, b) => a + b, 0)

  // Compute deterministic constellation node coordinates (640x460 SVG)
  const cx = 320
  const cy = 230
  const lisansNodes = lisansGroups.map((g, i) => {
    const angle = (i / lisansGroups.length) * Math.PI * 2 - Math.PI / 2
    const rx = 205
    const ry = 152
    return {
      group: g,
      x: cx + Math.cos(angle) * rx,
      y: cy + Math.sin(angle) * ry,
    }
  })

  const myoNodes = myoGroups.map((g, i) => {
    const angle = (i / myoGroups.length) * Math.PI * 2 - Math.PI / 5
    const rx = 112
    const ry = 84
    return {
      group: g,
      x: cx + Math.cos(angle) * rx,
      y: cy + Math.sin(angle) * ry,
    }
  })

  const allNodes = [...lisansNodes, ...myoNodes]
  const nodeById = new Map(allNodes.map((n) => [n.group.id, n]))
  const trackSegments =
    mode === "tracks"
      ? activeTrackGroupOrder
          .slice(0, -1)
          .map((fromId, idx) => {
            const toId = activeTrackGroupOrder[idx + 1]
            const a = nodeById.get(fromId)
            const b = nodeById.get(toId)
            if (!a || !b || fromId === toId) return null
            return { key: `${fromId}-${toId}-${idx}`, x1: a.x, y1: a.y, x2: b.x, y2: b.y }
          })
          .filter((s): s is NonNullable<typeof s> => Boolean(s))
      : []

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
            <Network className="h-3.5 w-3.5" />
            <span>ETKİLEŞİMLİ BİLGİ TAKIMYILDIZI</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            ULUĞ Müfredat Haritası
          </h1>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            13 Lisans Fakültesi, 5 MYO ve 6 Polimatik Rota arasındaki akademik ağı keşfedin;
            ilerlemenizi harita üzerinde canlı görün.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={mapQuery}
              onChange={(e) => setMapQuery(e.target.value)}
              placeholder="Haritada bölüm ara..."
              className="w-48 rounded-lg border border-zinc-200 bg-white py-1.5 pr-7 pl-8 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
            {mapQuery && (
              <button
                type="button"
                onClick={() => setMapQuery("")}
                className="absolute top-1/2 right-2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
                aria-label="Temizle"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100/70 p-0.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => setMode("constellation")}
            className={`rounded-md px-3 py-1.5 font-medium transition ${
              mode === "constellation"
                ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            Fakülte &amp; MYO Ağı
          </button>
          <button
            type="button"
            onClick={() => setMode("tracks")}
            className={`rounded-md px-3 py-1.5 font-medium transition ${
              mode === "tracks"
                ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            Polimatik Rotalar ({catalog.tracks.length})
          </button>
        </div>
        </div>
      </div>

      {/* Main Split: Interactive SVG Map + Live Inspector */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
        {/* Left: Constellation SVG Canvas */}
        <section className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-4 text-white dark:border-zinc-800">
          <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Sparkles className="h-3 w-3 text-indigo-400" />
              {mode === "constellation"
                ? "İncelemek için herhangi bir fakülte veya MYO düğümüne tıkla"
                : `Aktif Rota: ${activeTrack?.title}`}
            </span>
            <span className="font-mono text-emerald-400">
              {totalCompletedUni}/{catalog.stats.uni_disciplines} tamamlandı
            </span>
          </div>

          <svg
            viewBox="0 0 640 460"
            className="h-auto w-full select-none"
            role="img"
            aria-label="ULUĞ Müfredat Takımyıldızı Haritası"
          >
            <defs>
              <radialGradient id="ulugCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </radialGradient>
              <marker
                id="trackArrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
            </defs>

            {/* Orbital Guide Ellipses */}
            <ellipse
              cx={cx}
              cy={cy}
              rx={205}
              ry={152}
              fill="none"
              stroke="rgba(148,163,184,0.14)"
              strokeDasharray="4 4"
            />
            <ellipse
              cx={cx}
              cy={cy}
              rx={112}
              ry={84}
              fill="none"
              stroke="rgba(56,189,248,0.16)"
              strokeDasharray="3 4"
            />
            <circle cx={cx} cy={cy} r={88} fill="url(#ulugCoreGlow)" />

            {/* Spokes from center to nodes */}
            {allNodes.map(({ group, x, y }) => {
              const isSelected = mode === "constellation" && selectedGroup?.id === group.id
              const inTrack = mode === "tracks" && activeTrackGroupIds.has(group.id)
              const stroke = isSelected
                ? "#818cf8"
                : inTrack
                  ? "#38bdf8"
                  : "rgba(148,163,184,0.16)"
              return (
                <line
                  key={`line-${group.id}`}
                  x1={cx}
                  y1={cy}
                  x2={x}
                  y2={y}
                  stroke={stroke}
                  strokeWidth={isSelected || inTrack ? 2 : 1}
                />
              )
            })}

            {/* Cross-Faculty Glowing Track Path Connections */}
            {trackSegments.map((seg) => {
              const mx = (seg.x1 + seg.x2) / 2
              const my = (seg.y1 + seg.y2) / 2
              const dx = seg.x2 - seg.x1
              const dy = seg.y2 - seg.y1
              const qx = mx - dy * 0.14
              const qy = my + dx * 0.14
              return (
                <g key={seg.key}>
                  <path
                    d={`M ${seg.x1} ${seg.y1} Q ${qx} ${qy} ${seg.x2} ${seg.y2}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity={0.28}
                    strokeWidth={6}
                  />
                  <path
                    d={`M ${seg.x1} ${seg.y1} Q ${qx} ${qy} ${seg.x2} ${seg.y2}`}
                    fill="none"
                    stroke="#7dd3fc"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    markerEnd="url(#trackArrow)"
                  />
                </g>
              )
            })}

            {/* Center ULUG Core */}
            <g>
              <circle
                cx={cx}
                cy={cy}
                r={28}
                fill="#4f46e5"
                stroke="#a5b4fc"
                strokeWidth={2}
              />
              <text
                x={cx}
                y={cy - 2}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
              >
                ULUĞ
              </text>
              <text
                x={cx}
                y={cy + 11}
                textAnchor="middle"
                fill="#c7d2fe"
                fontSize="8.5"
                fontFamily="monospace"
              >
                00–06
              </text>
            </g>

            {/* Faculty & MYO Nodes */}
            {allNodes.map(({ group, x, y }) => {
              const isLisans = group.degree_level === "lisans"
              const isSelected = mode === "constellation" && selectedGroup?.id === group.id
              const inTrack = mode === "tracks" && activeTrackGroupIds.has(group.id)
              const done = completedCountByGroup[group.id] || 0
              const r = isLisans ? 19 : 15
              const shortLabel = group.title
                .replace(" Fakültesi", "")
                .replace(" MYO", "")
                .split(" ")[0]
              const hasSearch = foldedTokens.length > 0
              const matchesSearch = hasSearch && searchMatchingGroupIds.has(group.id)
              const dimmed =
                (mode === "tracks" && !inTrack) || (hasSearch && !matchesSearch)

              return (
                <g
                  key={group.id}
                  onClick={() => {
                    setSelectedGroupId(group.id)
                    if (mode === "tracks") setMode("constellation")
                  }}
                  className="cursor-pointer"
                  opacity={dimmed ? 0.3 : 1}
                >
                  {(isSelected || inTrack || matchesSearch) && (
                    <circle
                      cx={x}
                      cy={y}
                      r={r + 6}
                      fill="none"
                      stroke={matchesSearch ? "#34d399" : isLisans ? "#818cf8" : "#38bdf8"}
                      strokeWidth={1.5}
                      strokeOpacity={0.85}
                    />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={r}
                    fill={
                      isSelected
                        ? isLisans
                          ? "#4f46e5"
                          : "#0284c7"
                        : isLisans
                          ? "#18181b"
                          : "#0c1929"
                    }
                    stroke={
                      done > 0
                        ? "#10b981"
                        : isLisans
                          ? "#6366f1"
                          : "#38bdf8"
                    }
                    strokeWidth={isSelected || done > 0 ? 2 : 1.25}
                  />
                  <text
                    x={x}
                    y={y - 1}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize={isLisans ? "9.5" : "8.5"}
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {group.code}
                  </text>
                  <text
                    x={x}
                    y={y + 9}
                    textAnchor="middle"
                    fill="#a1a1aa"
                    fontSize="7.5"
                    fontFamily="monospace"
                  >
                    {group.dept_count}
                  </text>
                  <text
                    x={x}
                    y={y + r + 12}
                    textAnchor="middle"
                    fill={isSelected ? "#e0e7ff" : "#a1a1aa"}
                    fontSize="8.5"
                    fontWeight={isSelected ? "600" : "400"}
                  >
                    {shortLabel}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Legend */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-2.5 text-[11px] text-zinc-400">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-indigo-400 bg-indigo-500/30" />
                Lisans Fakültesi (F01–F13)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-sky-400 bg-sky-500/30" />
                MYO (M01–M05)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-emerald-400 bg-emerald-500/30" />
                İlerleme Kaydedildi
              </span>
            </div>
            <Link
              to="/archive"
              className="font-mono text-indigo-400 hover:underline"
            >
              Tam Arşiv ({catalog.stats.archive_files?.toLocaleString("tr-TR")}) →
            </Link>
          </div>
        </section>

        {/* Right: Live Inspector Panel */}
        <aside className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          {foldedTokens.length > 0 ? (
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                  ARAMA · {searchMatchingDepts.length} EŞLEŞME
                </span>
                <button
                  type="button"
                  onClick={() => setMapQuery("")}
                  className="text-xs font-medium text-indigo-500 hover:underline"
                >
                  Temizle
                </button>
              </div>
              <h2 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">
                &ldquo;{mapQuery}&rdquo;
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                {searchMatchingGroupIds.size} fakülte/MYO düğümü haritada vurgulandı.
              </p>
              <div className="mt-4 flex-1 space-y-1.5 overflow-y-auto pr-1" style={{ maxHeight: "360px" }}>
                {searchMatchingDepts.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
                    Eşleşen bölüm bulunamadı.
                  </div>
                ) : (
                  searchMatchingDepts.map((d) => (
                    <Link
                      key={d.page_slug}
                      to={`/p/${d.page_slug}`}
                      className="group flex items-center justify-between gap-2 rounded-lg border border-zinc-200/80 px-3 py-2 text-xs transition hover:border-indigo-500/50 dark:border-zinc-800/80"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-zinc-900 group-hover:text-indigo-500 dark:text-zinc-100">
                          {d.name}
                        </div>
                        <div className="truncate text-[10px] text-zinc-500">{d.uni_group_title}</div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-indigo-500" />
                    </Link>
                  ))
                )}
              </div>
            </div>
          ) : mode === "tracks" && activeTrack ? (
            <div className="flex h-full flex-col">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {catalog.tracks.map((tr) => (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => setSelectedTrackId(tr.id)}
                    className={`rounded-md px-2 py-1 font-mono text-[10px] font-semibold transition ${
                      activeTrack.id === tr.id
                        ? "bg-sky-600 text-white"
                        : "border border-zinc-200 text-zinc-600 hover:border-sky-500/50 dark:border-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {tr.code}
                  </button>
                ))}
              </div>

              <div className="font-mono text-[11px] font-semibold text-sky-500">
                {activeTrack.code} · {activeTrack.stop_count} DURAK
              </div>
              <h2 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white">
                {activeTrack.title}
              </h2>
              <p className="mt-1 text-xs text-zinc-500">{activeTrack.subtitle}</p>

              <div className="mt-4 flex-1 space-y-2 overflow-y-auto pr-1">
                {activeTrack.stops.map((stop, idx) => (
                  <Link
                    key={stop.page_slug}
                    to={`/p/${stop.page_slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2.5 transition hover:border-sky-500/50 dark:border-zinc-800 dark:bg-zinc-950/60"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-500/15 font-mono text-[10px] font-bold text-sky-600 dark:text-sky-300">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold text-zinc-900 group-hover:text-sky-600 dark:text-zinc-100 dark:group-hover:text-sky-300">
                        {stop.name}
                      </div>
                      <div className="truncate text-[11px] text-zinc-500">
                        {stop.faculty_title} · {stop.modules} modül · {stop.monographs} monograf
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-sky-500" />
                  </Link>
                ))}
              </div>

              <Link
                to={`/p/${activeTrack.page_slug}`}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-500"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Rota Rehberini Aç</span>
              </Link>
            </div>
          ) : (
            selectedGroup && (
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      selectedGroup.degree_level === "onlisans"
                        ? "bg-sky-500/15 text-sky-600 dark:text-sky-300"
                        : "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                    }`}
                  >
                    {selectedGroup.code} ·{" "}
                    {selectedGroup.degree_level === "onlisans" ? "MYO" : "LİSANS FAKÜLTESİ"}
                  </span>
                  <Link
                    to={`/directory?group=${encodeURIComponent(selectedGroup.id)}`}
                    className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Dizinde Aç →
                  </Link>
                </div>

                <h2 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">
                  {selectedGroup.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-500">{selectedGroup.subtitle}</p>

                <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-zinc-200 bg-zinc-50/70 p-2.5 text-center dark:border-zinc-800 dark:bg-zinc-950/60">
                  <div>
                    <div className="font-mono text-sm font-bold">{selectedGroup.dept_count}</div>
                    <div className="text-[10px] text-zinc-500">Bölüm</div>
                  </div>
                  <div>
                    <div className="font-mono text-sm font-bold text-emerald-500">
                      {selectedGroup.module_count}
                    </div>
                    <div className="text-[10px] text-zinc-500">Modül</div>
                  </div>
                  <div>
                    <div className="font-mono text-sm font-bold text-amber-500">
                      {selectedGroup.monograph_count}
                    </div>
                    <div className="text-[10px] text-zinc-500">Monograf</div>
                  </div>
                </div>

                <div className="mt-4 flex-1 space-y-1.5 overflow-y-auto pr-1" style={{ maxHeight: "320px" }}>
                  {groupDepts.map((d) => {
                    const done = isCompleted(d.page_slug)
                    const saved = isBookmarked(d.page_slug)
                    return (
                      <Link
                        key={d.page_slug}
                        to={`/p/${d.page_slug}`}
                        className="group flex items-center justify-between gap-2 rounded-lg border border-zinc-200/80 px-3 py-2 text-xs transition hover:border-indigo-500/50 dark:border-zinc-800/80"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          {d.degree_level === "onlisans" ? (
                            <Layers className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                          ) : (
                            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                          )}
                          <span className="truncate font-medium text-zinc-800 group-hover:text-indigo-600 dark:text-zinc-200 dark:group-hover:text-indigo-300">
                            {d.name}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          {d.flagship && (
                            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-600 dark:text-amber-400">
                              7/7
                            </span>
                          )}
                          {saved && <Bookmark className="h-3 w-3 fill-indigo-500 text-indigo-500" />}
                          {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          )}
        </aside>
      </div>
    </div>
  )
}
