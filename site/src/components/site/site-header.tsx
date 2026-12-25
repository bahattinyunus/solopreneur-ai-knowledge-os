import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth";
import { GITHUB_URL } from "@/lib/catalog";
import { AccountAvatar } from "./account-avatar";
import { BrandMark, GithubIcon } from "./brand";
import { useSearch } from "./search";

const NAV = [
  { to: "/bolumler", label: "Bölümler" },
  { to: "/fakulteler", label: "Fakülteler" },
  { to: "/monograflar", label: "Monograflar" },
  { to: "/rotalar", label: "Rotalar" },
  { to: "/atlas", label: "Atlas" },
  { to: "/sozluk", label: "Sözlük" },
  { to: "/tekrar", label: "Kartlar" },
  { to: "/arastirma", label: "Araştırma" },
  { to: "/metodoloji", label: "Metodoloji" },
  { to: "/panteon", label: "Panteon" },
  { to: "/masam", label: "Masam" },
] as const;

export function SiteHeader() {
  const { open } = useSearch();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, ready } = useAuth();

  return (
    <header className="sticky top-0 z-40 print:hidden border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="rule-dawn absolute inset-x-0 -bottom-px" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 sm:px-8 lg:gap-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 text-primary" aria-label="ZEHRA ana sayfa" title="Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası">
          <BrandMark />
          <span className="font-display text-xl font-medium tracking-tight text-foreground">ZEHRA</span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Ana menü">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            className="flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline xl:hidden 2xl:inline">Müfredatta ara</span>
            <kbd className="ml-2 hidden rounded border border-border px-1.5 font-mono text-[10px] 2xl:inline">
              Ctrl K
            </kbd>
          </button>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex xl:hidden 2xl:flex"
          >
            <GithubIcon />
            GitHub
          </a>
          {!ready ? (
            <span className="h-9 w-9" aria-hidden="true" />
          ) : user ? (
            <Link
              to="/panel"
              aria-label="Panelim"
              title={user.name}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/50"
            >
              <AccountAvatar user={user} />
            </Link>
          ) : (
            <Link
              to="/panel"
              className="flex h-9 items-center rounded-md bg-primary px-3 text-sm font-medium whitespace-nowrap text-primary-foreground transition-opacity hover:opacity-90"
            >
              Giriş yap
            </Link>
          )}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground xl:hidden"
              aria-label="Menüyü aç"
            >
              <Menu className="h-4 w-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-border bg-background">
              <SheetTitle className="font-display text-xl font-medium">ZEHRA</SheetTitle>
              <SheetDescription className="sr-only">Site menüsü</SheetDescription>
              <nav className="mt-6 flex flex-col" aria-label="Mobil menü">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-border py-4 font-display text-2xl text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/panel"
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-4 font-display text-2xl text-foreground"
                >
                  Panelim
                </Link>
                <Link
                  to="/yardimci"
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-4 font-display text-2xl text-primary"
                >
                  Yardımcı
                </Link>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <GithubIcon /> GitHub deposu
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
