import { Suspense, lazy, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BrandMark } from "./brand";

// The conversation view is heavy (Markdown, formulas, code colouring), so it loads when the panel first opens.
const Assistant = lazy(() => import("./assistant").then((m) => ({ default: m.Assistant })));

/** The floating button that opens the assistant beside whatever page the visitor is reading. */
export function AssistantLauncher() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // The assistant page already shows the conversation.
  if (pathname.replace(/\/$/, "").endsWith("/yardimci")) return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="fixed bottom-5 right-5 z-40 flex h-12 items-center gap-2 rounded-full bg-primary pl-3.5 pr-4 text-sm font-medium text-primary-foreground shadow-lg shadow-black/40 transition-transform hover:scale-[1.03] print:hidden">
        <BrandMark className="size-6" mono />
        Yardımcıya sor
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-border bg-background p-0 sm:max-w-xl">
        <SheetTitle className="sr-only">ZEHRA Yardımcısı</SheetTitle>
        <SheetDescription className="sr-only">Ders ve araştırma içeriğine göre soruları yanıtlayan yardımcı</SheetDescription>
        {open && (
          <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Yardımcı açılıyor…</p>}>
            <Assistant variant="panel" onNavigate={() => setOpen(false)} />
          </Suspense>
        )}
      </SheetContent>
    </Sheet>
  );
}
