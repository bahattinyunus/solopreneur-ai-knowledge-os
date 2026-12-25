import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, PageHeader } from "@/components/site/page";
import { ANDROID_APP_URL, androidDownload } from "@/lib/app-links";

const TITLE = "Android uygulaması — ZEHRA";
const DESCRIPTION = "ZEHRA'nın Android uygulaması: fakülteleri gez, dersleri telefonunda oku ve kaldığın yerden devam et.";

export const Route = createFileRoute("/uygulama")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppPage,
});

const FEATURES = [
  "Bütün fakülteler, bölümler ve dersler telefonda; ders metinleri okumaya göre dizilir.",
  "Bölüm arama, tamamlanan dersler ve “kaldığın yer” ana ekranda.",
  "Her bölümde yedi kademelik yol ve sıradaki ders tek dokunuşla açılır.",
];

const APK_STEPS = [
  "Bu sayfayı Android telefonunda aç ve indirme düğmesine dokun.",
  "İndirilen dosyayı aç. Telefon bu kaynaktan uygulama kurmak için izin isterse, yalnızca bu kurulum için izin ver.",
  "Kurulum bitince ZEHRA'yı aç; ders ilerlemen telefonda saklanır.",
];

const BUTTON =
  "inline-flex min-h-12 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground transition-opacity hover:opacity-90";

function AppPage() {
  const download = androidDownload(ANDROID_APP_URL);
  return (
    <>
      <PageHeader eyebrow="Uygulama" title="ZEHRA cebinde." lead="Android uygulamasıyla dersleri telefonunda oku, kaldığın yerden devam et." />
      <Container className="py-12 lg:py-16">
        <div className="max-w-3xl space-y-10">
          <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
            {FEATURES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {download.kind === "store" ? (
            <div className="space-y-3">
              <a href={download.url} className={BUTTON}>
                Google Play'de aç
              </a>
              <p className="text-sm text-muted-foreground">Bağlantıyı Android telefonundan aç.</p>
            </div>
          ) : download.kind === "apk" ? (
            <div className="space-y-6">
              <a href={download.url} className={BUTTON}>
                Android için indir (APK)
              </a>
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="font-display text-2xl font-medium">Nasıl kurulur?</h2>
                <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                  {APK_STEPS.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Uygulama henüz Google Play'de değil; bu yüzden kendiliğinden güncellenmez. Yeni sürüm çıktığında bu
                  sayfadan yeniden indirip üzerine kurabilirsin.
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-display text-2xl font-medium">Android sürümü hazırlanıyor</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                İndirme bağlantısı hazır olduğunda bu sayfada yer alacak. O zamana kadar site telefonda da aynı içerikle açılır.
              </p>
              <Link to="/bolumler" className="mt-4 inline-block text-primary underline underline-offset-4">
                Bölümlere göz at
              </Link>
            </div>
          )}

          <p className="text-sm text-muted-foreground">iPhone sürümü daha sonra gelecek.</p>
        </div>
      </Container>
    </>
  );
}
