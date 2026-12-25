import { useUrlFilter } from "@/lib/static-site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FACULTIES, MONOGRAPHS } from "@/data/catalog.generated";
import { STATS, fold } from "@/lib/catalog";
import { Container, PageHeader } from "@/components/site/page";
import { Visual } from "@/components/site/visual";

const TITLE = "Araştırma Monografları — ZEHRA";
const DESCRIPTION =
  "60 master araştırma monografı: büyük dil modellerinden kuantum hata düzeltmeye, CRISPR'dan nükleer füzyona; denklemler, diyagramlar ve referans algoritmalarla.";

export const Route = createFileRoute("/monograflar")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q ? { q } : {};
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
  component: MonographsPage,
});

function MonographsPage() {
  const { q: urlQuery } = Route.useSearch();
  const q = useUrlFilter(urlQuery);
  const navigate = Route.useNavigate();
  const terms = fold(q ?? "").split(/\s+/).filter(Boolean);
  const items = MONOGRAPHS.map((m, i) => ({ m, no: i + 1 })).filter(({ m }) => {
    const key = fold(`${m.title} ${m.focus} ${m.deptName}`);
    return terms.every((t) => key.includes(t));
  });
  const groups = FACULTIES.map((f) => ({ f, items: items.filter(({ m }) => m.faculty === f.slug) })).filter(
    (g) => g.items.length > 0,
  );

  return (
    <>
      <PageHeader
        image="monograflar"
        eyebrow="Sınır araştırma laboratuvarı"
        title={`${STATS.monographs} master monograf.`}
        lead="Her biri alanının en ileri matematiksel, algoritmik ve kuramsal sınırını ele alır: LaTeX denklemleri, mimari diyagramlar, kanonik kaynakça ve çalışan referans algoritmalar."
      >
        <div className="relative mt-8 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={q ?? ""}
            onChange={(e) => {
              const value = e.target.value;
              void navigate({ to: ".", search: value ? { q: value } : {}, replace: true });
            }}
            placeholder="Konu, yöntem veya bölüm ara…"
            aria-label="Monograflarda ara"
            className="h-11 border-border bg-card pl-10"
          />
        </div>
      </PageHeader>

      <Container className="py-16">
        {groups.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">“{q}” ile eşleşen monograf yok.</p>
        )}
        <div className="space-y-16">
          {groups.map(({ f, items: list }) => (
            <section key={f.slug} className="grid gap-6 lg:grid-cols-[280px_1fr]">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <Visual name={f.slug} className="mb-5 hidden aspect-[3/2] w-full rounded-lg border border-border lg:block" />
                <h2 className="font-display text-2xl font-medium leading-snug">{f.title}</h2>
                <p className="mt-2 font-mono text-xs text-muted-foreground">{list.length} monograf</p>
              </div>
              <ul className="space-y-px overflow-hidden rounded-lg border border-border bg-border">
                {list.map(({ m, no }) => (
                  <li key={m.path} className="bg-background">
                    <Link
                      to="/oku/$"
                      params={{ _splat: m.path }}
                      className="group grid gap-4 p-6 transition-colors hover:bg-card sm:grid-cols-[48px_1fr_auto]"
                    >
                      <span className="font-mono text-sm text-primary">{String(no).padStart(2, "0")}</span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs uppercase tracking-widest text-verdigris">{m.deptName}</p>
                        <h3 className="mt-2 font-display text-xl font-medium leading-snug group-hover:text-primary">
                          {m.title}
                        </h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {m.focus.split(",").map((tag) => (
                            <li key={tag} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                              {tag.trim()}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <ArrowUpRight className="hidden h-5 w-5 text-muted-foreground group-hover:text-primary sm:block" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
