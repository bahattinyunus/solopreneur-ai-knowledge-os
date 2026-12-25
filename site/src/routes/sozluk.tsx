import { Suspense } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Layers, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { formatNumber, lessonImageUrl } from "@/lib/catalog";
import { RESULT_LIMIT, filterGlossary, glossaryLetters, type GlossaryEntry } from "@/lib/glossary";
import { glossaryQuery } from "@/lib/queries";
import { useUrlFilter } from "@/lib/static-site";
import { Container, PageHeader } from "@/components/site/page";
import { cn } from "@/lib/utils";
const TITLE = "Kavram Sözlüğü — ZEHRA";
const DESCRIPTION =
  "Müfredatın çekirdek kavramları A'dan Z'ye: kısa tanım, görsel, işlendiği bölümler ve ansiklopedi maddesi. Kavram ya da bölüm adıyla arayın.";
export const Route = createFileRoute("/sozluk")({
  validateSearch: (search: Record<string, unknown>): { harf?: string; q?: string } => ({
    ...(typeof search["harf"] === "string" && search["harf"] ? { harf: search["harf"] } : {}),
    ...(typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {}),
  }),
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(glossaryQuery());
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
    <Container className="py-24 text-center text-muted-foreground">
      Sözlük yüklenemedi. Lütfen sayfayı yenileyin.
    </Container>
  ),
  component: GlossaryPage,
});
function GlossaryPage() {
  const search = Route.useSearch();
  const harf = useUrlFilter(search.harf);
  const q = useUrlFilter(search.q) ?? "";
  return (
    <>
      <PageHeader
        image="metodoloji"
        eyebrow="Kavram sözlüğü"
        title={
          <>
            Müfredatın <span className="italic text-primary">kavramları</span>, A'dan Z'ye.
          </>
        }
        lead="Derslerde karşına çıkan her çekirdek kavramın kısa tanımı, görseli ve işlendiği bölümler. Bir harf seç ya da kavramı adıyla ara."
      >
        <Link
          to="/tekrar"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <Layers className="h-4 w-4" /> Kavram kartlarıyla tekrar et
        </Link>
      </PageHeader>
      <Container className="py-12">
        <Suspense fallback={<p className="py-20 text-center text-muted-foreground">Yükleniyor…</p>}>
          <Glossary harf={harf} q={q} />
        </Suspense>
        <p className="mt-16 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Tanımlar Türkçe Vikipedi'den (CC BY-SA 4.0), görseller Wikimedia Commons'tan alınmıştır.
          Görsel künyeleri görsel atlasta, kavramın tam maddesi kartındaki bağlantıdadır.
        </p>
      </Container>
    </>
  );
}
function Glossary({ harf, q }: { harf: string | undefined; q: string }) {
  const navigate = Route.useNavigate();
  const { data: entries } = useSuspenseQuery(glossaryQuery());
  const letters = glossaryLetters(entries);
  const letter = harf && letters.includes(harf) ? harf : (letters[0] ?? "");
  const found = filterGlossary(entries, letter, q);
  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p
          className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
          aria-live="polite"
        >
          {q
            ? `${formatNumber(found.length)} sonuç`
            : `${letter} · ${formatNumber(found.length)} kavram`}{" "}
          · toplam {formatNumber(entries.length)}
        </p>
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={q}
            onChange={(e) => {
              const value = e.target.value;
              void navigate({
                to: ".",
                search: { ...(harf ? { harf } : {}), ...(value ? { q: value } : {}) },
                replace: true,
              });
            }}
            placeholder="Kavram ya da bölüm ara…"
            aria-label="Kavram ya da bölüm ara"
            className="h-11 border-border bg-card pl-10"
          />
        </div>
      </div>
      <nav aria-label="Harf seçimi" className="mt-6 flex flex-wrap gap-1.5">
        {letters.map((l) => (
          <Link
            key={l}
            to="/sozluk"
            search={{ harf: l }}
            replace
            aria-current={!q && l === letter ? "page" : undefined}
            className={cn(
              "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2 font-mono text-sm transition-colors",
              !q && l === letter
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
            )}
          >
            {l}
          </Link>
        ))}
      </nav>
      {found.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">
          “{q}” ile eşleşen kavram yok. Daha kısa bir sözcük deneyin.
        </p>
      ) : (
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {found.slice(0, RESULT_LIMIT).map((entry) => (
            <li key={entry.file}>
              <GlossaryCard entry={entry} />
            </li>
          ))}
        </ul>
      )}
      {found.length > RESULT_LIMIT && (
        <p className="mt-8 text-center text-sm text-muted-foreground">
          İlk {RESULT_LIMIT} sonuç gösteriliyor; aramayı daraltarak diğerlerine ulaşabilirsin.
        </p>
      )}
    </>
  );
}
function GlossaryCard({ entry }: { entry: GlossaryEntry }) {
  return (
    <article className="flex h-full gap-4 rounded-lg border border-border bg-card p-4 sm:gap-5 sm:p-5">
      <img
        src={lessonImageUrl(entry.file)}
        alt=""
        width={96}
        height={96}
        loading="lazy"
        decoding="async"
        className="size-16 shrink-0 rounded-md bg-muted object-cover sm:size-24"
      />
      <div className="min-w-0">
        <h2 className="font-display text-xl font-medium leading-snug">{entry.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="İşlendiği bölümler">
          {entry.uses.map((use) => (
            <li key={`${use.faculty}/${use.dept}`}>
              <Link
                to="/fakulteler/$fakulte/$bolum"
                params={{ fakulte: use.faculty, bolum: use.dept }}
                className="inline-flex rounded-full border border-border px-2.5 py-1 text-xs text-foreground/80 hover:border-primary/50 hover:text-primary"
              >
                {use.name}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={entry.page}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
        >
          Vikipedi'de oku <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
