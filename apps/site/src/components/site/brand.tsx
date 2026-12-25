import { cn } from "@/lib/utils";

const WING = [
  "M31 53C27 41 13 37 7 23c1 13 12 21 24 30Z",
  "M31.4 48C31 37 20 30 25 14c-9 11-3 24 6.4 34Z",
  "M29.5 55.5C21 50 13 50 7 41c1 11 12 15 22.5 14.5Z",
];

/** ZEHRA's mark: a warm and a cool wing meeting under a star, shared with the favicon. */
export function BrandMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  const warm = mono ? "fill-current" : "fill-primary";
  const cool = mono ? "fill-current" : "fill-verdigris";
  return (
    <svg viewBox="0 0 64 64" className={cn("h-8 w-8", className)} aria-hidden="true">
      <g className={warm}>
        {WING.map((d) => <path key={d} d={d} />)}
      </g>
      <g className={cool} transform="matrix(-1 0 0 1 64 0)">
        {WING.map((d) => <path key={d} d={d} />)}
      </g>
      <path
        className={mono ? "fill-current" : "fill-foreground"}
        d="M32 4.5l1.5 5.4 3.6-2.5-2.5 3.6 5.4 1.5-5.4 1.5 2.5 3.6-3.6-2.5L32 20.5l-1.5-5.4-3.6 2.5 2.5-3.6-5.4-1.5 5.4-1.5-2.5-3.6 3.6 2.5Z"
      />
      <path
        d="M9 58.5c9-2.5 17-2 23 1.5 6-3.5 14-4 23-1.5"
        fill="none"
        className={mono ? "stroke-current" : "stroke-verdigris"}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4", className)} fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
