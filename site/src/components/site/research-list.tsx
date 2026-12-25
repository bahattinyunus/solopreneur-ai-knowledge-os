import { ArrowUpRight, LockOpen } from "lucide-react";
import { formatNumber } from "@/lib/catalog";
import { doiUrl, pulseWidths, type ResearchPulse, type ResearchWork } from "@/lib/research";
import { cn } from "@/lib/utils";

/** A numbered list of works; each row opens the publication by its DOI. */
export function ResearchList({ works, className }: { works: ResearchWork[]; className?: string }) {
  return (
    <ol className={cn("divide-y divide-border overflow-hidden rounded-lg border border-border bg-card", className)}>
      {works.map((work, i) => (
        <li key={work.doi}>
          <a
            href={doiUrl(work.doi)}
            target="_blank"
            rel="noreferrer"
            className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-3 p-4 transition-colors hover:bg-secondary/60 sm:gap-5 sm:p-5"
          >
            <span className="pt-0.5 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0">
              <span className="block font-display text-lg leading-snug group-hover:text-primary">{work.title}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                {work.authors || "Yazar bilgisi yok"}
                {work.venue ? <> · <em>{work.venue}</em></> : null} · {work.year}
              </span>
              <span className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-widest">
                <span className="rounded-full border border-primary/40 px-2.5 py-0.5 text-primary">
                  {formatNumber(work.cited)} atıf
                </span>
                {work.open && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-muted-foreground">
                    <LockOpen className="h-3 w-3" aria-hidden="true" /> Açık erişim
                  </span>
                )}
              </span>
            </span>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ol>
  );
}

/** How much has been published on each of the department's core concepts. */
export function ResearchPulseBars({ pulse, className }: { pulse: ResearchPulse[]; className?: string }) {
  const widths = pulseWidths(pulse);
  return (
    <dl className={cn("space-y-4", className)}>
      {pulse.map((p, i) => (
        <div key={p.en}>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="min-w-0 truncate text-sm">
              {p.title}
              {p.en !== p.title && <span className="ml-2 text-xs text-muted-foreground">{p.en}</span>}
            </dt>
            <dd className="shrink-0 font-mono text-xs text-muted-foreground">{formatNumber(p.works)} yayın</dd>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
            <div className="h-full rounded-full bg-primary" style={{ width: `${widths[i] ?? 8}%` }} />
          </div>
        </div>
      ))}
    </dl>
  );
}
