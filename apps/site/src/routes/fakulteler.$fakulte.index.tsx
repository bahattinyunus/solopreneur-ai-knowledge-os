import { useUrlFilter } from "@/lib/static-site";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { KINDS, facultyTotals, fold, getFaculty } from "@/lib/catalog";
import { resolveLegacyPath } from "@/lib/legacy";
import { DeptImage } from "@/components/site/dept-image";
import { FacultyIcon } from "@/components/site/faculty-icon";
import { Container, Crumbs, PageHeader, RouteMessage } from "@/components/site/page";

export const Route = createFileRoute("/fakulteler/$fakulte/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q ? { q } : {};
  },
  loader: async ({ params }) => {
    const faculty = getFaculty(params.fakulte);
    if (!faculty) {
      const moved = await resolveLegacyPath(params.fakulte);
      if (moved) throw redirect({ to: "/fakulteler/$fakulte", params: { fakulte: moved }, replace: true });
      throw notFound();
    }
    return { title: faculty.title, departments: faculty.depts.length, summary: faculty.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Fakülte bulunamadı — ZEHRA" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title} — ZEHRA`;
    const description = `${loaderData.title}: ${loaderData.departments} bölüm ve yedi kademeli müfredatları. ${loaderData.summary}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <RouteMessage title="Fakülte bulunamadı" text="Bu adreste bir fakülte yok. Listeden bir fakülte seçebilirsiniz." />
  ),
  errorComponent: () => (
    <RouteMessage title="Fakülte yüklenemedi" text="Bir şeyler ters gitti. Lütfen yeniden deneyin." />
  ),
  component: FacultyPage,
});

function FacultyPage() {
  const { fakulte } = Route.useParams();
  const { q: urlQuery } = Route.useSearch();
  const q = useUrlFilter(urlQuery);
  const navigate = Route.useNavigate();
  const faculty = getFaculty(fakulte);
  if (!faculty) return null;

  const totals = facultyTotals(faculty);
  const terms = fold(q ?? "").split(/\s+/).filter(Boolean);
  const depts = terms.length
    ? faculty.depts.filter((d) => terms.every((t) => fold(d.name).includes(t)))
    : faculty.depts;

  return (
    <>
      <PageHeader
        image={faculty.slug}
        eyebrow={KINDS[faculty.kind].plural}
        title={faculty.title}
        lead={`${faculty.summary}. ${totals.departments} bölüm, ${totals.modules} ders modülü ve ${totals.monographs} araştırma monografı.`}
      >
        <div className="mt-8 flex items-center gap-4">
          <FacultyIcon slug={faculty.slug} className="h-8 w-8 text-primary" />
          <Crumbs
            items={[
              { label: "Fakülteler", to: <Link to="/fakulteler" className="hover:text-foreground">Fakülteler</Link> },
              { label: faculty.title },
            ]}
          />
        </div>
      </PageHeader>

      <Container className="py-12">
        {faculty.depts.length > 8 && (
          <div className="relative mb-10 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={q ?? ""}
              onChange={(e) => {
                const value = e.target.value;
                void navigate({ to: ".", search: value ? { q: value } : {}, replace: true });
              }}
              placeholder="Bu fakültede bölüm ara…"
              aria-label="Bu fakültede bölüm ara"
              className="h-11 border-border bg-card pl-10"
            />
          </div>
        )}

        {depts.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">“{q}” ile eşleşen bölüm yok.</p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {depts.map((d, i) => (
              <li key={d.slug}>
                <Link
                  to="/fakulteler/$fakulte/$bolum"
                  params={{ fakulte: faculty.slug, bolum: d.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <DeptImage
                      dept={d}
                      priority={i < 4}
                      className="h-full w-full opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-card via-transparent" aria-hidden="true" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-lg font-medium leading-snug group-hover:text-primary">{d.name}</h2>
                    <p className="mt-auto pt-4 font-mono text-xs text-muted-foreground">
                      {d.modules} modül{d.monographs > 0 ? ` · ${d.monographs} monograf` : ""}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
