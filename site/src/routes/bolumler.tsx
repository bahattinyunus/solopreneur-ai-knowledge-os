import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { UnitKind } from "@/data/catalog.generated";
import {
  ALL_DEPTS, KIND_ORDER, KINDS, STATS, filterDepts, groupByLetter, isUnitKind, kindCount,
} from "@/lib/catalog";
import { useUrlFilter } from "@/lib/static-site";
import { DeptImage } from "@/components/site/dept-image";
import { Container, PageHeader } from "@/components/site/page";
import { cn } from "@/lib/utils";

const TITLE = "Tüm Bölümler A'dan Z'ye — ZEHRA";
const DESCRIPTION = `Üniversite bölümlerinin tam listesi: ${kindCount("fakulte")} lisans bölümü, ${kindCount("myo")} ön lisans programı ve henüz bölümü olmayan ${kindCount("alan")} alan, A'dan Z'ye tek sayfada.`;

export const Route = createFileRoute("/bolumler")({
  validateSearch: (search: Record<string, unknown>): { tur?: string; q?: string } => {
    const tur = search["tur"];
    const q = search["q"];
    return {
      ...(typeof tur === "string" && tur ? { tur } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DepartmentsPage,
});

function DepartmentsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const urlKind = useUrlFilter(search.tur);
  const q = useUrlFilter(search.q) ?? "";
  const kind: UnitKind | undefined = isUnitKind(urlKind) ? urlKind : undefined;

  const entries = filterDepts(ALL_DEPTS, kind, q);
  const groups = groupByLetter(entries);

  return (
    <>
      <PageHeader
        image="bolumler"
        eyebrow="Üniversite bölümleri"
        title={`${STATS.departments} bölüm ve alan, A'dan Z'ye.`}
        lead="Üniversitelerdeki lisans bölümleri ve ön lisans programları tek listede. Henüz bölümü açılmamış konular doğrudan alan adıyla yer alır. Hepsinde aynı yedi kademeli müfredat var."
      >
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          {KIND_ORDER.map((k) => (
            <div key={k}>
              <dd className="font-display text-3xl font-medium">{kindCount(k)}</dd>
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-widest text-foreground/70">{KINDS[k].short}</dt>
            </div>
          ))}
        </dl>
      </PageHeader>

      <Container className="py-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Tür süzgeci" className="flex flex-wrap gap-2">
            <KindChip label="Tümü" count={ALL_DEPTS.length} active={!kind} kind={undefined} q={q} />
            {KIND_ORDER.map((k) => (
              <KindChip key={k} label={KINDS[k].short} count={kindCount(k)} active={kind === k} kind={k} q={q} />
            ))}
          </nav>
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={q}
              onChange={(e) => {
                const value = e.target.value;
                void navigate({
                  to: ".",
                  search: { ...(kind ? { tur: kind } : {}), ...(value ? { q: value } : {}) },
                  replace: true,
                });
              }}
              placeholder="Bölüm ya da fakülte ara…"
              aria-label="Bölüm ya da fakülte ara"
              className="h-11 border-border bg-card pl-10"
            />
          </div>
        </div>

        {groups.length > 1 && (
          <nav aria-label="Harf dizini" className="mt-8 flex flex-wrap gap-1.5 border-y border-border py-4">
            {groups.map((g) => (
              <a
                key={g.letter}
                href={`#harf-${g.letter}`}
                className="flex h-9 min-w-9 items-center justify-center rounded-md border border-border px-2 font-mono text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                {g.letter}
              </a>
            ))}
          </nav>
        )}

        <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground" aria-live="polite">
          {entries.length} sonuç{kind ? ` · ${KINDS[kind].plural}` : ""}
        </p>

        {entries.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">
            “{q}” ile eşleşen bölüm yok. Yazımı kısaltmayı ya da başka bir tür seçmeyi deneyin.
          </p>
        ) : (
          <div className="mt-6 space-y-12">
            {groups.map((g) => (
              <section key={g.letter} id={`harf-${g.letter}`} className="scroll-mt-24 grid gap-5 lg:grid-cols-[5rem_1fr]">
                <h2 className="font-display text-5xl font-medium text-brass lg:sticky lg:top-24 lg:self-start">{g.letter}</h2>
                <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
                  {g.entries.map(({ dept, faculty }) => (
                    <li key={`${faculty.slug}/${dept.slug}`} className="bg-card">
                      <Link
                        to="/fakulteler/$fakulte/$bolum"
                        params={{ fakulte: faculty.slug, bolum: dept.slug }}
                        className="group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 p-4 transition-colors hover:bg-background/60"
                      >
                        <DeptImage dept={dept} className="h-14 w-14 shrink-0 rounded-md border border-border" />
                        <span className="min-w-0">
                          <span className="block font-medium leading-snug group-hover:text-primary">{dept.name}</span>
                          <span className="mt-1 block truncate text-sm text-muted-foreground">{faculty.title}</span>
                          <span className="mt-2 inline-block rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {KINDS[faculty.kind].label}
                          </span>
                        </span>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <p className="mt-16 text-sm text-muted-foreground">
          Bölümleri fakültelerine göre gezmek için{" "}
          <Link to="/fakulteler" className="text-primary hover:underline">fakülteler sayfasına</Link> geçin.
        </p>
      </Container>
    </>
  );
}

function KindChip({
  label, count, active, kind, q,
}: {
  label: string;
  count: number;
  active: boolean;
  kind: UnitKind | undefined;
  q: string;
}) {
  return (
    <Link
      to="/bolumler"
      search={{ ...(kind ? { tur: kind } : {}), ...(q ? { q } : {}) }}
      replace
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
      )}
    >
      {label}
      <span className={cn("font-mono text-xs", active ? "text-primary-foreground/80" : "text-muted-foreground")}>{count}</span>
    </Link>
  );
}
