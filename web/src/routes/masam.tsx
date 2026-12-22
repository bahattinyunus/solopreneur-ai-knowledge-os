import { useRef, useState } from "react";
import { createFileRoute, Link, useHydrated, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Bookmark, Check, Download, Flame, Shuffle, Trash2, Upload, X } from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ALL_DEPTS, STATS, formatNumber } from "@/lib/catalog";
import { deptProgress, facultyProgress, recentlyFinished, studyStreak } from "@/lib/desk";
import { clearProgress, currentBackup, restoreBackup, toggleLessonSaved, useProgress } from "@/lib/progress";
import { Container, PageHeader } from "@/components/site/page";

const TITLE = "Çalışma masam — UAOS";
const DESCRIPTION =
  "Tamamladığın dersler, devam eden bölümler ve kaydettiğin dersler tek sayfada. İlerlemen yalnızca kendi cihazında saklanır; yedeğini alıp başka cihaza taşıyabilirsin.";

export const Route = createFileRoute("/masam")({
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
  component: DeskPage,
});

function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-1.5 overflow-hidden rounded-full bg-border"
    >
      <div className="h-full rounded-full bg-primary" style={{ width: `${(value / Math.max(max, 1)) * 100}%` }} />
    </div>
  );
}

function formatDay(at: number): string {
  return new Date(at).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
}

