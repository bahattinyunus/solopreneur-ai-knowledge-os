import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { Container } from "@/components/site/page";

/** Home page strip that takes a returning visitor back to the lesson they read last. */
export function ContinueReading() {
  const { last, done } = useProgress();
  if (!last) return null;
  const finished = Object.keys(done).length;

  return (
    <section aria-label="Kaldığın yerden devam et" className="border-b border-border bg-card/60">
      <Container className="grid items-center gap-x-8 gap-y-3 py-5 md:grid-cols-[minmax(0,1fr)_auto]">
        <Link
          to="/oku/$"
          params={{ _splat: last.path }}
          className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md border border-primary/40 text-primary">
            <BookOpen className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Kaldığın yerden devam et
              {finished > 0 && <span className="normal-case tracking-normal"> · {finished} ders tamamlandı</span>}
            </span>
            <span className="mt-1 block truncate font-display text-lg group-hover:text-primary">
              {last.title} <span className="text-muted-foreground">— {last.context}</span>
            </span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
        </Link>
        <Link to="/masam" className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary">
          Çalışma masam →
        </Link>
      </Container>
    </section>
  );
}
