import { ExternalLink } from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import type { AtlasItem } from "@/lib/atlas";
import { lessonImageUrl } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/** An illustration card; opening it shows the picture large with its note and credit. */
export function AtlasCard({ item, tier, className }: { item: AtlasItem; tier?: string; className?: string }) {
  const src = lessonImageUrl(item.file);
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          "group flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-card text-left transition-colors hover:border-primary/50 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
          className,
        )}
      >
        <span className="relative block aspect-[4/3] w-full overflow-hidden bg-muted">
          <img
            src={src}
            alt=""
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition duration-700 group-hover:scale-105"
          />
          {tier && (
            <span className="absolute left-3 top-3 rounded-full border border-border bg-background/80 px-2.5 py-1 font-mono text-[11px] text-primary backdrop-blur-sm">
              Kademe {tier}
            </span>
          )}
        </span>
        <span className="flex flex-1 flex-col p-4">
          <span className="font-display text-lg font-medium leading-snug group-hover:text-primary">{item.title}</span>
          {item.summary && (
            <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</span>
          )}
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] max-w-3xl gap-0 overflow-y-auto border-border bg-card p-0">
        <div className="bg-ink">
          <img
            src={src}
            alt={item.title}
            width={item.width}
            height={item.height}
            className="mx-auto max-h-[60vh] w-auto max-w-full object-contain"
          />
        </div>
        <div className="p-6 pt-2">
          <DialogTitle className="font-display text-2xl font-medium">{item.title}</DialogTitle>
          <DialogDescription className="mt-3 text-base leading-relaxed text-foreground/85">
            {item.summary || "Bu kavramın ayrıntıları için ansiklopedi maddesine göz atın."}
          </DialogDescription>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href={item.page} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
              Vikipedi'de oku <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a href={item.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
              Görselin kaynağı <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Görsel: {item.artist} · {item.license} · Wikimedia Commons
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
