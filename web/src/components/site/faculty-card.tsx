import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Faculty } from "@/data/catalog.generated";
import { KINDS, facultyTotals } from "@/lib/catalog";
import { FacultyIcon } from "./faculty-icon";
import { Visual } from "./visual";

/** Illustrated faculty card; `detailed` adds a preview of the departments. */
export function FacultyCard({
  faculty,
  index,
  heading: Heading = "h3",
  detailed = false,
  priority = false,
}: {
  faculty: Faculty;
  index: number;
  heading?: "h2" | "h3";
  detailed?: boolean;
  priority?: boolean;
}) {
  const totals = facultyTotals(faculty);
  return (
    <Link
      to="/fakulteler/$fakulte"
      params={{ fakulte: faculty.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Visual
          name={faculty.slug}
          priority={priority}
          className="size-full transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/75 backdrop-blur-sm">
            <FacultyIcon slug={faculty.slug} className="h-5 w-5 text-primary" />
          </span>
          <span className="rounded-full border border-border bg-background/75 px-2.5 py-1 font-mono text-xs text-muted-foreground backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-2">
        <Heading className="font-display text-xl font-medium leading-snug group-hover:text-primary">
          {faculty.title}
        </Heading>
        {detailed && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {faculty.depts.slice(0, 6).map((d) => d.name).join(" · ")}
            {faculty.depts.length > 6 ? ` · +${faculty.depts.length - 6}` : ""}
          </p>
        )}
        <p className="mt-auto flex items-center justify-between gap-3 pt-5 font-mono text-xs text-muted-foreground">
          <span>
            {totals.departments} {faculty.kind === "fakulte" ? "bölüm" : KINDS[faculty.kind].short.toLocaleLowerCase("tr")} · {totals.modules} modül
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </Link>
  );
}
