import { Suspense, useEffect, useMemo, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { ArrowRight, Check, ExternalLink, RotateCcw, X } from "lucide-react";
import { FACULTIES, type Faculty } from "@/data/catalog.generated";
import type { AtlasItem } from "@/lib/atlas";
import { formatNumber, getDept, getFaculty, lessonImageUrl } from "@/lib/catalog";
import { facultyAtlasQuery } from "@/lib/queries";
import {
  advanceQueue,
  daysUntil,
  nextDueAt,
  recordAnswer,
  resetCards,
  reviewStats,
  sessionCards,
  useReview,
} from "@/lib/review";
import { useUrlFilter } from "@/lib/static-site";
import { Container, PageHeader } from "@/components/site/page";
import { cn } from "@/lib/utils";
const TITLE = "Kavram Kartları — ZEHRA";
const DESCRIPTION =
  "Müfredatın kavramlarını aralıklı tekrarla pekiştir: tanımı hatırla, kartı çevir. Bildiğin kartlar seyrekleşir; bilemediklerin hemen geri gelir.";
export const Route = createFileRoute("/tekrar")({
  validateSearch: (search: Record<string, unknown>): { fakulte?: string; bolum?: string } => ({
    ...(typeof search["fakulte"] === "string" && search["fakulte"]
      ? { fakulte: search["fakulte"] }
      : {}),
    ...(typeof search["bolum"] === "string" && search["bolum"] ? { bolum: search["bolum"] } : {}),
  }),
  loaderDeps: ({ search }) => ({ fakulte: search.fakulte }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(
      facultyAtlasQuery(getFaculty(deps.fakulte ?? "")?.slug ?? FACULTIES[0]?.slug ?? ""),
    );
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
      Kartlar yüklenemedi. Lütfen sayfayı yenileyin.
    </Container>
  ),
  component: ReviewPage,
});
function ReviewPage() {
  const search = Route.useSearch();
  const faculty = getFaculty(useUrlFilter(search.fakulte) ?? "") ?? FACULTIES[0];
  const bolum = useUrlFilter(search.bolum);
  if (!faculty) return null;
  const dept = bolum ? getDept(faculty, bolum) : undefined;
  return (
    <>
      <PageHeader
        image="kademeler"
        eyebrow="Kavram kartları"
        title={
          <>
            Okuduğunu <span className="italic text-primary">kalıcı</span> kıl.
          </>
        }
        lead="Kavramı gör, tanımını kendi cümlenle kurmaya çalış, sonra kartı çevir. Bildiğin kartlar 1, 3, 7, 14 ve 30 gün arayla geri gelir; bilemediklerin aynı oturumda yeniden sorulur."
      />
      <Container className="py-12">
        <nav aria-label="Deste seçimi" className="flex flex-wrap gap-2">
          {FACULTIES.map((f) => (
            <Link
              key={f.slug}
              to="/tekrar"
              search={{ fakulte: f.slug }}
              replace
              aria-current={f.slug === faculty.slug && !dept ? "page" : undefined}
              className={cn(
                "inline-flex h-9 items-center rounded-full border px-3.5 text-sm transition-colors",
                f.slug === faculty.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {f.title.replace(/ Fakültesi$/, "")}
            </Link>
          ))}
        </nav>
        {dept && (
          <p className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            Yalnızca <span className="text-foreground">{dept.name}</span> kartları gösteriliyor.
            <Link
              to="/tekrar"
              search={{ fakulte: faculty.slug }}
              replace
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Tüm fakülte destesi
            </Link>
          </p>
        )}
        <Suspense fallback={<p className="py-20 text-center text-muted-foreground">Yükleniyor…</p>}>
          <Deck
            key={`${faculty.slug}/${dept?.slug ?? ""}`}
            faculty={faculty}
            deptSlug={dept?.slug}
          />
        </Suspense>
      </Container>
    </>
  );
}
type Card = AtlasItem & { deptName: string; deptSlug: string };
function Deck({ faculty, deptSlug }: { faculty: Faculty; deptSlug: string | undefined }) {
  const hydrated = useHydrated();
  const review = useReview();
  const { data: atlas } = useSuspenseQuery(facultyAtlasQuery(faculty.slug));
  const cards = useMemo(() => {
    const seen = new Map<string, Card>();
    for (const dept of faculty.depts) {
      if (deptSlug && dept.slug !== deptSlug) continue;
      for (const item of atlas?.[dept.slug] ?? [])
        if (item.summary && !seen.has(item.file))
          seen.set(item.file, { ...item, deptName: dept.name, deptSlug: dept.slug });
    }
    return seen;
  }, [atlas, faculty, deptSlug]);
  const ids = useMemo(() => [...cards.keys()], [cards]);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [tally, setTally] = useState({ known: 0, unknown: 0, total: 0 });
  const [finished, setFinished] = useState(false);
  const now = Date.now();
  const stats = reviewStats(ids, review, now);
  const ready = sessionCards(ids, review, now).length;
  const current = queue?.[0] ? cards.get(queue[0]) : undefined;
  function start() {
    const next = sessionCards(ids, review, Date.now());
    setQueue(next);
    setRevealed(false);
    setFinished(false);
    setTally({ known: 0, unknown: 0, total: next.length });
  }
  function answer(known: boolean) {
    if (!queue || !current) return;
    recordAnswer(current.file, known);
    const next = advanceQueue(queue, known);
    setTally((t) => ({
      ...t,
      known: t.known + (known ? 1 : 0),
      unknown: t.unknown + (known ? 0 : 1),
    }));
    setRevealed(false);
    if (!next.length) {
      setQueue(null);
      setFinished(true);
    } else setQueue(next);
  }
  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        e.target instanceof HTMLElement &&
        e.target.closest("input, textarea, select, button, a, [contenteditable]")
      )
        return;
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && (e.key === "1" || e.key === "2")) {
        e.preventDefault();
        answer(e.key === "2");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  if (!ids.length)
    return (
      <p className="py-20 text-center text-muted-foreground">
        Bu deste için henüz kavram kartı yok. Başka bir deste seçin.
      </p>
    );
  const figures = [
    { label: "Yeni kart", value: stats.fresh },
    { label: "Tekrar zamanı gelen", value: stats.due },
    { label: "Günü bekleyen", value: stats.waiting },
    { label: "Pekişen", value: stats.mastered },
  ];
  const nextDue = nextDueAt(ids, review, now);
  return (
    <div className="mt-8">
      <h2 className="font-display text-3xl font-medium">
        {deptSlug ? cards.values().next().value?.deptName : faculty.title}
      </h2>
      <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {formatNumber(ids.length)} kart
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className="bg-background p-5">
            <dd className="font-display text-3xl font-medium sm:text-4xl">
              {hydrated ? formatNumber(f.value) : "–"}
            </dd>
            <dt className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {f.label}
            </dt>
          </div>
        ))}
      </dl>
      {current && queue ? (
        <section aria-label="Kart" className="mx-auto mt-10 max-w-3xl">
          <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span>
              {Math.min(tally.known + 1, tally.total)} / {tally.total}
            </span>
            <span>{current.deptName}</span>
          </div>
          <div
            role="progressbar"
            aria-label="Oturum ilerlemesi"
            aria-valuemin={0}
            aria-valuemax={tally.total}
            aria-valuenow={tally.known}
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${(tally.known / Math.max(tally.total, 1)) * 100}%` }}
            />
          </div>
          <article className="mt-5 overflow-hidden rounded-lg border border-border bg-card">
            <div className="bg-ink">
              <img
                key={current.file}
                src={lessonImageUrl(current.file)}
                alt=""
                width={current.width}
                height={current.height}
                className="mx-auto max-h-72 w-auto max-w-full object-contain sm:max-h-80"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-3xl font-medium leading-tight sm:text-4xl">
                {current.title}
              </h3>
              {revealed ? (
                <div aria-live="polite">
                  <p className="mt-4 text-base leading-relaxed text-foreground/85">
                    {current.summary}
                  </p>
                  <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <a
                      href={current.page}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary hover:underline"
                    >
                      Vikipedi'de oku <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      to="/fakulteler/$fakulte/$bolum"
                      params={{ fakulte: faculty.slug, bolum: current.deptSlug }}
                      className="inline-flex items-center gap-1.5 text-primary hover:underline"
                    >
                      {current.deptName} bölümüne git <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Görsel: {current.artist} · {current.license} · Wikimedia Commons
                  </p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => answer(false)}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border bg-background px-5 text-sm hover:border-primary/50"
                    >
                      <X className="h-4 w-4 text-destructive" /> Bilemedim{" "}
                      <kbd className="font-mono text-xs">1</kbd>
                    </button>
                    <button
                      type="button"
                      onClick={() => answer(true)}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      <Check className="h-4 w-4" /> Bildim{" "}
                      <kbd className="font-mono text-xs">2</kbd>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="mt-4 text-muted-foreground">
                    Bu kavramı kendi cümlenle tanımla, sonra kartı çevir.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
                  >
                    Tanımı göster <kbd className="font-mono text-xs">Boşluk</kbd>
                  </button>
                </>
              )}
            </div>
          </article>
          <button
            type="button"
            onClick={() => setQueue(null)}
            className="mt-4 text-sm text-muted-foreground hover:text-foreground"
          >
            Oturumu bitir
          </button>
        </section>
      ) : (
        <section
          aria-live="polite"
          className="mt-10 rounded-lg border border-border bg-card p-6 sm:p-10"
        >
          {finished && (
            <>
              <p className="eyebrow">Oturum bitti</p>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                {tally.total} kartı tamamladın
                {tally.unknown
                  ? `; ${tally.unknown} kez “bilemedim” dedin ve o kartları yeniden gördün`
                  : ", hepsini ilk seferde bildin"}
                .
              </p>
            </>
          )}
          <h3
            className={cn(
              "max-w-2xl font-display text-2xl font-medium leading-tight sm:text-3xl",
              finished && "mt-6",
            )}
          >
            {!hydrated
              ? "Desten hazırlanıyor…"
              : ready
                ? `Sırada ${ready} kart var.`
                : "Bugünlük bu destede sorulacak kart kalmadı."}
          </h3>
          {hydrated && !ready && nextDue !== undefined && (
            <p className="mt-3 text-muted-foreground">
              Sıradaki tekrar {daysUntil(nextDue, now)} gün sonra. Başka bir deste deneyebilirsin.
            </p>
          )}
          {hydrated && ready > 0 && (
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Bir oturumda en çok 10 kart: önce tekrar zamanı gelenler, sonra yeni kavramlar. Bir
              kart 5 kez üst üste bilindiğinde pekişmiş sayılır.
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {hydrated && ready > 0 && (
              <button
                type="button"
                onClick={start}
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                {finished ? "Yeni oturum başlat" : "Oturumu başlat"}{" "}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <Link
              to="/sozluk"
              className="inline-flex h-12 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm hover:border-primary/50"
            >
              Kavram sözlüğüne göz at
            </Link>
            {hydrated && stats.fresh < ids.length && (
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm("Bu destedeki yanıtlar silinsin ve kartlar baştan başlasın mı?")
                  ) {
                    resetCards(ids);
                    setFinished(false);
                  }
                }}
                className="inline-flex h-12 items-center gap-2 px-3 text-sm text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-4 w-4" /> Desteyi sıfırla
              </button>
            )}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Yanıtların yalnızca bu cihazda saklanır. Okuma ilerlemesi yedeğine dahil değildir.
          </p>
        </section>
      )}
    </div>
  );
}
