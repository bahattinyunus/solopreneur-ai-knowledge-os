import { FACULTIES } from "@/data/catalog.generated";

const SIZE = 560;
const C = SIZE / 2;
const RINGS = [56, 88, 120, 152, 184, 216, 248];

/** Decorative astrolabe: seven rings for the 00–06 tiers, one node per faculty. */
export function Orbit() {
  const count = FACULTIES.length;
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="orbit-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={130} fill="url(#orbit-core)" opacity="0.5" />
      {RINGS.map((r, i) => (
        <circle
          key={r}
          cx={C}
          cy={C}
          r={r}
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity={0.08 + i * 0.012}
          strokeDasharray={i % 2 === 0 ? "none" : "2 6"}
        />
      ))}
      <g className="orbit-reverse">
        {RINGS.map((r, i) => {
          const a = (i / RINGS.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.round((C + Math.cos(a) * r) * 100) / 100;
          const y = Math.round((C + Math.sin(a) * r) * 100) / 100;
          return (
            <g key={r}>
              <circle cx={x} cy={y} r={11} fill="var(--background)" stroke="var(--verdigris)" strokeOpacity="0.7" />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                fontSize="9"
                fontFamily="var(--font-mono)"
                fill="var(--verdigris)"
              >
                {String(i).padStart(2, "0")}
              </text>
            </g>
          );
        })}
      </g>
      <g className="orbit-slow">
        {FACULTIES.map((f, i) => {
          const a = (i / count) * Math.PI * 2;
          const x = Math.round((C + Math.cos(a) * 248) * 100) / 100;
          const y = Math.round((C + Math.sin(a) * 248) * 100) / 100;
          return (
            <g key={f.slug}>
              <line x1={C} y1={C} x2={x} y2={y} stroke="var(--primary)" strokeOpacity="0.07" />
              <circle cx={x} cy={y} r={Math.min(8, 3 + Math.sqrt(f.depts.length) * 0.6)} fill="var(--primary)" />
            </g>
          );
        })}
      </g>
      <circle cx={C} cy={C} r={34} fill="var(--background)" stroke="var(--primary)" strokeWidth="1.5" />
      <text x={C} y={C + 6} textAnchor="middle" fontSize="17" fontFamily="var(--font-display)" fill="var(--foreground)">
        UAOS
      </text>
    </svg>
  );
}
