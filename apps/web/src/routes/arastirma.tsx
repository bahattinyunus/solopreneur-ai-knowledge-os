import { Suspense } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  FACULTIES, RESEARCH_CLASSICS_TOTAL, RESEARCH_DEPTS, RESEARCH_REVIEWS_SINCE, RESEARCH_REVIEWS_TOTAL, RESEARCH_SINCE, RESEARCH_TOTAL, RESEARCH_UPDATED, type Faculty,
} from "@/data/catalog.generated";
import { formatNumber, getFaculty } from "@/lib/catalog";
import { facultyResearchQuery } from "@/lib/queries";
import { researchGroups, researchPeriod, type ResearchPeriod } from "@/lib/research";
import { useUrlFilter } from "@/lib/static-site";
import { Container, PageHeader } from "@/components/site/page";
import { ResearchList, ResearchPulseBars } from "@/components/site/research-list";
import { cn } from "@/lib/utils";

const TITLE = "Araştırma Gündemi — ZEHRA";
const DESCRIPTION = `${RESEARCH_DEPTS} bölüm için ${RESEARCH_SINCE}'den beri en çok atıf alan ${formatNumber(RESEARCH_TOTAL)} çalışma: yazarlar, dergiler, atıf sayıları ve açık erişim bağlantılarıyla güncel literatür; yanında alanın ${formatNumber(RESEARCH_CLASSICS_TOTAL)} kurucu çalışması ve ${formatNumber(RESEARCH_REVIEWS_TOTAL)} açık erişimli derleme.`;
const PERIODS: [ResearchPeriod, string][] = [
  ["guncel", `${RESEARCH_SINCE} ve sonrası`],
  ["kurucu", "Kurucu çalışmalar"],
  ["derleme", "Açık derlemeler"],
];
const donemOf = (period: ResearchPeriod): { donem?: "kurucu" | "derleme" } => (period === "guncel" ? {} : { donem: period });
const DEFAULT_FACULTY = FACULTIES[0]?.slug ?? "";

