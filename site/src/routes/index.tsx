import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  ATLAS_HIGHLIGHTS, ATLAS_TOTAL, FACULTIES, MONOGRAPHS, RESEARCH_DEPTS, RESEARCH_HIGHLIGHTS, RESEARCH_SINCE, RESEARCH_TOTAL,
} from "@/data/catalog.generated";
import { BIBTEX, DATASETS, FAQ, LEARNING_ROUTES, MENTAL_MODELS, QUOTES } from "@/data/content";
import { GITHUB_URL, KIND_ORDER, KINDS, STATS, TIERS, formatNumber, kindCount, lessonImageUrl } from "@/lib/catalog";
import { routeVisualName } from "@/lib/visuals";
import { GithubIcon } from "@/components/site/brand";
import { FacultyCard } from "@/components/site/faculty-card";
import { Visual } from "@/components/site/visual";
import { ContinueReading } from "@/components/site/continue-reading";
import { DeptOfTheDay } from "@/components/site/dept-of-the-day";
import { Container, SectionHeading } from "@/components/site/page";
import { useSearch } from "@/components/site/search";

const TITLE = "ZEHRA — Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası";
const DESCRIPTION =
  "Mültidisipliner solopreneurlar için açık kaynak bilgi mimarisi: üniversite bölümlerinin tamamı, 360 bölüm ve alan, 2.464 ders modülü ve 60 araştırma monografı, tek bir 7 kademeli arayüzde.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const HERO_STATS = [
  { value: STATS.faculties, label: "Fakülte ve birim" },
  { value: STATS.departments, label: "Bölüm ve alan" },
  { value: STATS.modules, label: "Ders modülü" },
  { value: STATS.monographs, label: "Araştırma monografı" },
];

const FEATURED_MONOGRAPHS = [24, 40, 43, 3, 22, 58]
  .map((i) => MONOGRAPHS[i])
  .filter((m) => m !== undefined);

