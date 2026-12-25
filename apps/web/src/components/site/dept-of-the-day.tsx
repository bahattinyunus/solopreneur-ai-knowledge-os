import { Link, useHydrated } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { ALL_DEPTS, KINDS } from "@/lib/catalog";
import { deptOfTheDay } from "@/lib/desk";
import { Container } from "@/components/site/page";
import { DeptImage } from "@/components/site/dept-image";

/** A different department every day, to pull visitors toward fields they would not search for. */
export function DeptOfTheDay() {
  const hydrated = useHydrated();
  // The date is the visitor's, so the pick is made in the browser, never in prerendered HTML.
  const pick = hydrated ? deptOfTheDay(ALL_DEPTS, Date.now()) : undefined;
  if (!pick) return null;

  return (
    <section aria-label="Günün bölümü" className="border-b border-border">
      <Container className="py-6">
        <Link
          to="/fakulteler/$fakulte/$bolum"
          params={{ fakulte: pick.faculty.slug, bolum: pick.dept.slug }}
          className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4"
        >
          <DeptImage dept={pick.dept} className="h-14 w-20 shrink-0 rounded border border-border" />
          <span className="min-w-0">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> Günün bölümü
            </span>
            <span className="mt-1 block truncate font-display text-lg group-hover:text-primary">
              {pick.dept.name}{" "}
              <span className="text-muted-foreground">
                — {pick.faculty.title} · {KINDS[pick.faculty.kind].label}
              </span>
            </span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
        </Link>
      </Container>
    </section>
  );
}
