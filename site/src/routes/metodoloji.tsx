import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  AXIOMS, CHRONOLOGY, EXPERTISE_SHAPES, LEVERAGE_LAYERS, MENTAL_MODELS, METHODS, POLYMATH_MODELS, WEEKLY_RHYTHM,
} from "@/data/content";
import { Container, PageHeader, SectionHeading } from "@/components/site/page";

const TITLE = "Metodoloji — ZEHRA";
const DESCRIPTION =
  "Polimatik öğrenme metodolojisi: 16 zihinsel model, 10 epistemik aksiyom, haftalık çalışma ritmi, uzmanlık geometrisi ve bilim kronolojisi.";

export const Route = createFileRoute("/metodoloji")({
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
  component: MethodologyPage,
});

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

function MethodologyPage() {
  return (
    <>
      <PageHeader
        image="metodoloji"
        eyebrow="Bilişsel kaldıraç"
        title="Nasıl öğrenilir, nasıl sentezlenir."
        lead="Müfredat neyi öğreneceğinizi söyler. Bu sayfa nasıl düşüneceğinizi: zihinsel modeller, aksiyomlar, çalışma ritmi ve polimatların yöntemleri."
      />

      <section className="border-b border-border bg-ink py-12">
        <Container>
          <p className="eyebrow">ZEHRA'nın anlamı</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-snug">Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Zihinsel etkileşim, disiplinler arasında bağ kurmayı; hakikat, bilgiyi kanıt ve kaynaklarla sorgulamayı; rehberlik atlası ise öğrenme yolunu görünür kılmayı ifade eder. ZEHRA, bu üç yaklaşımı açık bir bilgi mimarisinde bir araya getirir.</p>
        </Container>
      </section>

      <section className="border-b border-border py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Alet çantası" title="16 zihinsel model." />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {MENTAL_MODELS.map((m, i) => (
              <li key={m.name} className="flex flex-col bg-background p-6">
                <span className="font-mono text-xs text-verdigris">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-display text-xl font-medium leading-snug">{m.name}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{m.en}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                <p className="mt-auto pt-5 text-xs text-primary">{m.thinker}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-border bg-ink py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="İlkeler"
            title="Polimatın 10 epistemik aksiyomu."
            className="lg:sticky lg:top-24 lg:self-start"
          />
          <ol className="border-t border-border">
            {AXIOMS.map((a, i) => (
              <li key={a.title} className="grid grid-cols-[56px_1fr] gap-4 border-b border-border py-6">
                <span className="font-display text-2xl text-primary">{ROMAN[i]}</span>
                <div>
                  <h3 className="font-display text-xl font-medium">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{a.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-border py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Çalışma yöntemleri"
            title="Kanıtlanmış altı bilişsel metodoloji."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {METHODS.map((m) => (
              <li key={m.name} className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-display text-xl font-medium">{m.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-20 font-display text-2xl font-medium sm:text-3xl">Haftalık polimatik çalışma ritmi</h3>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
            {WEEKLY_RHYTHM.map((w) => (
              <li key={w.block} className="bg-background p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{w.block}</p>
                <p className="mt-4 font-display text-xl font-medium">{w.mode}</p>
                <p className="mt-1 font-mono text-sm text-verdigris">Kademe {w.tiers}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{w.goal}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-border bg-ink py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Uzmanlık geometrisi"
            title="I'dan M'ye: dört uzmanlık profili."
            lead="Bilgi tek başına statiktir; kaldıraçla birleştiğinde üstel etki doğurur."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE_SHAPES.map((s) => (
              <li key={s.glyph} className="rounded-lg border border-border bg-background p-6">
                <span className="font-display text-6xl font-medium text-brass">{s.glyph}</span>
                <h3 className="mt-4 font-display text-xl font-medium">{s.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.structure}</p>
                <p className="mt-4 font-mono text-xs text-verdigris">{s.uaos}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.edge}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {LEVERAGE_LAYERS.map((l, i) => (
              <div key={l.name} className="bg-card p-6">
                <dt className="font-display text-lg font-medium">
                  <span className="mr-2 font-mono text-xs text-primary">{i + 1}</span>
                  {l.name}
                </dt>
                <dd className="mt-2 text-sm text-muted-foreground">{l.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-b border-border py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Tarihsel modeller"
            title="Altı polimatın zihinsel ilkesi."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {POLYMATH_MODELS.map((p) => (
              <li key={p.name} className="bg-background p-7">
                <h3 className="font-display text-2xl font-medium">{p.name}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-primary">{p.model}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Kronoloji"
            title="Beş bin yıllık kesintisiz akıl zinciri."
          />
          <ol className="mt-12 border-l border-border">
            {CHRONOLOGY.map((c) => (
              <li key={c.era} className="relative grid gap-3 pb-12 pl-8 last:pb-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                <p className="font-mono text-sm text-primary">{c.range}</p>
                <div>
                  <h3 className="font-display text-2xl font-medium">{c.era}</h3>
                  <p className="mt-2 text-foreground/90">{c.shift}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.names}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            to="/fakulteler"
            className="mt-16 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Müfredata geç <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
