import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Compass } from "lucide-react";
import { LEARNING_ROUTES } from "@/data/content";
import { getDept, getFaculty } from "@/lib/catalog";
import { routeProgress } from "@/lib/desk";
import { useProgress } from "@/lib/progress";
import { useUrlFilter } from "@/lib/static-site";
import { Container, PageHeader } from "@/components/site/page";
import { DeptImage } from "@/components/site/dept-image";
import { Visual } from "@/components/site/visual";
import { routeVisualName } from "@/lib/visuals";

const TITLE = "Rehberli öğrenme rotaları — ZEHRA";
const DESCRIPTION = "Altı disiplinlerarası öğrenme rotası: hedefini seç, bölüm duraklarını sırayla keşfet ve somut bir sentez projesi hazırla.";
const PROJECTS = [
  "Bir veri kümesi üzerinde tahmin modeli kur; hata analizi, hesaplama maliyeti ve etik sınırlamaları aynı raporda tartış.",
  "Bir uydu alt sistemi için enerji bütçesi oluştur; kontrol gereksinimlerini ve malzeme seçimindeki ödünleşimleri gerekçelendir.",
  "Tamamen yerel bir laboratuvarın tehdit modelini çıkar; savunma kontrollerini, ölçüm planını ve hukuki sınırları belgele.",
  "Açık bir biyolojik veri kümesini analiz et; tekrar üretilebilir iş akışı kur ve klinik çıkarımın sınırlarını belirt.",
  "Bir kurucu fikri için birim ekonomi ve nakit akışı modeli kur; müşteri hipotezlerini doğrulama deneyleriyle eşleştir.",
  "Bir kamusal mekânın tasarımını tarih, erişilebilirlik ve kaynak kullanımı açısından karşılaştırmalı bir dosyada değerlendir.",
];

export const Route = createFileRoute("/rotalar")({
  validateSearch: (s: Record<string, unknown>): { rota?: string } => {
    const value = s["rota"];
    return typeof value === "string" || typeof value === "number" ? { rota: String(value) } : {};
  },
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: RoutesPage,
});

function RoutesPage() {
  const raw = useUrlFilter(Route.useSearch().rota);
  const selected = LEARNING_ROUTES.findIndex((_, i) => String(i + 1) === raw);
  const active = selected >= 0 ? selected : 0;
  const route = LEARNING_ROUTES[active];
  const progress = useProgress();
  if (!route) return null;
  const travelled = routeProgress(route.stops, progress);
  const doneAt = new Map(travelled.stops.map((s) => [`${s.faculty.slug}/${s.dept.slug}`, s]));
  return (
    <>
      <PageHeader image="rotalar" eyebrow="Disiplinlerarası atölye" title={<>Bilgiyi biriktirme.<br /><span className="italic text-primary">Bir rotaya dönüştür.</span></>} lead="Hedefini seç. Temelden uzmanlığa farklı bölümleri birbirine bağla; öğrendiklerini tek bir somut projede buluştur." />
      <Container className="grid gap-10 py-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:py-16">
        <nav aria-label="Öğrenme rotası seç" className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-5">Altı sentez yolu</p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {LEARNING_ROUTES.map((r, i) => <li key={r.title}><Link to="/rotalar" search={{ rota: String(i + 1) }} aria-current={active === i ? "page" : undefined} className={`flex min-h-16 items-center gap-3 rounded-lg border p-3 text-sm transition-colors ${active === i ? "border-primary/50 bg-card text-foreground" : "border-border text-muted-foreground hover:bg-card"}`}><Visual name={routeVisualName(i)} className="h-11 w-16 shrink-0 rounded" /><span className="font-mono text-primary">0{i + 1}</span><span>{r.title}</span></Link></li>)}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Seçimin sayfanın adresinde tutulur; adresi kopyalayarak aynı rotayı paylaşabilirsin.</p>
        </nav>
        <div className="min-w-0">
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-lg border border-border sm:aspect-[21/9]"><Visual key={active} name={routeVisualName(active)} className="size-full" /><div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent" aria-hidden="true" /></div>
          <div className="flex items-center gap-3 text-primary"><Compass className="h-5 w-5" /><p className="eyebrow">Rota 0{active + 1} · {route.stops.length} durak</p></div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">{route.title}</h2>
          <p className="mt-3 text-muted-foreground">{route.profile}</p>
          {travelled.done > 0 && (
            <div className="mt-6">
              <p className="font-mono text-xs text-muted-foreground">Bu rotada {travelled.done}/{travelled.total} ders tamamladın</p>
              <div role="progressbar" aria-label="Rota ilerlemesi" aria-valuemin={0} aria-valuemax={travelled.total} aria-valuenow={travelled.done} className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(travelled.done / Math.max(travelled.total, 1)) * 100}%` }} />
              </div>
            </div>
          )}
          <div className="mt-7 rounded-lg border border-border bg-card p-5">
            <h3 className="text-sm font-medium">Nasıl çalışmalı?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Durakları sırayla izle. Her bölümde önce 00 hazırlık ve 01 temel derslerini oku; sonra 02 alan dersindeki uygulamayı çöz. 03–06 kademelerini projenin ihtiyaçlarına göre derinleştir. Bu önerilen bir çalışma yolu; diploma veya sabit süreli eğitim programı değildir.</p>
          </div>
          <ol className="mt-8 space-y-3">
            {route.stops.map((s, i) => {
              const f = getFaculty(s.faculty);
              const d = f ? getDept(f, s.dept) : undefined;
              if (!f || !d) return null;
              return <li key={`${s.faculty}/${s.dept}`} className="group rounded-lg border border-border transition-colors hover:border-primary/40"><Link to="/fakulteler/$fakulte/$bolum" params={{ fakulte: f.slug, bolum: d.slug }} className="flex items-center gap-4 p-5"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-card font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span><DeptImage dept={d} className="hidden h-14 w-20 shrink-0 rounded sm:block" /><div className="min-w-0 flex-1"><h3 className="font-display text-xl group-hover:text-primary">{d.name}</h3><p className="mt-1 text-xs text-muted-foreground">{f.title} · {d.modules} ders modülü</p></div>{(doneAt.get(`${f.slug}/${d.slug}`)?.done ?? 0) > 0 && <span className="shrink-0 font-mono text-xs text-primary">{doneAt.get(`${f.slug}/${d.slug}`)?.done}/{doneAt.get(`${f.slug}/${d.slug}`)?.total}</span>}<ArrowRight className="h-4 w-4 shrink-0 text-primary" /></Link></li>;
            })}
          </ol>
          <div className="mt-8 rounded-lg border border-verdigris/30 bg-verdigris/5 p-6">
            <p className="eyebrow text-verdigris">Sentez projesi</p>
            <h3 className="mt-3 font-display text-2xl">Rotanın sonunda ne üreteceksin?</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{PROJECTS[active]}</p>
            <ul className="mt-5 space-y-2 text-sm">{["Varsayımlarını ve kaynaklarını açıkça belirt.", "Sonucunu tekrar üretilebilir bir örnekle göster.", "En az iki disiplin arasındaki bağlantıyı açıkla."].map((item) => <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-verdigris" />{item}</li>)}</ul>
          </div>
        </div>
      </Container>
    </>
  );
}