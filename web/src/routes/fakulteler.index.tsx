import { createFileRoute } from "@tanstack/react-router";
import { FACULTIES } from "@/data/catalog.generated";
import { STATS } from "@/lib/catalog";
import { FacultyCard } from "@/components/site/faculty-card";
import { Container, PageHeader } from "@/components/site/page";

const TITLE = "Fakülteler — ZEHRA";
const DESCRIPTION =
  "Fakülteler, meslek yüksekokulları ve alanlar: mühendislikten tıbba, hukuktan güzel sanatlara üniversite bölümlerinin tamamı.";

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
        eyebrow="Fakülteler ve birimler"
        title={`${STATS.faculties} fakülte ve birim, ${STATS.departments} bölüm.`}
        lead="Bölümler üniversitedeki fakültelerine göre dizilidir; ön lisans programları meslek yüksekokullarında, henüz bölümü olmayan konular alan adıyla durur. Bir fakülte seçin ve bölümlerine inin."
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
