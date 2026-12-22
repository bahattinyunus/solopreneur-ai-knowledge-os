import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, Clock, Minus, Plus } from "lucide-react";
import { formatNumber } from "@/lib/catalog";
import { TEXT_SIZES, setTextSize, stepTextSize, useTextSize } from "@/lib/reader-prefs";
import type { ReadingStats } from "@/lib/reading";
import { cn } from "@/lib/utils";

/** Thin bar under the site header that fills as the lesson is scrolled. */
export function ScrollProgress() {
  const [ratio, setRatio] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setRatio(max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-30 h-0.5" aria-hidden="true">
      <div className="h-full origin-left bg-primary" style={{ transform: `scaleX(${ratio})` }} />
    </div>
  );
}

/** The id of the lesson section currently at the top of the screen. */
export function useActiveSection(ids: string[]): string | undefined {
  const [active, setActive] = useState<string | undefined>(undefined);
  const key = ids.join("|");
  useEffect(() => {
    const list = key ? key.split("|") : [];
    if (list.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | undefined;
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [key]);
  return active;
}

/** Reading time, text size and "keep for later" controls above a lesson. */
export function ReaderToolbar({
  stats,
  saved,
  onToggleSaved,
}: {
  stats: ReadingStats;
  saved: boolean;
  /** Omitted for repo files that are not lessons of a department. */
  onToggleSaved?: () => void;
}) {
  const size = useTextSize();
  const index = TEXT_SIZES.indexOf(size);
  const buttonClass =
    "flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
      <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {stats.minutes > 0 ? `Yaklaşık ${stats.minutes} dk okuma · ${formatNumber(stats.words)} kelime` : "Kısa not"}
      </p>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1" role="group" aria-label="Yazı boyutu">
          <button
            type="button"
            onClick={() => setTextSize(stepTextSize(size, -1))}
            disabled={index <= 0}
            aria-label="Yazıyı küçült"
            className={buttonClass}
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-display text-lg" aria-hidden="true">
            A
          </span>
          <button
            type="button"
            onClick={() => setTextSize(stepTextSize(size, 1))}
            disabled={index >= TEXT_SIZES.length - 1}
            aria-label="Yazıyı büyüt"
            className={buttonClass}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        {onToggleSaved && (
          <button
            type="button"
            onClick={onToggleSaved}
            aria-pressed={saved}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm transition-colors",
              saved ? "border-primary/50 text-primary" : "border-border text-foreground hover:border-primary/50",
            )}
          >
            {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            {saved ? "Kaydedildi" : "Kaydet"}
          </button>
        )}
      </div>
    </div>
  );
}
