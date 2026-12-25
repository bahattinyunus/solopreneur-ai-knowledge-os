import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, PageHeader } from "@/components/site/page";

const TITLE = "Gizlilik — ZEHRA";
const DESCRIPTION = "ZEHRA'nın github.io kopyasında çalışma kayıtlarının ve hesap bilgilerinin nerede tutulduğu ve onları nasıl yönetebileceğin.";

export const Route = createFileRoute("/gizlilik")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "Hesap gerektirmez",
    items: [
      "Bütün dersler, sözlük, kartlar ve araştırma listeleri hesap açmadan kullanılabilir.",
      "Giriş yapmadığında tamamladığın dersler, notların, haftalık hedefin ve kart yanıtların yalnızca bu cihazın tarayıcısında durur.",
    ],
  },
  {
    title: "Google ile giriş yaparsan",
    items: [
      "Giriş, ZEHRA'nın ana sitesi üzerinden Google ile yapılır; Google'dan adın, e-posta adresin ve profil resmin alınır.",
      "Tamamladığın dersler, notların, haftalık hedefin, kart yanıtların ve panelde yazdığın profil bilgileri ana sitedeki hesabında saklanır; bu kopya onlara yalnızca senin oturumunla ulaşır.",
      "Oturumun bu tarayıcıda saklanır; panelden çıkış yaptığında silinir.",
      "Panelindeki “Hesap verilerimi sil” düğmesi hesabında saklananların tümünü kalıcı olarak siler.",
    ],
  },
  {
    title: "Kayıtlarını yönetmek",
    items: [
      "Tarayıcı verilerini temizlersen bu cihazdaki çalışma kayıtların da silinir.",
      "Çalışma masandan yedek dosyası indirebilir, daha sonra aynı dosyayı geri yükleyebilirsin.",
      "Çalışma masasındaki silme araçları ilerlemeni ve kart yanıtlarını bu cihazdan kaldırır.",
    ],
  },
  {
    title: "Yardımcıya yazdıkların",
    items: [
      "Yardımcı, yanıt üretebilmek için sorunu ve sohbetten gerekli önceki iletileri yapay zekâ hizmetine iletir. Kişisel ya da gizli bilgi yazmamanı öneririz.",
      "Yanıtlar ders içeriğine ve araştırma listelerine dayanır; yine de hata içerebilir.",
    ],
  },
  {
    title: "Barındırma",
    items: [
      "Bu kopya GitHub Pages üzerinden sunulur; sayfa istekleri GitHub'ın kendi hizmet günlüklerine tabi olabilir.",
      "Site, reklam amacıyla ziyaretçi izleyen bir ölçüm kodu içermez.",
    ],
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Gizlilik" title="Hangi bilgi nerede duruyor?" lead="Kısa ve açık: bu kopyada ne saklanır, nerede saklanır ve nasıl silersin." />
      <Container className="py-12 lg:py-16">
        <div className="max-w-3xl space-y-12">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-2xl font-medium sm:text-3xl">{s.title}</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
          <p className="text-sm text-muted-foreground">
            Cihazındaki çalışma kayıtlarını{" "}
            <Link to="/masam" className="text-primary underline underline-offset-4">
              çalışma masandan
            </Link>{" "}
            yedekleyebilir veya silebilirsin.
          </p>
        </div>
      </Container>
    </>
  );
}
