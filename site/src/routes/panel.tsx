import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getProfile } from "@/lib/profile.functions";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { ArrowRight, CloudCheck, CloudOff, Flame, Layers, LayoutDashboard, LoaderCircle, LogOut, MessagesSquare, Target } from "lucide-react";
import { AccountAvatar } from "@/components/site/account-avatar";
import { AccountData } from "@/components/site/account-data";
import { BadgeGrid } from "@/components/site/badge-grid";
import { ProfileEditor } from "@/components/site/profile-editor";
import { GoogleButton } from "@/components/site/google-button";
import { Container, PageHeader } from "@/components/site/page";
import { useSyncStatus, type SyncStatus } from "@/lib/account-sync";
import { signOut, useAuth } from "@/lib/auth";
import { formatNumber } from "@/lib/catalog";
import { deptProgress, doneThisWeek, studyStreak } from "@/lib/desk";
import { studyBadges } from "@/lib/badges";
import { useProgress } from "@/lib/progress";
import { useReview } from "@/lib/review";

const TITLE = "Panelim — ZEHRA";
const DESCRIPTION = "Google hesabınla giriş yap: tamamladığın dersler, notların, hedefin ve kavram kartların hesabında saklansın, her cihazında açılsın.";

export const Route = createFileRoute("/panel")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PanelPage,
});

function syncLine(status: SyncStatus): string {
  if (status.phase === "loading") return "Hesabındaki ilerleme yükleniyor…";
  if (status.phase === "saving") return "Değişiklikler hesabına kaydediliyor…";
  if (status.phase === "error") return "Hesabınla eşitlenemedi. Sayfayı yenileyip yeniden dene; bu cihazdaki ilerlemen duruyor.";
  if (status.phase === "saved") {
    return status.at
      ? `İlerlemen hesabında saklanıyor. Son kayıt: ${new Date(status.at).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}`
      : "İlerlemen hesabında saklanıyor.";
  }
  return "";
}

