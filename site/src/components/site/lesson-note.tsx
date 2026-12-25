import { useEffect, useId, useState } from "react";
import { NotebookPen } from "lucide-react";
import { NOTE_LIMIT, saveLessonNote, useProgress } from "@/lib/progress";

/** The visitor's own note for a lesson, kept on their device and listed on the study desk. */
export function LessonNote({ path, title, context }: { path: string; title: string; context: string }) {
  const id = useId();
  const stored = useProgress().notes[path]?.text ?? "";
  const [text, setText] = useState("");
  const [savedAt, setSavedAt] = useState(false);

  // The stored note arrives after hydration, and changes when another tab edits it.
  useEffect(() => {
    setText(stored);
  }, [stored]);

  const dirty = text.trim() !== stored;
  const save = () => {
    if (!dirty) return;
    saveLessonNote(path, text, { title, context });
    setSavedAt(true);
  };

  return (
    <section className="mt-10 rounded-lg border border-border bg-card p-5 print:hidden" aria-labelledby={`${id}-baslik`}>
      <h2 id={`${id}-baslik`} className="flex items-center gap-2 font-display text-xl font-medium">
        <NotebookPen className="h-4 w-4 text-primary" aria-hidden="true" /> Bu derse notum
      </h2>
      <label htmlFor={id} className="mt-1 block text-sm text-muted-foreground">
        Kendi cümlelerinle özetle ya da takıldığın yeri yaz. Giriş yaptıysan not hesabında, giriş yapmadan yalnızca bu cihazda saklanır.
      </label>
      <textarea
        id={id}
        value={text}
        maxLength={NOTE_LIMIT}
        rows={4}
        onChange={(e) => {
          setText(e.target.value);
          setSavedAt(false);
        }}
        onBlur={save}
        placeholder="Örn. Bu dersin ana fikri…"
        className="mt-4 w-full resize-y rounded-md border border-input bg-background p-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted-foreground" role="status" aria-live="polite">
          {dirty ? "Kaydedilmemiş değişiklik" : savedAt ? "Not kaydedildi." : stored ? "Kayıtlı" : ""}
        </p>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground">
            {text.length}/{NOTE_LIMIT}
          </span>
          <button
            type="button"
            onClick={save}
            disabled={!dirty}
            className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Notu kaydet
          </button>
        </div>
      </div>
    </section>
  );
}
