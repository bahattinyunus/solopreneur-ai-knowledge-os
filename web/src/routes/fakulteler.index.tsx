import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FACULTIES } from "@/data/catalog.generated";
import { STATS, facultyTotals } from "@/lib/catalog";
import { FacultyIcon } from "@/components/site/faculty-icon";
import { Container, PageHeader } from "@/components/site/page";

const TITLE = "Fakülteler — UAOS";
const DESCRIPTION =
  "UAOS'un 21 tematik fakültesi ve 374 akademik disiplini: mühendislikten sağlığa, hukuktan güzel sanatlara tüm bölümler.";

export const Route = createFileRoute("/fakulteler/")({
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
  component: FacultiesPage,
});

function FacultiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Evrensel disiplin matrisi"
        title={`${STATS.faculties} fakülte, ${STATS.departments} disiplin.`}
        lead="Her fakülte bir tema etrafında toplanmış bölümlerden oluşur. Bir fakülte seçin, bölümlerine ve yedi kademeli müfredatına inin."
      />
      <Container className="py-16">
        <ul className="space-y-px overflow-hidden rounded-lg border border-border bg-border">
          {FACULTIES.map((f, i) => {
            const totals = facultyTotals(f);
            return (
              <li key={f.slug} className="bg-background">
                <Link
                  to="/fakulteler/$fakulte"
                  params={{ fakulte: f.slug }}
                  className="group grid gap-5 p-6 transition-colors hover:bg-card md:grid-cols-[56px_1fr_auto] md:items-center md:p-8"
                >
                  <div className="flex items-center gap-4 md:block">
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <FacultyIcon slug={f.slug} className="h-7 w-7 text-primary md:mt-3" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-medium leading-snug group-hover:text-primary">
                      {f.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {f.depts.slice(0, 8).map((d) => d.name).join(" · ")}
                      {f.depts.length > 8 ? ` · +${f.depts.length - 8}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-6 font-mono text-xs text-muted-foreground">
                    <span>
                      <span className="text-base text-foreground">{totals.departments}</span> bölüm
                    </span>
                    <span>
                      <span className="text-base text-foreground">{totals.modules}</span> modül
                    </span>
                    <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}
