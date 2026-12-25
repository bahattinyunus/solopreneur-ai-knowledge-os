import { createFileRoute } from "@tanstack/react-router";
import { FACULTIES } from "@/data/catalog.generated";

const PAGES = ["/", "/bolumler", "/fakulteler", "/monograflar", "/rotalar", "/atlas", "/sozluk", "/tekrar", "/arastirma", "/metodoloji", "/panteon", "/yardimci", "/gizlilik", "/uygulama"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          ...PAGES,
          ...FACULTIES.flatMap((f) => [`/fakulteler/${f.slug}`, ...f.depts.map((d) => `/fakulteler/${f.slug}/${d.slug}`)]),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
