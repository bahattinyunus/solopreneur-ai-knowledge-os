import { useState } from "react";
import type { Dept } from "@/data/catalog.generated";
import { deptImageSources } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/** Department photo; falls back to the next source, then to a quiet monogram. */
export function DeptImage({
  dept,
  className,
  priority = false,
}: {
  dept: Dept;
  className?: string;
  priority?: boolean;
}) {
  const sources = deptImageSources(dept);
  const [index, setIndex] = useState(0);
  const src = sources[index];

  if (!src) {
    return (
      <div
        className={cn("flex items-center justify-center bg-muted bg-grid", className)}
        aria-hidden="true"
      >
        <span className="font-display text-4xl text-primary/50">{dept.name.charAt(0)}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setIndex((i) => i + 1)}
      className={cn("bg-muted object-cover", className)}
    />
  );
}
