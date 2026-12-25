import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, PageHeader } from "@/components/site/page";

const TITLE = "Gizlilik — ZEHRA";
const DESCRIPTION = "ZEHRA'da hangi bilgilerin nerede saklandığı, giriş yaptığında hesabında neyin tutulduğu ve verilerini nasıl silebileceğin.";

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
    title: "Giriş yapmadan",
    items: [
      "Bütün dersler, sözlük, kartlar ve araştırma listeleri hesap açmadan okunur.",
      "Tamamladığın dersler, notların, haftalık hedefin ve kart yanıtların yalnızca bu cihazın tarayıcısında durur; sunucuya gönderilmez.",
      "Tarayıcı verilerini temizlersen bu kayıtlar da silinir. Çalışma masandan yedek dosyası indirebilirsin.",
    ],
  },
  {
    title: "Google ile giriş yaptığında",
    items: [
      "Google'dan yalnızca adın, e-posta adresin ve profil fotoğrafın alınır; şifren bize hiç ulaşmaz.",
      "Ders ilerlemen, notların, hedefin ve kart yanıtların hesabında saklanır ki başka cihazında da açılsın.",
      "Panelde yazdığın kullanıcı adı, görünen ad ve kısa tanıtım hesabında saklanır.",
      "Yardımcı ile yaptığın sohbet hesabında saklanır. Bu kayıtları yalnızca sen görebilirsin.",
    ],
  },
  {
    title: "Yardımcıya yazdıkların",
    items: [
      "Soruların, yanıt üretebilmek için bir yapay zekâ modeline iletilir. Kişisel ya da gizli bilgi yazmamanı öneririz.",
      "Yanıtlar ders içeriğine ve araştırma listelerine dayanır; yine de hata içerebilir.",
    ],
  },
  {
    title: "Ziyaret ölçümü",
    items: ["Sitenin hangi sayfalarının okunduğunu anlamak için ziyaret edilen sayfalar ve tıklamalar kaydedilir. Bu kayıtlar reklam için kullanılmaz ve kimseye satılmaz."],
  },
  {
    title: "Verilerini silmek",
    items: [
      "Panelindeki “Hesap verilerimi sil” düğmesi ilerlemeni, notlarını, kart yanıtlarını, sohbetini ve profil yazılarını hesabından kalıcı olarak siler.",
      "Çıkış yaptığında bu cihazdaki çalışma kopyası da temizlenir.",
    ],
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Gizlilik" title="Hangi bilgi nerede duruyor?" lead="Kısa ve açık: ne saklıyoruz, nerede saklıyoruz ve nasıl silersin." />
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
            Hesabını ve verilerini{" "}
            <Link to="/panel" className="text-primary underline underline-offset-4">
              panelinden
            </Link>{" "}
            yönetebilirsin.
          </p>
        </div>
      </Container>
    </>
  );
}