export const Route = createFileRoute("/arastirma")({
  validateSearch: (search: Record<string, unknown>): { fakulte?: string; q?: string; acik?: boolean; donem?: "kurucu" | "derleme" } => {
    const fakulte = search["fakulte"];
    const q = search["q"];
    const acik = search["acik"];
    const donem = search["donem"];
    return {
      ...(typeof fakulte === "string" && fakulte ? { fakulte } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
      ...(acik === true || acik === "true" || acik === 1 ? { acik: true } : {}),
      ...(donem === "kurucu" || donem === "derleme" ? { donem } : {}),
    };
  },
  loaderDeps: ({ search }) => ({ fakulte: search.fakulte }),
  loader: async ({ context, deps }) => {
    const slug = getFaculty(deps.fakulte ?? "")?.slug ?? DEFAULT_FACULTY;
    await context.queryClient.ensureQueryData(facultyResearchQuery(slug));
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
    <Container className="py-24 text-center text-muted-foreground">Araştırma gündemi yüklenemedi. Lütfen sayfayı yenileyin.</Container>
  ),
  notFoundComponent: () => (
    <Container className="py-24 text-center text-muted-foreground">Bu adreste bir araştırma sayfası yok.</Container>
  ),
  component: ResearchPage,
});

function ResearchPage() {
  const search = Route.useSearch();
  const faculty = getFaculty(useUrlFilter(search.fakulte) ?? "") ?? FACULTIES[0];
  const q = useUrlFilter(search.q) ?? "";
  const openOnly = useUrlFilter(search.acik ? "1" : undefined) === "1";
  const period = researchPeriod(useUrlFilter(search.donem));
  if (!faculty) return null;

  return (
    <>
      <PageHeader
        image="monograflar"
        eyebrow="Araştırma gündemi"
        title={`${formatNumber(RESEARCH_TOTAL)} çalışmayla güncel literatür.`}
        lead={`Her bölüm için ${RESEARCH_SINCE}'den beri en çok atıf alan on çalışma, alanın ${RESEARCH_SINCE} öncesindeki kurucu çalışmaları ve tam metni açık derlemeler: kim yazdı, nerede yayımlandı, kaç atıf aldı. Bir satıra dokunarak yayını açabilirsiniz.`}
      />

      <Container className="py-12">
        <nav aria-label="Fakülte seçimi" className="flex flex-wrap gap-2">
          {FACULTIES.map((f) => {
            const active = f.slug === faculty.slug;
            return (
              <Link
                key={f.slug}
                to="/arastirma"
                search={{ fakulte: f.slug, ...donemOf(period) }}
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
          <ResearchFaculty faculty={faculty} q={q} openOnly={openOnly} period={period} />
        </Suspense>

        <p className="mt-16 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Listeler OpenAlex açık verisinden otomatik derlenir{RESEARCH_UPDATED ? ` (son derleme: ${RESEARCH_UPDATED})` : ""};
          her bölüm, çekirdek kavramıyla etiketlenmiş yayınlar üzerinden taranır. Atıf sayıları zamanla değişir ve
          geniş kavramlarda komşu alanlardan çalışmalar da listeye girebilir. Kurucu çalışmalar, aynı kavramda{" "}
          {RESEARCH_SINCE} öncesinde yayımlanıp bugüne dek en çok atıf alanlardır; açık derlemeler ise {RESEARCH_REVIEWS_SINCE}'ten
          beri yayımlanmış, tam metni herkese açık derleme makalelerdir. Depoda her bölümün klasöründe{" "}
          <code className="font-mono text-xs">ARASTIRMA_GUNDEMI.md</code> dosyası aynı listeyi tutar.
        </p>
      </Container>
    </>
  );
}

function ResearchFaculty({ faculty, q, openOnly, period }: { faculty: Faculty; q: string; openOnly: boolean; period: ResearchPeriod }) {
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(facultyResearchQuery(faculty.slug));
  const groups = researchGroups(faculty, data, q, openOnly, period);
  const shown = groups.reduce((n, g) => n + g.works.length, 0);
  const go = (next: { q: string; acik: boolean; donem?: ResearchPeriod }) =>
    void navigate({
      to: ".",
      search: {
        fakulte: faculty.slug,
        ...(next.q ? { q: next.q } : {}),
        ...(next.acik ? { acik: true } : {}),
        ...donemOf(next.donem ?? period),
      },
      replace: true,
    });

  return (
    <>
      <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-display text-3xl font-medium">{faculty.title}</h2>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground" aria-live="polite">
            {formatNumber(shown)} çalışma · {groups.length} bölüm
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
          <div role="group" aria-label="Dönem" className="inline-flex self-start rounded-full border border-border bg-card p-1 sm:self-auto">
            {PERIODS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={period === value}
                onClick={() => go({ q, acik: openOnly, donem: value })}
                className={cn(
                  "h-8 rounded-full px-3.5 text-sm transition-colors",
                  period === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <Switch id="acik-erisim" checked={openOnly} onCheckedChange={(acik) => go({ q, acik })} />
            <Label htmlFor="acik-erisim" className="text-sm text-muted-foreground">Yalnızca açık erişim</Label>
          </div>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={q}
              onChange={(e) => go({ q: e.target.value, acik: openOnly })}
              placeholder="Başlık, yazar, dergi ya da bölüm ara…"
              aria-label="Çalışma ya da bölüm ara"
              className="h-11 border-border bg-card pl-10"
            />
          </div>
        </div>
      </div>

      {groups.length === 0 && (
        <p className="py-20 text-center text-muted-foreground">
          {q || openOnly
            ? "Bu süzgeçlerle eşleşen çalışma yok. Aramayı değiştirmeyi ya da başka bir fakülte seçmeyi deneyin."
            : period === "kurucu"
              ? "Bu birim için henüz kurucu çalışmalar derlenmedi."
              : period === "derleme"
                ? "Bu birim için henüz açık erişimli derleme bulunamadı."
              : "Bu birim için henüz araştırma gündemi derlenmedi."}
        </p>
      )}

      <div className="mt-10 space-y-16">
        {groups.map(({ dept, research, works }) => (
          <section key={dept.slug} aria-label={dept.name} className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="eyebrow">{research.anchor}</p>
              <h3 className="mt-3 font-display text-2xl font-medium">{dept.name}</h3>
              <ResearchPulseBars pulse={research.pulse} className="mt-6" />
              <Link
                to="/fakulteler/$fakulte/$bolum"
                params={{ fakulte: faculty.slug, bolum: dept.slug }}
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                Bölüme git <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ResearchList works={works} />
          </section>
        ))}
      </div>
    </>
  );
}
