import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FlaskConical } from "lucide-react";
import { GITHUB_URL, TIERS, getDept, getFaculty, isMonographFile, modulePath } from "@/lib/catalog";
import { docQuery, facultyModulesQuery } from "@/lib/queries";
import { GithubIcon } from "@/components/site/brand";
import { Markdown } from "@/components/site/markdown";
import { Container, Crumbs, RouteMessage } from "@/components/site/page";
import { cn } from "@/lib/utils";

/** Splits a repository path into the faculty and department it belongs to. */
function locate(path: string) {
  const parts = path.split("/");
  const faculty = getFaculty(parts[0] ?? "");
  const dept = faculty ? getDept(faculty, parts[1] ?? "") : undefined;
  return { faculty, dept, parts };
}

export const Route = createFileRoute("/oku/$")({
  loader: async ({ params, context }) => {
    const path = params._splat ?? "";
    const { faculty, dept } = locate(path);
    if (!faculty || !path.toLowerCase().endsWith(".md") || path.split("/").includes("..")) {
      throw notFound();
    }
    const [, modules] = await Promise.all([
      context.queryClient.ensureQueryData(docQuery(path)),
      context.queryClient.ensureQueryData(facultyModulesQuery(faculty.slug)),
    ]);
    const current = dept
      ? modules?.[dept.slug]?.find((m) => modulePath(faculty.slug, dept.slug, m) === path)
      : undefined;
    return { title: current?.[2] ?? dept?.name ?? faculty.title, context: dept?.name ?? faculty.title };
  },
  head: ({ loaderData }) => {
    const katex = { rel: "stylesheet", href: "https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.css" };
    if (!loaderData) {
      return { meta: [{ title: "Ders bulunamadı — UAOS" }, { name: "robots", content: "noindex" }], links: [katex] };
    }
    const title = `${loaderData.title} — UAOS`;
    const description = `${loaderData.context} müfredatından: ${loaderData.title}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [katex],
    };
  },
  notFoundComponent: () => (
    <RouteMessage title="Ders bulunamadı" text="Bu dosya depoda yok ya da taşınmış. Fakülte listesinden devam edebilirsiniz." />
  ),
  errorComponent: () => (
    <RouteMessage title="Ders yüklenemedi" text="İçerik GitHub'dan alınamadı. Birkaç dakika sonra yeniden deneyin." />
  ),
  component: ReaderPage,
});

function ReaderPage() {
  const params = Route.useParams();
  const path = params._splat ?? "";
  const { faculty, dept } = locate(path);
  const { data: source } = useSuspenseQuery(docQuery(path));
  const { data: modules } = useSuspenseQuery(facultyModulesQuery(faculty?.slug ?? ""));
  if (!faculty) return null;

  const list = dept ? (modules?.[dept.slug] ?? []) : [];
  const paths = dept ? list.map((m) => modulePath(faculty.slug, dept.slug, m)) : [];
  const index = paths.indexOf(path);
  const prev = index > 0 ? list[index - 1] : undefined;
  const next = index >= 0 ? list[index + 1] : undefined;

  return (
    <Container className="py-10 lg:py-14">
      <Crumbs
        items={[
          { label: "Fakülteler", to: <Link to="/fakulteler" className="hover:text-foreground">Fakülteler</Link> },
          {
            label: faculty.title,
            to: (
              <Link to="/fakulteler/$fakulte" params={{ fakulte: faculty.slug }} className="hover:text-foreground">
                {faculty.title}
              </Link>
            ),
          },
          ...(dept
            ? [
                {
                  label: dept.name,
                  to: (
                    <Link
                      to="/fakulteler/$fakulte/$bolum"
                      params={{ fakulte: faculty.slug, bolum: dept.slug }}
                      className="hover:text-foreground"
                    >
                      {dept.name}
                    </Link>
                  ),
                },
              ]
            : []),
          ...(index >= 0 ? [{ label: `Kademe ${TIERS[index]?.code ?? ""}` }] : []),
        ]}
      />

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[260px_minmax(0,1fr)]">
        {dept && (
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow">{dept.name}</p>
            <ol className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
              {list.map((m, i) => {
                const active = i === index;
                return (
                  <li key={m[0]} className="shrink-0">
                    <Link
                      to="/oku/$"
                      params={{ _splat: paths[i] ?? "" }}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-md border px-3 py-2.5 text-sm transition-colors",
                        active
                          ? "border-primary/50 bg-card text-foreground"
                          : "border-transparent text-muted-foreground hover:bg-card hover:text-foreground",
                      )}
                    >
                      <span className={cn("font-mono text-xs", active ? "text-primary" : "text-verdigris")}>
                        {TIERS[i]?.code}
                      </span>
                      <span className="whitespace-nowrap lg:whitespace-normal">{TIERS[i]?.label}</span>
                      {isMonographFile(m[1]) && <FlaskConical className="ml-auto h-3.5 w-3.5 shrink-0 text-verdigris" />}
                    </Link>
                  </li>
                );
              })}
            </ol>
            <a
              href={`${GITHUB_URL}/blob/main/${path}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 hidden items-center gap-2 text-xs text-muted-foreground hover:text-foreground lg:flex"
            >
              <GithubIcon className="h-3.5 w-3.5" /> GitHub'da görüntüle
            </a>
          </aside>
        )}

        <article className={cn("min-w-0", dept ? "max-w-3xl" : "mx-auto max-w-3xl lg:col-span-2")}>
          <Markdown source={source} path={path} />

          {dept && (prev || next) && (
            <nav aria-label="Kademeler arası geçiş" className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
              {prev ? (
                <Link
                  to="/oku/$"
                  params={{ _splat: modulePath(faculty.slug, dept.slug, prev) }}
                  className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
                >
                  <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                    <ArrowLeft className="h-3.5 w-3.5" /> Önceki kademe
                  </span>
                  <span className="mt-2 block font-display text-lg leading-snug group-hover:text-primary">{prev[2]}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  to="/oku/$"
                  params={{ _splat: modulePath(faculty.slug, dept.slug, next) }}
                  className="group rounded-lg border border-border bg-card p-5 text-right transition-colors hover:border-primary/50"
                >
                  <span className="flex items-center justify-end gap-2 font-mono text-xs text-muted-foreground">
                    Sonraki kademe <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-2 block font-display text-lg leading-snug group-hover:text-primary">{next[2]}</span>
                </Link>
              )}
            </nav>
          )}
        </article>
      </div>
    </Container>
  );
}
