import { Suspense } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ATLAS_TOTAL, FACULTIES, type Faculty } from "@/data/catalog.generated";
import { atlasGroups } from "@/lib/atlas";
import { formatNumber, getFaculty } from "@/lib/catalog";
import { facultyAtlasQuery } from "@/lib/queries";
import { useUrlFilter } from "@/lib/static-site";
import { AtlasCard } from "@/components/site/atlas-card";
import { Container, PageHeader } from "@/components/site/page";
import { cn } from "@/lib/utils";

const TITLE = "Görsel Atlas — ZEHRA";
const DESCRIPTION = `Derslerin içine yerleştirilmiş ${formatNumber(ATLAS_TOTAL)} kavram görseli: her bölüm için fotoğraflar, çizimler ve kısa ansiklopedik notlar, fakülte fakülte.`;
const DEFAULT_FACULTY = FACULTIES[0]?.slug ?? "";
const TIER_CODES = ["00", "01", "02", "03"];

export const Route = createFileRoute("/atlas")({
  validateSearch: (search: Record<string, unknown>): { fakulte?: string; q?: string } => {
    const fakulte = search["fakulte"];
    const q = search["q"];
    return {
      ...(typeof fakulte === "string" && fakulte ? { fakulte } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
    };
  },
  loaderDeps: ({ search }) => ({ fakulte: search.fakulte }),
  loader: async ({ context, deps }) => {
    const slug = getFaculty(deps.fakulte ?? "")?.slug ?? DEFAULT_FACULTY;
    await context.queryClient.ensureQueryData(facultyAtlasQuery(slug));
    return null;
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
  errorComponent: () => (
    <Container className="py-24 text-center text-muted-foreground">Atlas yüklenemedi. Lütfen sayfayı yenileyin.</Container>
  ),
  notFoundComponent: () => (
    <Container className="py-24 text-center text-muted-foreground">Bu adreste bir atlas sayfası yok.</Container>
  ),
  component: AtlasPage,
});

function AtlasPage() {
  const search = Route.useSearch();
  const faculty = getFaculty(useUrlFilter(search.fakulte) ?? "") ?? FACULTIES[0];
  const q = useUrlFilter(search.q) ?? "";
  if (!faculty) return null;

  return (
    <>
      <PageHeader
        image="monograflar"
        eyebrow="Görsel atlas"
        title={`${formatNumber(ATLAS_TOTAL)} görselle müfredat.`}
        lead="Her bölümün ilk dört kademesine birer kavram görseli ve kısa bir ansiklopedik not yerleştirildi. Burada hepsini fakülte fakülte gezebilir, bir görsele dokunup büyütebilirsiniz."
      />

      <Container className="py-12">
        <nav aria-label="Fakülte seçimi" className="flex flex-wrap gap-2">
          {FACULTIES.map((f) => {
            const active = f.slug === faculty.slug;
            return (
              <Link
                key={f.slug}
                to="/atlas"
                search={{ fakulte: f.slug }}
                replace
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border px-3.5 text-sm transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
                )}
              >
                {f.title.replace(/ Fakültesi$/, "")}
              </Link>
            );
          })}
        </nav>

        <Suspense fallback={<p className="py-20 text-center text-muted-foreground">Yükleniyor…</p>}>
          <AtlasFaculty faculty={faculty} q={q} />
        </Suspense>

        <p className="mt-16 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Görseller Wikimedia Commons'tan, kısa notlar Türkçe Vikipedi'den alınmıştır; her görselin eser
          sahibi ve lisansı kartında yazar. Tam künye depodaki <code className="font-mono text-xs">assets/lessons/CREDITS.md</code>{" "}
          dosyasındadır.
        </p>
      </Container>
    </>
  );
}

function AtlasFaculty({ faculty, q }: { faculty: Faculty; q: string }) {
  const navigate = Route.useNavigate();
  const { data: atlas } = useSuspenseQuery(facultyAtlasQuery(faculty.slug));
  const groups = atlasGroups(faculty, atlas, q);
  const shown = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-medium">{faculty.title}</h2>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground" aria-live="polite">
            {shown} görsel · {groups.length} bölüm
          </p>
        </div>
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={q}
            onChange={(e) => {
              const value = e.target.value;
              void navigate({
                to: ".",
                search: { fakulte: faculty.slug, ...(value ? { q: value } : {}) },
                replace: true,
              });
            }}
            placeholder="Kavram ya da bölüm ara…"
            aria-label="Kavram ya da bölüm ara"
            className="h-11 border-border bg-card pl-10"
          />
        </div>
      </div>

      {groups.length === 0 && (
        <p className="py-20 text-center text-muted-foreground">
          {q ? `“${q}” ile eşleşen görsel yok. Başka bir fakülte seçmeyi deneyin.` : "Bu birim için henüz görsel yok."}
        </p>
      )}

      <div className="mt-10 space-y-14">
        {groups.map(({ dept, items }) => (
          <section key={dept.slug} aria-label={dept.name}>
            <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
              <h3 className="font-display text-2xl font-medium">{dept.name}</h3>
              <Link
                to="/fakulteler/$fakulte/$bolum"
                params={{ fakulte: faculty.slug, bolum: dept.slug }}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm text-primary hover:underline"
              >
                Bölüme git <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item) => {
                const tier = TIER_CODES[(atlas?.[dept.slug] ?? []).indexOf(item)];
                return (
                  <li key={item.file}>
                    <AtlasCard item={item} {...(tier ? { tier } : {})} />
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
