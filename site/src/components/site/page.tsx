import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Visual } from "./visual";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Name of a site illustration shown behind the header. */
  image?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden border-b border-border">
      {image ? (
        <>
          <Visual name={image} priority className="absolute inset-0 -z-10 size-full object-[70%_center]" />
          <div
            className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/25"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-linear-to-t from-background to-transparent" aria-hidden="true" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      )}
      <Container className={cn("relative", image ? "py-20 sm:py-28" : "py-16 sm:py-20")}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.08] sm:text-6xl">{title}</h1>
        {lead && <p className={cn("mt-6 max-w-2xl text-lg leading-relaxed", image ? "text-foreground/80" : "text-muted-foreground")}>{lead}</p>}
        {children}
      </Container>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-5xl">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  );
}

export function Crumbs({ items }: { items: { label: string; to?: ReactNode }[] }) {
  return (
    <nav aria-label="Konum" className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
          {item.to ?? <span className="text-foreground/80">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function RouteMessage({ title, text }: { title: string; text: string }) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">ZEHRA</p>
      <h1 className="mt-4 font-display text-4xl font-medium">{title}</h1>
      <p className="mt-3 max-w-md text-muted-foreground">{text}</p>
      <Link
        to="/bolumler"
        className="mt-8 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Tüm bölümlere dön
      </Link>
    </Container>
  );
}
