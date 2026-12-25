import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  redirect,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { INSTALL_CAPTURE_SCRIPT } from "@/lib/app-install";
import { STATS } from "@/lib/catalog";
import { migrateStoredProgress } from "@/lib/progress";
import { AuthSessionProvider } from "@lovable.dev/lovable-auth-js";
import { loadSession } from "@/integrations/auth/session";
import { lovable } from "@/integrations/lovable-client";
import { AccountSync } from "@/components/site/account-sync";
import { AppStrip } from "@/components/site/app-strip";
import { IS_STATIC_SITE } from "@/lib/static-site";
import { LOVABLE_HOST, PAGES_SITE } from "@/lib/assistant";
import { requestHost } from "@/lib/request-host";
import { AssistantLauncher } from "@/components/site/assistant-launcher";
import { SearchProvider } from "@/components/site/search";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">Hata 404</p>
        <h1 className="mt-4 font-display text-5xl font-medium text-foreground">Sayfa bulunamadı</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ana sayfaya dön
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl font-medium text-foreground">Sayfa yüklenemedi</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Bizim tarafımızda bir şeyler ters gitti. Yeniden deneyebilir ya da ana sayfaya dönebilirsiniz.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Yeniden dene
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex h-11 items-center justify-center rounded-md border border-input px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Ana sayfa
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  headers: () => ({ "Cache-Control": "private, no-store" }),
  // The GitHub Pages copy is plain files with no server to ask for a session, so it is always signed out.
  beforeLoad: async ({ location }) => {
    if (IS_STATIC_SITE) return { session: null };
    // The site lives on GitHub Pages; this deployment only answers the assistant, so its pages forward there.
    if (requestHost() === LOVABLE_HOST) throw redirect({ href: `${PAGES_SITE}${location.pathname}`, statusCode: 302 });
    return { session: await loadSession() };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ZEHRA — Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası" },
      {
        name: "description",
        content: `Mültidisipliner solopreneurlar için açık kaynak öğrenme ve araştırma atlası: ${STATS.faculties} fakülte ve birim, ${STATS.departments} bölüm ve 7 kademeli müfredat.`,
      },
      { name: "author", content: "Bahattin Yunus Çetin" },
      { property: "og:site_name", content: "ZEHRA" },
      { property: "og:title", content: "ZEHRA — Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası" },
      { property: "og:description", content: "Disiplinlerarası öğrenme, açık bilim ve araştırma için rehberlik atlası." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0e1420" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..500&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" },
      { rel: "manifest", href: `${import.meta.env.BASE_URL}manifest.webmanifest` },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png` },
    ],
    scripts: [{ children: INSTALL_CAPTURE_SCRIPT }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient, session } = Route.useRouteContext();
  useEffect(() => {
    void migrateStoredProgress();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <AccountSync />
      <AuthSessionProvider client={lovable.auth} session={session}>
      <SearchProvider>
        <div className="flex min-h-screen flex-col">
          <a
            href="#icerik"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            İçeriğe geç
          </a>
          <AppStrip />
          <SiteHeader />
          <main id="icerik" className="flex-1">
            <Outlet />
          </main>
          <SiteFooter />
        </div>
        <AssistantLauncher />
      </SearchProvider>
      </AuthSessionProvider>
    </QueryClientProvider>
  );
}
