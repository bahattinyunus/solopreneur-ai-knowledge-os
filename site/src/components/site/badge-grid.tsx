import { Award } from "lucide-react";
import type { Badge } from "@/lib/badges";
import { cn } from "@/lib/utils";

/** The visitor's study milestones; unearned ones show how far along they are. */
export function BadgeGrid({ badges }: { badges: Badge[] }) {
  const earned = badges.filter((b) => b.earned).length;
  return (
    <section aria-labelledby="rozetler">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="rozetler" className="font-display text-3xl font-medium">
          Rozetlerin
        </h2>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {earned} / {badges.length} kazanıldı
        </p>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => (
          <li
            key={b.id}
            className={cn("rounded-lg border p-5", b.earned ? "border-primary/50 bg-card" : "border-border bg-card/40")}
          >
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
              <Award className={cn("mt-0.5 size-6 shrink-0", b.earned ? "text-primary" : "text-muted-foreground/60")} aria-hidden="true" />
              <div className="min-w-0">
                <p className={cn("font-display text-xl", !b.earned && "text-foreground/70")}>{b.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
              </div>
            </div>
            <div
              role="progressbar"
              aria-label={`${b.title} rozeti`}
              aria-valuemin={0}
              aria-valuemax={b.target}
              aria-valuenow={b.value}
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-border"
            >
              <div className={cn("h-full rounded-full", b.earned ? "bg-primary" : "bg-verdigris")} style={{ width: `${(b.value / b.target) * 100}%` }} />
            </div>
            <p className="mt-2 font-mono text-xs text-muted-foreground">{b.earned ? "Kazanıldı" : `${b.value} / ${b.target}`}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