function DeskPage() {
  const hydrated = useHydrated();
  const progress = useProgress();
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const depts = deptProgress(progress);
  const faculties = facultyProgress(depts);
  const finishedCount = depts.reduce((n, d) => n + d.done, 0);
  const completedDepts = depts.filter((d) => d.done >= d.total).length;
  const active = depts.filter((d) => d.done < d.total);
  const complete = depts.filter((d) => d.done >= d.total);
  const saved = Object.entries(progress.saved).sort((a, b) => b[1].at - a[1].at);
  const recent = recentlyFinished(progress, 8);
  const streak = hydrated ? studyStreak(progress, Date.now()) : 0;
  const isEmpty = finishedCount === 0 && saved.length === 0 && !progress.last;

  const openRandomDept = () => {
    const pick = ALL_DEPTS[Math.floor(Math.random() * ALL_DEPTS.length)];
    if (!pick) return;
    void navigate({ to: "/fakulteler/$fakulte/$bolum", params: { fakulte: pick.faculty.slug, bolum: pick.dept.slug } });
  };

  const downloadBackup = () => {
    const url = URL.createObjectURL(new Blob([currentBackup()], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `uaos-ilerleme-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setNotice({ tone: "ok", text: "Yedek dosyası indirildi." });
  };

  const loadBackup = async (file: File | undefined) => {
    if (!file) return;
    try {
      const ok = restoreBackup(await file.text());
      setNotice(
        ok
          ? { tone: "ok", text: "Yedek yüklendi; bu cihazdaki ilerlemenle birleştirildi." }
          : { tone: "error", text: "Bu dosya bir UAOS yedeği değil. Buradan indirdiğin .json dosyasını seç." },
      );
    } catch {
      setNotice({ tone: "error", text: "Dosya okunamadı. Yeniden dene." });
    }
    if (fileInput.current) fileInput.current.value = "";
  };

  const stats = [
    { value: finishedCount, label: "Tamamlanan ders" },
    { value: depts.length, label: "Başlanan bölüm" },
    { value: completedDepts, label: "Bitirilen bölüm" },
    { value: streak, label: "Günlük seri" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Kişisel pano"
        title={
          <>
            Çalışma <span className="italic text-primary">masam</span>
          </>
        }
        lead="Nerede kaldığın, neleri bitirdiğin ve sonraya ayırdıkların. Hesap yok: her şey yalnızca bu cihazda durur."
      />

      <Container className="py-12 lg:py-16">
        {!hydrated ? (
          <p className="text-muted-foreground" role="status">
            İlerlemen yükleniyor…
          </p>
        ) : isEmpty ? (
          <div className="rounded-lg border border-border bg-card p-8 sm:p-12">
            <p className="eyebrow">Henüz boş</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium leading-tight sm:text-4xl">
              İlk dersini bitirdiğinde masan dolmaya başlar.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Bir dersin sonunda “Tamamlandı olarak işaretle”ye bas ya da dersi “Kaydet” ile sonraya ayır. {" "}
              {formatNumber(STATS.departments)} bölüm ve alan arasından birini seç, ya da şansına bırak.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/bolumler"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Bir bölüm seç <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={openRandomDept}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm transition-colors hover:border-primary/50"
              >
                <Shuffle className="h-4 w-4 text-primary" /> Rastgele bir bölüm aç
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-16">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-background p-6">
                  <dd className="flex items-center gap-2 font-display text-4xl font-medium sm:text-5xl">
                    {formatNumber(s.value)}
                    {s.label === "Günlük seri" && s.value > 0 && <Flame className="h-6 w-6 text-primary" aria-hidden="true" />}
                  </dd>
                  <dt className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>

            {progress.last && (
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
                  <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                </Link>
              </section>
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
                        <div className="mt-4">
                          <Bar value={d.done} max={d.total} label={`${d.dept.name} ilerlemesi`} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {complete.length > 0 && (
              <section aria-labelledby="biten">
                <h2 id="biten" className="font-display text-3xl font-medium">
                  Bitirdiğin bölümler
                </h2>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {complete.map((d) => (
                    <li key={`${d.faculty.slug}/${d.dept.slug}`}>
                      <Link
                        to="/fakulteler/$fakulte/$bolum"
                        params={{ fakulte: d.faculty.slug, bolum: d.dept.slug }}
                        className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-sm text-primary transition-colors hover:bg-card"
                      >
                        <Check className="h-4 w-4" /> {d.dept.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="kayitli">
              <h2 id="kayitli" className="font-display text-3xl font-medium">
                Kaydettiklerin
              </h2>
              {saved.length === 0 ? (
                <p className="mt-4 max-w-2xl text-muted-foreground">
                  Sonra okumak istediğin bir dersi, ders sayfasının üstündeki “Kaydet” düğmesiyle buraya ekleyebilirsin.
                </p>
              ) : (
                <ul className="mt-6 space-y-px overflow-hidden rounded-lg border border-border bg-border">
                  {saved.map(([path, lesson]) => (
                    <li key={path} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 bg-background">
                      <Link to="/oku/$" params={{ _splat: path }} className="group min-w-0 p-5 transition-colors hover:bg-card">
                        <span className="flex items-center gap-2">
                          <Bookmark className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span className="truncate font-display text-lg group-hover:text-primary">{lesson.title}</span>
                        </span>
                        <span className="mt-1 block truncate pl-6 text-sm text-muted-foreground">{lesson.context}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleLessonSaved(path, lesson)}
                        aria-label={`${lesson.title} dersini kaydedilenlerden çıkar`}
                        className="mr-3 flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {(recent.length > 0 || faculties.length > 0) && (
              <div className="grid gap-12 lg:grid-cols-2">
                {recent.length > 0 && (
                  <section aria-labelledby="son">
                    <h2 id="son" className="font-display text-3xl font-medium">
                      Son tamamladıkların
                    </h2>
                    <ol className="mt-6 space-y-1">
                      {recent.map((r) => (
                        <li key={r.path}>
                          <Link
                            to="/oku/$"
                            params={{ _splat: r.path }}
                            className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-4 rounded-md px-3 py-3 transition-colors hover:bg-card"
                          >
                            <span className="font-mono text-xs text-primary">{r.tier?.code ?? "··"}</span>
                            <span className="min-w-0">
                              <span className="block truncate group-hover:text-primary">{r.dept.name}</span>
                              <span className="block truncate text-sm text-muted-foreground">{r.tier?.label ?? "Ders"}</span>
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">{formatDay(r.at)}</span>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
                {faculties.length > 0 && (
                  <section aria-labelledby="dagilim">
                    <h2 id="dagilim" className="font-display text-3xl font-medium">
                      Fakültelere dağılım
                    </h2>
                    <ul className="mt-6 space-y-5">
                      {faculties.map((f) => (
                        <li key={f.faculty.slug}>
                          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                            <Link
                              to="/fakulteler/$fakulte"
                              params={{ fakulte: f.faculty.slug }}
                              className="truncate hover:text-primary"
                            >
                              {f.faculty.title}
                            </Link>
                            <span className="font-mono text-xs text-muted-foreground">
                              {formatNumber(f.done)}/{formatNumber(f.total)}
                            </span>
                          </div>
                          <div className="mt-2">
                            <Bar value={f.done} max={f.total} label={`${f.faculty.title} ilerlemesi`} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}
          </div>
        )}

        {hydrated && (
          <section aria-labelledby="yedek" className="mt-16 rounded-lg border border-border bg-card p-6 sm:p-8">
            <h2 id="yedek" className="font-display text-2xl font-medium">
              Yedekle ve taşı
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              İlerlemen bu tarayıcıda saklanır; tarayıcı verilerini silersen kaybolur. Bir yedek dosyası indir, başka bir
              cihazda ya da tarayıcıda “Yedek yükle” ile geri getir. Yüklenen yedek mevcut ilerlemenle birleştirilir.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={downloadBackup}
                disabled={isEmpty}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Download className="h-4 w-4" /> Yedek indir
              </button>
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm transition-colors hover:border-primary/50"
              >
                <Upload className="h-4 w-4 text-primary" /> Yedek yükle
              </button>
              <input
                ref={fileInput}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                aria-label="Yedek dosyası seç"
                tabIndex={-1}
                onChange={(e) => void loadBackup(e.target.files?.[0])}
              />
              {!isEmpty && (
                <AlertDialog>
                  <AlertDialogTrigger className="inline-flex h-11 items-center gap-2 rounded-md px-4 text-sm text-muted-foreground transition-colors hover:text-destructive">
                    <Trash2 className="h-4 w-4" /> İlerlemeyi sıfırla
                  </AlertDialogTrigger>
                  <AlertDialogContent className="border-border bg-popover">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="font-display text-2xl font-medium">İlerleme silinsin mi?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Tamamladığın dersler, kaydettiklerin ve kaldığın yer bu cihazdan kalıcı olarak silinir. Yedeğin yoksa
                        geri getiremezsin.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Vazgeç</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => {
                          clearProgress();
                          setNotice({ tone: "ok", text: "İlerleme bu cihazdan silindi." });
                        }}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Evet, sil
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
            <p role="status" aria-live="polite" className={notice?.tone === "error" ? "mt-4 text-sm text-destructive" : "mt-4 text-sm text-primary"}>
              {notice?.text}
            </p>
          </section>
        )}
      </Container>
    </>
  );
}
