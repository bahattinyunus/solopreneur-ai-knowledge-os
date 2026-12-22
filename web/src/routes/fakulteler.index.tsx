import { createFileRoute } from "@tanstack/react-router";
import { FACULTIES } from "@/data/catalog.generated";
import { STATS } from "@/lib/catalog";
import { FacultyCard } from "@/components/site/faculty-card";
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
        image="fakulteler"
        eyebrow="Evrensel disiplin matrisi"
        title={`${STATS.faculties} fakülte, ${STATS.departments} disiplin.`}
        lead="Her fakülte bir tema etrafında toplanmış bölümlerden oluşur. Bir fakülte seçin, bölümlerine ve yedi kademeli müfredatına inin."
      />
      <Container className="py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACULTIES.map((f, i) => (
            <li key={f.slug}>
              <FacultyCard faculty={f} index={i} heading="h2" detailed priority={i < 3} />
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
