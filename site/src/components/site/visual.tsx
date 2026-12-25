import { visualSize, visualUrl } from "@/lib/visuals";
import { cn } from "@/lib/utils";

/** A decorative site illustration; renders a quiet placeholder when the name has no image. */
export function Visual({
  name,
  className,
  priority = false,
}: {
  name: string;
  className?: string;
  priority?: boolean;
}) {
  const src = visualUrl(name);
  if (!src) return <div className={cn("bg-muted bg-grid", className)} aria-hidden="true" />;
  const { width, height } = visualSize(name);
  return (
    <img
      src={src}
      alt=""
      width={width}
      height={height}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      decoding="async"
      className={cn("bg-muted object-cover", className)}
    />
  );
}
