import { createFileRoute } from "@tanstack/react-router";
import { PANTHEON } from "@/data/catalog.generated";
import { Container, PageHeader } from "@/components/site/page";

const TITLE = "Polimatlar Panteonu — ZEHRA";
const DESCRIPTION =
  "Tarihin büyük düşünürlerinden dokuz epistemik alanda seçilmiş özdeyişler: bilimden stratejiye, estetikten bağımsız üretime.";

export const Route = createFileRoute("/panteon")({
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
  component: PantheonPage,
});

function PantheonPage() {
  const total = PANTHEON.reduce((n, g) => n + g.quotes.length, 0);
  return (
    <>
      <PageHeader
        image="panteon"
        eyebrow="Büyük düşünürler"
        title="Polimatlar panteonu."
        lead={
          <>
            “Bütün bilimler birbirine bağlıdır; biri tam kavranmadan diğeri hakkıyla anlaşılamaz.” —
            Roger Bacon. Dokuz alanda {total} özdeyiş.
          </>
        }
      >
        <nav aria-label="Alanlar" className="mt-8 flex flex-wrap gap-2">
          {PANTHEON.map((g, i) => (
            <a
              key={g.title}
              href={`#alan-${i + 1}`}
              className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {g.title.replace(/\s*\(.*\)$/, "")}
            </a>
          ))}
        </nav>
      </PageHeader>

      <Container className="py-16">
        <div className="space-y-20">
          {PANTHEON.map((g, i) => (
            <section key={g.title} id={`alan-${i + 1}`} className="grid gap-8 lg:grid-cols-[280px_1fr]">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 font-display text-2xl font-medium leading-snug">
                  {g.title.replace(/\s*\(.*\)$/, "")}
                </h2>
              </div>
              <div className="columns-1 gap-5 md:columns-2">
                {g.quotes.map((q) => (
                  <figure key={q.text} className="mb-5 break-inside-avoid rounded-lg border border-border bg-card p-6">
                    <blockquote className="font-display text-lg leading-relaxed">“{q.text}”</blockquote>
                    <figcaption className="mt-4 font-mono text-xs uppercase tracking-widest text-primary">
                      {q.author}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