function Index() {
  const { open } = useSearch();

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <Visual name="safak" priority className="absolute inset-0 -z-10 size-full object-[78%_center]" />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/80 to-background/10"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-background to-transparent" aria-hidden="true" />
        <Container className="relative pb-20 pt-20 lg:pb-36 lg:pt-36">
          <div className="max-w-2xl">
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Çekirdek v5.5</span>
              <span className="h-1 w-1 rounded-full bg-primary" />
              <span>Açık kaynak</span>
              <span className="h-1 w-1 rounded-full bg-primary" />
              <span>MIT Lisansı</span>
            </p>
            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.02] sm:text-7xl">
              ZEHRA<span className="mt-5 block text-2xl leading-snug text-dawn sm:text-3xl">Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/80">
              Bir üniversitenin bütün bölümleri, tek bir arayüzde. {STATS.departments} bölüm ve alanın her biri aynı
              yedi kademeyle kurulu; böylece bir alandan diğerine sürtünmesiz geçersiniz.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/bolumler"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Tüm bölümleri gör <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/rotalar" className="inline-flex h-12 items-center gap-2 rounded-md border border-primary/40 px-5 text-sm text-primary transition-colors hover:bg-card">Öğrenme rotanı seç <ArrowUpRight className="h-4 w-4" /></Link>
              <button
                type="button"
                onClick={open}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm text-foreground transition-colors hover:border-primary/50"
              >
                <Search className="h-4 w-4 text-primary" /> Bir bölüm ara
              </button>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-md px-4 text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                <GithubIcon /> GitHub'da incele
              </a>
            </div>
          </div>
        </Container>

        <Container className="relative">
          <dl className="grid grid-cols-2 gap-x-8 border-t border-border md:grid-cols-4">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="py-8">
                <dd className="font-display text-4xl font-medium sm:text-5xl">{formatNumber(s.value)}</dd>
                <dt className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <ContinueReading />
      <DeptOfTheDay />

      {/* Manifesto */}
      <section className="border-b border-border py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Manifesto</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-5xl">
              Bir ders notu arşivi değil. Yüksek kaldıraçlı bireyin zihinsel karargâhı.
            </h2>
            <Visual
              name="manifesto"
              className="mt-10 aspect-[4/3] w-full rounded-lg border border-border shadow-lift"
            />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              Bilginin hızla çoğaldığı ama derinliğin, odaklanmanın ve sentez gücünün aşındığı bir çağda
              asıl üstünlük bilginin ham hacminde değil;{" "}
              <span className="text-foreground">
                bütüncül kavranışında, zihinsel modellerle sentezlenmesinde ve somut katma değere
                dönüştürülmesindedir.
              </span>
            </p>
            <p>
              ZEHRA; İslam Altın Çağı'nın polimatik dehasını, Rönesans'ın evrensel araştırma merakını ve
              modern bilişim çağının teknoloji disiplinini tek bir epistemik çatı altında birleştirir.
            </p>
            <div className="rounded-lg border border-border bg-card p-6">
              <p className="eyebrow">Neden bir rehberlik atlası?</p>
              <p className="mt-3 text-base text-foreground/90">
                Geleneksel eğitim bireyi dar bir dikey koridora hapseder. ZEHRA her disiplini aynı 7
                kademeli arayüzle standartlaştırır: bir yazılım mühendisi hukuk teorisine, bir hekim
                makine öğrenmesine aynı adımlarla girer.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Tiers */}
      <section className="border-b border-border bg-ink py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="00 – 06 protokolü"
            title="Her disiplin aynı yedi kademe."
            lead="Terminolojiden sertifikasyona kadar aynı sıra. Bir bölümde öğrendiğiniz yol haritası diğer 373 bölümde de geçerlidir."
          />
          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-lg border border-border sm:aspect-[21/9]">
            <Visual name="kademeler" className="size-full" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-transparent" aria-hidden="true" />
          </div>
          <ol className="mt-5 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {TIERS.map((t) => (
              <li key={t.code} className="bg-background p-6">
                <span className="font-mono text-sm text-verdigris">{t.code}</span>
                <h3 className="mt-6 font-display text-xl font-medium leading-snug">{t.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.summary}</p>
              </li>
            ))}
            <li className="flex flex-col justify-between bg-card p-6">
              <span className="font-mono text-sm text-primary">{formatNumber(STATS.tiers)}</span>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                kademe, {STATS.departments} disiplinin tamamında eksiksiz.
              </p>
            </li>
          </ol>
        </Container>
      </section>

      {/* Departments */}
      <section className="border-b border-border py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Üniversite bölümleri"
              title="Aradığın bölüm burada."
              lead="Bilgisayar Mühendisliği'nden Hukuk'a, Hemşirelik'ten Gastronomi'ye üniversite bölümlerinin tam listesi. Bölümü henüz açılmamış konular da kendi alan adıyla listede."
            />
            <Link
              to="/bolumler"
              className="mt-9 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              A'dan Z'ye tüm bölümler <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {KIND_ORDER.map((k) => (
              <li key={k} className="bg-card last:sm:col-span-2">
                <Link
                  to="/bolumler"
                  search={{ tur: k }}
                  className="group flex h-full items-baseline justify-between gap-4 p-6 transition-colors hover:bg-background/60"
                >
                  <span className="text-foreground/90 group-hover:text-primary">{KINDS[k].plural}</span>
                  <span className="font-display text-4xl font-medium text-brass">{kindCount(k)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Faculties */}
      <section className="border-b border-border py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Fakülteler"
              title={`${STATS.faculties} fakülte ve birim, tek kampüs.`}
              lead="Bölümler üniversitedeki fakültelerine göre dizili; ön lisans programları ve henüz bölümü olmayan alanlar kendi birimlerinde."
            />
            <Link to="/fakulteler" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
              Tümünü gör <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FACULTIES.map((f, i) => (
              <li key={f.slug}>
                <FacultyCard faculty={f} index={i} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Monographs */}
      <section className="border-b border-border py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Araştırma"
              title={`${STATS.monographs} master monograf.`}
              lead="Her biri LaTeX denklemleri, mimari diyagramlar, kanonik kaynakça ve çalışan referans algoritmalar içerir."
            />
            <Link to="/monograflar" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
              Tüm monograflar <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_MONOGRAPHS.map((m) => (
              <li key={m.path}>
                <Link
                  to="/oku/$"
                  params={{ _splat: m.path }}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <div className="relative -mx-6 -mt-6 mb-6 aspect-[16/7] overflow-hidden">
                    <Visual name={m.faculty} className="size-full transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-card to-transparent" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-verdigris">{m.deptName}</p>
                  <h3 className="mt-4 font-display text-xl font-medium leading-snug group-hover:text-primary">
                    {m.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{m.focus}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm text-primary">
                    Oku <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Learning routes */}
      <section className="border-b border-border bg-ink py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Öğrenme rotaları"
            title="Tek fakülteye sıkışmayan altı sentez yolu."
            lead="Her durak bir bölüme açılır. Zinciri sırayla izleyin ya da ilgi alanınıza göre kendi rotanızı kurun."
          />
          <Link to="/rotalar" className="mt-7 inline-flex items-center gap-2 text-sm text-primary hover:underline">Rehberli rota atölyesini aç <ArrowRight className="h-4 w-4" /></Link>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {LEARNING_ROUTES.map((r, i) => (
              <li key={r.title} className="flex flex-col overflow-hidden rounded-lg border border-border bg-background">
                <Link
                  to="/rotalar"
                  search={{ rota: String(i + 1) }}
                  className="group relative block aspect-[16/9] overflow-hidden"
                >
                  <Visual name={routeVisualName(i)} className="size-full transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="font-mono text-xs text-primary">Rota {String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 font-display text-2xl font-medium leading-snug group-hover:text-primary">{r.title}</h3>
                  </div>
                </Link>
                <div className="flex flex-1 flex-col p-5 pt-3">
                  <p className="text-sm text-muted-foreground">{r.profile}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.stops.map((stop) => (
                      <li key={stop.dept}>
                        <Link
                          to="/fakulteler/$fakulte/$bolum"
                          params={{ fakulte: stop.faculty, bolum: stop.dept }}
                          className="inline-flex rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary"
                        >
                          {stop.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Mental models + quotes */}
      <section className="border-b border-border py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Düşünce alet çantası"
              title="16 zihinsel model, 10 aksiyom."
              lead="Karar alma, problem çözme ve sistem tasarımı için polimatın kullandığı akıl yürütme modelleri."
            />
            <ul className="mt-10 flex flex-wrap gap-2">
              {MENTAL_MODELS.map((m) => (
                <li key={m.name} className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground">
                  {m.name}
                </li>
              ))}
            </ul>
            <Visual name="metodoloji" className="mt-10 aspect-[16/9] w-full rounded-lg border border-border" />
            <Link to="/metodoloji" className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline">
              Metodolojiyi incele <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-10 lg:border-l lg:border-border lg:pl-16">
            <Visual name="panteon" className="aspect-[16/9] w-full rounded-lg border border-border" />
            {QUOTES.map((q) => (
              <figure key={q.author}>
                <blockquote className="font-display text-2xl leading-snug sm:text-[1.7rem]">“{q.text}”</blockquote>
                <figcaption className="mt-3 font-mono text-xs uppercase tracking-widest text-primary">
                  {q.author}
                </figcaption>
              </figure>
            ))}
            <Link to="/panteon" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
              Polimatlar panteonu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Research digest */}
      {RESEARCH_HIGHLIGHTS.length > 0 && (
        <section className="border-b border-border py-24 sm:py-32">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Araştırma gündemi"
                title={`${RESEARCH_DEPTS} bölümün güncel literatürü.`}
                lead={`Her bölüm için ${RESEARCH_SINCE}'den beri en çok atıf alan çalışmaları derledik: toplam ${formatNumber(RESEARCH_TOTAL)} yayın, yazarları, dergileri ve atıf sayılarıyla.`}
              />
              <Link to="/arastirma" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                Gündemi aç <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {RESEARCH_HIGHLIGHTS.map(([title, year, cited, doi, faculty, dept, deptName]) => (
                <li key={doi}>
                  <Link
                    to="/fakulteler/$fakulte/$bolum"
                    params={{ fakulte: faculty, bolum: dept }}
                    hash="arastirma-gundemi"
                    className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50"
                  >
                    <span className="eyebrow">{deptName}</span>
                    <span className="mt-4 line-clamp-4 font-display text-xl leading-snug group-hover:text-primary">{title}</span>
                    <span className="mt-auto flex items-center justify-between gap-4 pt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      <span>{year}</span>
                      <span className="text-primary">{formatNumber(cited)} atıf</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Visual atlas */}
      {ATLAS_HIGHLIGHTS.length > 0 && (
        <section className="border-b border-border py-24 sm:py-32">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Görsel atlas"
                title={`${formatNumber(ATLAS_TOTAL)} görselle anlatılan dersler.`}
                lead="Her bölümün derslerine kavram görselleri ve kısa ansiklopedik notlar serpiştirildi: teleskoplardan el yazmalarına, laboratuvarlardan şantiyelere."
              />
              <Link to="/atlas" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                Atlası gez <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-14 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:grid-cols-4 lg:grid-cols-6">
              {ATLAS_HIGHLIGHTS.map(([file, title], i) => (
                <li
                  key={file}
                  className={i % 5 === 0 ? "col-span-2 row-span-2" : i % 5 === 3 ? "col-span-2" : ""}
                >
                  <Link to="/atlas" className="group relative block size-full overflow-hidden rounded-lg border border-border">
                    <img
                      src={lessonImageUrl(file)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full bg-muted object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-transparent" aria-hidden="true" />
                    <span className="absolute inset-x-0 bottom-0 p-3 font-display text-base leading-snug sm:p-4 sm:text-lg">{title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Open data */}
      <section className="border-b border-border bg-ink py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Açık veri korpusu"
            title="16.686 açık lisanslı akademik kayıt."
            lead="Müfredat, 899 doğrulanmış görsel ve sekiz açık veri setiyle birlikte gelir; tamamı depoda, yeniden üretilebilir."
          />
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-card text-left font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Veri seti</th>
                  <th className="px-5 py-3 text-right font-medium">Kayıt</th>
                  <th className="hidden px-5 py-3 font-medium sm:table-cell">Lisans</th>
                </tr>
              </thead>
              <tbody>
                {DATASETS.map((d) => (
                  <tr key={d.name} className="border-t border-border">
                    <td className="px-5 py-3.5">{d.name}</td>
                    <td className="px-5 py-3.5 text-right font-mono text-primary">{formatNumber(d.records)}</td>
                    <td className="hidden px-5 py-3.5 text-muted-foreground sm:table-cell">{d.license}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-b border-border py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="SSS" title="Sıkça sorulan sorular." />
          <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-border">
            {FAQ.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`} className="border-border">
                <AccordionTrigger className="py-5 font-display text-lg font-medium hover:text-primary hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>

      {/* Citation + CTA */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Katkı & atıf</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-5xl">
              Kolektif aklın ve açık bilimin ürünü.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Yeni bir disiplin, monograf ya da düzeltme önerin. Çalışmalarınızda kullanırsanız yandaki
              kayıtla atıf verebilirsiniz.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <GithubIcon /> Depoyu aç
              </a>
              <a
                href={`${GITHUB_URL}/blob/main/CONTRIBUTING.md`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-md border border-border px-5 text-sm transition-colors hover:border-primary/50"
              >
                Katkı rehberi <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-border bg-ink p-6 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <code>{BIBTEX}</code>
          </pre>
        </Container>
      </section>
    </>
  );
}
