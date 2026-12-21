import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BookMarked, Building2, FlaskConical } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
} from "@/components/ui/command";
import { FACULTIES, MONOGRAPHS } from "@/data/catalog.generated";
import { fold } from "@/lib/catalog";

const SearchContext = createContext<{ open: () => void }>({ open: () => {} });

export function useSearch() {
  return useContext(SearchContext);
}

const MAX_RESULTS = 40;

export function SearchProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const open = useCallback(() => setIsOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const index = useMemo(
    () => ({
      faculties: FACULTIES.map((f) => ({ f, key: fold(f.title) })),
      depts: FACULTIES.flatMap((f) => f.depts.map((d) => ({ f, d, key: fold(d.name) }))),
      monographs: MONOGRAPHS.map((m) => ({ m, key: fold(`${m.title} ${m.focus} ${m.deptName}`) })),
    }),
    [],
  );

  const terms = fold(query).split(/\s+/).filter(Boolean);
  const matches = (key: string) => terms.every((t) => key.includes(t));
  const faculties = terms.length ? index.faculties.filter((x) => matches(x.key)) : index.faculties;
  const depts = terms.length ? index.depts.filter((x) => matches(x.key)).slice(0, MAX_RESULTS) : [];
  const monographs = terms.length ? index.monographs.filter((x) => matches(x.key)).slice(0, 12) : [];
  const empty = faculties.length + depts.length + monographs.length === 0;

  const close = () => {
    setIsOpen(false);
    setQuery("");
  };

  return (
    <SearchContext.Provider value={{ open }}>
      {children}
      <Dialog open={isOpen} onOpenChange={(v) => (v ? setIsOpen(true) : close())}>
        <DialogContent className="top-[12%] max-w-2xl translate-y-0 gap-0 overflow-hidden border-border bg-popover p-0 shadow-lift [&>button]:hidden">
          <DialogTitle className="sr-only">Müfredatta ara</DialogTitle>
          <DialogDescription className="sr-only">
            Fakülte, bölüm veya araştırma monografı adını yazın.
          </DialogDescription>
          <Command shouldFilter={false} className="bg-transparent">
            <CommandInput
              value={query}
              onValueChange={setQuery}
              placeholder="Bölüm, fakülte veya monograf ara…"
              className="h-14 text-base"
            />
            <CommandList className="max-h-[60vh]">
              {empty && <CommandEmpty>“{query}” için sonuç yok.</CommandEmpty>}
              {depts.length > 0 && (
                <CommandGroup heading="Bölümler">
                  {depts.map(({ f, d }) => (
                    <CommandItem
                      key={`${f.slug}/${d.slug}`}
                      value={`${f.slug}/${d.slug}`}
                      onSelect={() => {
                        close();
                        void navigate({
                          to: "/fakulteler/$fakulte/$bolum",
                          params: { fakulte: f.slug, bolum: d.slug },
                        });
                      }}
                      className="gap-3 py-2.5"
                    >
                      <BookMarked className="h-4 w-4 text-primary" />
                      <span className="min-w-0 flex-1 truncate">{d.name}</span>
                      <span className="hidden max-w-[45%] truncate text-xs text-muted-foreground sm:block">
                        {f.title}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              {monographs.length > 0 && (
                <CommandGroup heading="Monograflar">
                  {monographs.map(({ m }) => (
                    <CommandItem
                      key={m.path}
                      value={m.path}
                      onSelect={() => {
                        close();
                        void navigate({ to: "/oku/$", params: { _splat: m.path } });
                      }}
                      className="gap-3 py-2.5"
                    >
                      <FlaskConical className="h-4 w-4 text-verdigris" />
                      <span className="min-w-0 flex-1 truncate">{m.title}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              {faculties.length > 0 && (
                <CommandGroup heading="Fakülteler">
                  {faculties.map(({ f }) => (
                    <CommandItem
                      key={f.slug}
                      value={f.slug}
                      onSelect={() => {
                        close();
                        void navigate({ to: "/fakulteler/$fakulte", params: { fakulte: f.slug } });
                      }}
                      className="gap-3 py-2.5"
                    >
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate">{f.title}</span>
                      <span className="font-mono text-xs text-muted-foreground">{f.depts.length} bölüm</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </SearchContext.Provider>
  );
}