function PanelPage() {
  const hydrated = useHydrated();
  const { user, ready } = useAuth();
  const status = useSyncStatus();
  const queryClient = useQueryClient();
  const fetchProfile = useServerFn(getProfile);
  const profile = useQuery({ queryKey: ["profile", user?.id], queryFn: () => fetchProfile(), enabled: !!user, retry: false });
  const accountName = profile.data?.displayName || user?.name;
  const progress = useProgress();
  const review = useReview();

  const now = hydrated ? Date.now() : 0;
  const depts = deptProgress(progress);
  const active = depts.filter((d) => d.done < d.total).slice(0, 4);
  const finished = depts.reduce((n, d) => n + d.done, 0);
  const cards = Object.keys(review).length;
  const cardsDue = Object.values(review).filter((c) => c.due <= now).length;
  const weekDone = hydrated ? doneThisWeek(progress, now) : 0;
  const stats = [
    { value: finished, label: "Tamamlanan ders" },
    { value: depts.length, label: "Başlanan bölüm" },
    { value: hydrated ? studyStreak(progress, now) : 0, label: "Günlük seri" },
    { value: cards, label: "Yanıtlanan kart" },
  ];
  const links = [
    { to: "/masam", icon: LayoutDashboard, title: "Çalışma masam", text: "Takvim, notlar, kaydettiklerin ve bölüm bölüm ilerlemen." },
    { to: "/tekrar", icon: Layers, title: "Kavram kartları", text: cardsDue ? `${formatNumber(cardsDue)} kartın tekrar zamanı geldi.` : "Kavramları aralıklı tekrarla pekiştir." },
    { to: "/yardimci", icon: MessagesSquare, title: "Yardımcı", text: "Sohbetin hesabında saklanır; kaldığın yerden sürdür." },
  ] as const;

  return (
    <>
      <PageHeader
        eyebrow="Hesabım"
        title={
          <>
            Kullanıcı <span className="italic text-primary">panelim</span>
          </>
        }
        lead="Giriş yaptığında ilerlemen, notların, hedefin ve kavram kartların hesabında saklanır; hangi cihazdan açarsan aç kaldığın yerden sürer."
      />

      <Container className="py-12 lg:py-16">
        {!ready ? (
          <p className="text-muted-foreground" role="status">
            Hesabın denetleniyor…
          </p>
        ) : !user ? (
          <div className="rounded-lg border border-border bg-card p-8 sm:p-12">
            <p className="eyebrow">Giriş yap</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium leading-tight sm:text-4xl">Google hesabınla panelini aç.</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Bu cihazda şimdiye kadar biriktirdiğin ilerleme, giriş yaptığında hesabına eklenir. Giriş yapmadan da siteyi kullanmayı
              sürdürebilirsin; o zaman ilerlemen yalnızca bu cihazda kalır.
            </p>
            <GoogleButton returnTo="/panel" className="mt-8" />
          </div>
        ) : (
          <div className="space-y-12">
            <section aria-labelledby="hesap" className="grid gap-6 rounded-lg border border-border bg-card p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                <AccountAvatar user={user} className="size-16" />
                <div className="min-w-0">
                  <h2 id="hesap" className="truncate font-display text-2xl font-medium sm:text-3xl">
                    {accountName}
                  </h2>
                  {user.email && user.email !== user.name && <p className="truncate text-sm text-muted-foreground">{user.email}</p>}
                  <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground" role="status">
                    {status.phase === "error" ? (
                      <CloudOff className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                    ) : status.phase === "saved" ? (
                      <CloudCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    ) : (
                      <LoaderCircle className="mt-0.5 size-4 shrink-0 animate-spin" aria-hidden="true" />
                    )}
                    <span>{syncLine(status)}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void (async () => { await queryClient.cancelQueries(); queryClient.clear(); await signOut(); })()}
                className="inline-flex h-11 items-center gap-2 justify-self-start rounded-md border border-border bg-background px-5 text-sm transition-colors hover:border-primary/50"
              >
                <LogOut className="size-4" aria-hidden="true" /> Çıkış yap
              </button>
            </section>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-background p-6">
                  <dd className="flex items-center gap-2 font-display text-4xl font-medium sm:text-5xl">
                    {formatNumber(s.value)}
                    {s.label === "Günlük seri" && s.value > 0 && <Flame className="size-6 text-primary" aria-hidden="true" />}
                  </dd>
                  <dt className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>

            {progress.last ? (
              <section aria-labelledby="devam">
                <h2 id="devam" className="eyebrow">
                  Kaldığın yer
                </h2>
                <Link
                  to="/oku/$"
                  params={{ _splat: progress.last.path }}
                  className="group mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-lg border border-primary/40 bg-card p-6 transition-colors hover:border-primary"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-display text-2xl group-hover:text-primary">{progress.last.title}</span>
                    <span className="mt-1 block truncate text-sm text-muted-foreground">{progress.last.context}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                </Link>
              </section>
            ) : (
              <section className="rounded-lg border border-border bg-card p-6 sm:p-8">
                <h2 className="font-display text-2xl font-medium">Henüz bir derse başlamadın</h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Bir bölüm seç; okuduğun ve bitirdiğin dersler burada ve hesabında görünür.</p>
                <Link
                  to="/bolumler"
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Bir bölüm seç <ArrowRight className="size-4" />
                </Link>
              </section>
            )}

            {progress.goal > 0 && (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Target className="size-4 shrink-0 text-primary" aria-hidden="true" />
                Haftalık hedef: {weekDone} / {progress.goal} ders
              </p>
            )}

            {active.length > 0 && (
              <section aria-labelledby="suren">
                <h2 id="suren" className="font-display text-3xl font-medium">
                  Devam eden bölümler
                </h2>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {active.map((d) => (
                    <li key={`${d.faculty.slug}/${d.dept.slug}`}>
                      <Link
                        to="/fakulteler/$fakulte/$bolum"
                        params={{ fakulte: d.faculty.slug, bolum: d.dept.slug }}
                        className="group block rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
                      >
                        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                          <span className="truncate font-display text-xl group-hover:text-primary">{d.dept.name}</span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {d.done}/{d.total}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm text-muted-foreground">{d.faculty.title}</p>
                        <div
                          role="progressbar"
                          aria-label={`${d.dept.name} ilerlemesi`}
                          aria-valuemin={0}
                          aria-valuemax={d.total}
                          aria-valuenow={d.done}
                          className="mt-4 h-1.5 overflow-hidden rounded-full bg-border"
                        >
                          <div className="h-full rounded-full bg-primary" style={{ width: `${(d.done / Math.max(d.total, 1)) * 100}%` }} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <BadgeGrid badges={studyBadges(progress, review)} />

            <ProfileEditor userId={user.id} />

            <section aria-labelledby="araclar">
              <h2 id="araclar" className="font-display text-3xl font-medium">
                Araçların
              </h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {links.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="group block h-full rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50">
                      <item.icon className="size-5 text-primary" aria-hidden="true" />
                      <span className="mt-3 block font-display text-xl group-hover:text-primary">{item.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{item.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <AccountData />
          </div>
        )}
      </Container>
    </>
  );
}
