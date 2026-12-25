import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, FlaskConical } from "lucide-react";
import {
  GITHUB_URL, KINDS, TIERS, getDept, getFaculty, isMonographFile, modulePath,
} from "@/lib/catalog";
import { resolveLegacyPath } from "@/lib/legacy";
import { countDone, nextUnfinished, useProgress } from "@/lib/progress";
import { facultyAtlasQuery, facultyModulesQuery, facultyResearchQuery } from "@/lib/queries";
import { RESEARCH_REVIEWS_SINCE, RESEARCH_SINCE } from "@/data/catalog.generated";
import { GithubIcon } from "@/components/site/brand";
import { AtlasCard } from "@/components/site/atlas-card";
import { DeptImage } from "@/components/site/dept-image";
import { Container, Crumbs, RouteMessage } from "@/components/site/page";
import { ResearchList, ResearchPulseBars } from "@/components/site/research-list";

export const Route = createFileRoute("/fakulteler/$fakulte/$bolum")({
  loader: async ({ params, context }) => {
    const faculty = getFaculty(params.fakulte);
    const dept = faculty ? getDept(faculty, params.bolum) : undefined;
    if (!faculty || !dept) {
      const moved = await resolveLegacyPath(`${params.fakulte}/${params.bolum}`);
      const [fakulte, bolum] = moved?.split("/") ?? [];
      if (fakulte && bolum) throw redirect({ to: "/fakulteler/$fakulte/$bolum", params: { fakulte, bolum }, replace: true });
      throw notFound();
    }
    await Promise.all([
      context.queryClient.ensureQueryData(facultyModulesQuery(faculty.slug)),
      context.queryClient.ensureQueryData(facultyAtlasQuery(faculty.slug)),
      context.queryClient.ensureQueryData(facultyResearchQuery(faculty.slug)),
    ]);
    return { name: dept.name, faculty: faculty.title };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Bölüm bulunamadı — ZEHRA" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.name} — ZEHRA`;
    const description = `${loaderData.name} bölümünün 00–06 kademeli müfredatı: akademik hazırlıktan araştırma ve sertifikasyona yedi modül.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <RouteMessage title="Bölüm bulunamadı" text="Bu adreste bir bölüm yok. Fakülte listesinden devam edebilirsiniz." />
  ),
  errorComponent: () => (
    <RouteMessage title="Bölüm yüklenemedi" text="Bir şeyler ters gitti. Lütfen yeniden deneyin." />
  ),
  component: DeptPage,
});

function DeptPage() {
  const { fakulte, bolum } = Route.useParams();
  const { data: modules } = useSuspenseQuery(facultyModulesQuery(fakulte));
  const { data: atlas } = useSuspenseQuery(facultyAtlasQuery(fakulte));
  const { data: digest } = useSuspenseQuery(facultyResearchQuery(fakulte));
  const faculty = getFaculty(fakulte);
  const dept = faculty ? getDept(faculty, bolum) : undefined;
  if (!faculty || !dept) return null;

  const list = modules?.[dept.slug] ?? [];
  const index = faculty.depts.findIndex((d) => d.slug === dept.slug);
  const siblings = [faculty.depts[index - 1], faculty.depts[index + 1]].filter((d) => d !== undefined);
  const paths = list.map((m) => modulePath(faculty.slug, dept.slug, m));
  const progress = useProgress();
  const finished = countDone(progress, paths);
  const resume = finished > 0 ? nextUnfinished(progress, paths) : undefined;
  const start = resume ?? paths[0];
  const visuals = atlas?.[dept.slug] ?? [];
  const research = digest?.[dept.slug];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        {/* The cover, blurred far out of focus, tints each department's header differently. */}
        <DeptImage dept={dept} className="absolute inset-0 size-full scale-125 opacity-25 blur-3xl saturate-150" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/70 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <Container className="relative grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
          <div>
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
                { label: dept.name },
              ]}
            />
            <p className="eyebrow mt-8">{KINDS[faculty.kind].label}</p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-[1.05] sm:text-6xl">{dept.name}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Yedi kademede tam müfredat: terminoloji ve temel bilimlerden araştırma, lisansüstü ve
              sertifikasyona.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {start && (
                <Link
                  to="/oku/$"
                  params={{ _splat: start }}
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {resume ? "Kaldığın yerden devam et" : "Kademe 00'dan başla"} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link
                to="/oku/$"
                params={{ _splat: `${faculty.slug}/${dept.slug}/README.md` }}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm transition-colors hover:border-primary/50"
              >
                Bölüm rehberi
              </Link>
              <a
                href={`${GITHUB_URL}/tree/main/${faculty.slug}/${dept.slug}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-md px-4 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <GithubIcon /> Kaynak
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-card shadow-lift ring-1 ring-primary/15">
            <DeptImage dept={dept} priority className="h-full w-full" />
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Müfredat</p>
            <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Yedi kademe</h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {finished > 0 ? `${finished}/${list.length} tamamlandı` : `${list.length} modül`}
          </p>
        </div>
        {finished > 0 && (
          <div
            role="progressbar"
            aria-label="Bölüm ilerlemesi"
            aria-valuemin={0}
            aria-valuemax={list.length}
            aria-valuenow={finished}
            className="mt-6 h-1.5 overflow-hidden rounded-full bg-border"
          >
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(finished / Math.max(list.length, 1)) * 100}%` }} />
          </div>
        )}

        <ol className="mt-10 space-y-px overflow-hidden rounded-lg border border-border bg-border">
          {list.map((m, i) => {
            const tier = TIERS[i];
            const monograph = isMonographFile(m[1]);
            return (
              <li key={m[0]} className="bg-background">
                <Link
                  to="/oku/$"
                  params={{ _splat: modulePath(faculty.slug, dept.slug, m) }}
                  className="group grid gap-4 p-6 transition-colors hover:bg-card sm:grid-cols-[72px_1fr_auto] sm:items-center sm:p-7"
                >
                  <span className="font-display text-4xl font-medium text-primary/70 group-hover:text-primary">
                    {tier?.code ?? String(i).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      {tier?.label}
                      {monograph && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-verdigris/40 px-2 py-0.5 normal-case tracking-normal text-verdigris">
                          <FlaskConical className="h-3 w-3" /> Monograf
                        </span>
                      )}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-medium leading-snug group-hover:text-primary">{m[2]}</h3>
                  </div>
                  {progress.done[paths[i] ?? ""] !== undefined ? (
                    <span className="hidden items-center gap-1.5 font-mono text-xs text-primary sm:inline-flex">
                      <Check className="h-4 w-4" /> Tamamlandı
                    </span>
                  ) : (
                    <ArrowUpRight className="hidden h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary sm:block" />
                  )}
                </Link>
              </li>
            );
          })}
        </ol>

        {visuals.length > 0 && (
          <section className="mt-20" aria-labelledby="gorsel-atlas">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Görsel atlas</p>
                <h2 id="gorsel-atlas" className="mt-3 font-display text-3xl font-medium sm:text-4xl">Bu bölümün kavramları</h2>
                <p className="mt-3 max-w-2xl text-muted-foreground">
                  Derslerin içinde karşına çıkacak görseller ve kısa notlar. Bir karta dokunarak büyütebilirsin.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <Link to="/tekrar" search={{ fakulte: faculty.slug, bolum: dept.slug }} className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                  Kartlarla tekrar et <ArrowRight className="h-4 w-4" />
                </Link>
              <Link to="/atlas" search={{ fakulte: faculty.slug }} className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                Fakültenin atlası <ArrowRight className="h-4 w-4" />
              </Link>
              </div>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visuals.map((item, i) => (
                <li key={item.file}>
                  <AtlasCard item={item} tier={TIERS[i]?.code ?? ""} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {dept.dossier && (
          <section className="mt-20" aria-labelledby="kavram-dosyasi">
            <div className="grid gap-6 rounded-lg border border-border bg-card p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div>
                <p className="eyebrow">Kavram dosyası</p>
                <h2 id="kavram-dosyasi" className="mt-3 font-display text-2xl font-medium sm:text-3xl">
                  Bölümün çekirdek kavramları tek sayfada
                </h2>
                <p className="mt-3 max-w-2xl text-muted-foreground">
                  {visuals.length > 0 ? `${visuals.map((v) => v.title).join(", ")}: ` : ""}
                  her kavramın açıklaması, ana başlıkları, komşu kavramları ve kendini sınaman için çalışma soruları.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/oku/$"
                  params={{ _splat: `${faculty.slug}/${dept.slug}/KAVRAM_DOSYASI.md` }}
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Kavram dosyasını aç <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/sozluk"
                  className="inline-flex h-12 items-center gap-2 rounded-md border border-border px-5 text-sm transition-colors hover:border-primary/50"
                >
                  Kavram sözlüğü
                </Link>
              </div>
            </div>
          </section>
        )}

        {research && (
          <section className="mt-20" aria-labelledby="arastirma-gundemi">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Araştırma gündemi</p>
                <h2 id="arastirma-gundemi" className="mt-3 font-display text-3xl font-medium sm:text-4xl">Alanda şu an ne konuşuluyor?</h2>
                <p className="mt-3 max-w-2xl text-muted-foreground">
                  <strong className="font-medium text-foreground">{research.anchor}</strong> alanında {RESEARCH_SINCE}'den beri en çok
                  atıf alan çalışmalar. Derlemelerle başla, açık erişimli olanları tam metinden oku.
                </p>
              </div>
              <Link to="/arastirma" search={{ fakulte: faculty.slug, q: dept.name }} className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                Tüm liste <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
              <ResearchList works={research.works.slice(0, 5)} />
              <aside className="rounded-lg border border-border bg-card p-6 lg:self-start" aria-label="Araştırma nabzı">
                <p className="eyebrow">Araştırma nabzı</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Bölümün çekirdek kavramlarında dizinlenen yayın sayısı.
                </p>
                <ResearchPulseBars pulse={research.pulse} className="mt-6" />
              </aside>
            </div>
            {research.classics.length > 0 && (
              <div className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow">Kurucu çalışmalar</p>
                    <h3 className="mt-3 font-display text-2xl font-medium sm:text-3xl">Alan bu çalışmaların üzerinde duruyor.</h3>
                    <p className="mt-3 max-w-2xl text-muted-foreground">
                      {RESEARCH_SINCE} öncesinde yayımlanıp bugüne dek en çok atıf alan çalışmalar. Güncel bir makalenin
                      kaynakçasında büyük olasılıkla bunlardan birine rastlarsın.
                    </p>
                  </div>
                  <Link
                    to="/arastirma"
                    search={{ fakulte: faculty.slug, q: dept.name, donem: "kurucu" }}
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    Tüm kurucu çalışmalar <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <ResearchList works={research.classics.slice(0, 5)} className="mt-8 lg:max-w-[calc(100%_-_21rem)]" />
              </div>
            )}
            {research.reviews.length > 0 && (
              <div className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow">Açık erişimli derlemeler</p>
                    <h3 className="mt-3 font-display text-2xl font-medium sm:text-3xl">Okumaya buradan başla.</h3>
                    <p className="mt-3 max-w-2xl text-muted-foreground">
                      {RESEARCH_REVIEWS_SINCE}'ten beri yayımlanmış, tam metni herkese açık derleme makaleler. Bir derleme,
                      alanın haritasını tek okumada verir.
                    </p>
                  </div>
                  <Link
                    to="/arastirma"
                    search={{ fakulte: faculty.slug, q: dept.name, donem: "derleme" }}
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    Tüm derlemeler <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <ResearchList works={research.reviews.slice(0, 4)} className="mt-8 lg:max-w-[calc(100%_-_21rem)]" />
              </div>
            )}
          </section>
        )}

        {siblings.length > 0 && (
          <div className="mt-16">
            <p className="eyebrow">Aynı fakülteden</p>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2">
              {siblings.map((d) => (
                <li key={d.slug}>
                  <Link
                    to="/fakulteler/$fakulte/$bolum"
                    params={{ fakulte: faculty.slug, bolum: d.slug }}
                    className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
                  >
                    <span className="font-display text-lg font-medium group-hover:text-primary">{d.name}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </>
  );
}
