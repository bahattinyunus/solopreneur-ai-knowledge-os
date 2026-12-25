import { createFileRoute } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";
import { useUrlFilter } from "@/lib/static-site";
import { Assistant } from "@/components/site/assistant";
import { Container } from "@/components/site/page";

const TITLE = "ZEHRA Yardımcısı — derslere ve araştırmalara göre yanıt";
const DESCRIPTION =
  "Sorunu yaz: ZEHRA Yardımcısı ilgili derslere ve araştırma gündemine bakarak yanıtlar, kaynak sayfaları gösterir ve sıradaki öğrenme adımını önerir.";

export const Route = createFileRoute("/yardimci")({
  // Set when a sign-in did not complete: the sign-in pages send the visitor back here.
  validateSearch: (s: Record<string, unknown>): { error?: string; error_description?: string } => {
    const error = s["error"];
    const description = s["error_description"];
    return {
      ...(typeof error === "string" ? { error } : {}),
      ...(typeof description === "string" ? { error_description: description } : {}),
    };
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
  component: AssistantPage,
});

function AssistantPage() {
  const search = Route.useSearch();
  const failed = useUrlFilter(search.error);
  const reason = useUrlFilter(search.error_description);

  return (
    <Container className="max-w-4xl py-6 sm:py-8">
      <div className="mb-5">
        <p className="eyebrow">Yardımcı</p>
        <h1 className="mt-2 font-display text-3xl font-medium sm:text-4xl">Sor, kaynağına git, sıradaki adımı öğren</h1>
      </div>
      {failed && (
        <div role="alert" className="mb-4 flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          <p>
            Giriş tamamlanamadı.{" "}
            {failed === "access_denied" ? "Bu hesabın erişimi kısıtlı." : (reason ?? "")} Aşağıdaki “Giriş yap” düğmesiyle yeniden deneyebilirsin.
          </p>
        </div>
      )}
      <Assistant variant="page" />
    </Container>
  );
}
