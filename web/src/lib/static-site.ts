import { useHydrated } from "@tanstack/react-router";

/** True in the GitHub Pages build, where pages are HTML files rendered once without a query string. */
export const IS_STATIC_SITE = import.meta.env["VITE_STATIC_SITE"] === "1";

/**
 * A URL filter value that is safe to render over prerendered HTML: the static file was rendered
 * unfiltered, so the first browser render must match it and the filter applies right after.
 */
export function useUrlFilter(value: string | undefined): string | undefined {
  const hydrated = useHydrated();
  return IS_STATIC_SITE && !hydrated ? undefined : value;
}
