import { useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import { Check, RotateCcw } from "lucide-react";
import { grade, type Question } from "@/lib/assessment";
import { cn } from "@/lib/utils";

export function Assessment({ questions }: { questions: Question[] }) {
  const hydrated = useHydrated();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const result = grade(questions, answers);
  return (
    <section aria-labelledby="bilgi-kontrolu" className="mt-12 rounded-lg border border-primary/30 bg-card p-5 sm:p-8">
      <p className="eyebrow">Aktif hatırlama</p>
      <h2 id="bilgi-kontrolu" className="mt-3 font-display text-3xl">Bilgini kontrol et</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Dört soruyu yanıtla, ardından açıklamalarla karşılaştır. Bu bir öz değerlendirmedir; sonuç saklanmaz ve sertifika vermez.</p>
      <form onSubmit={(e) => { e.preventDefault(); if (result) setSubmitted(true); }}>
        <div className="mt-7 space-y-7">
          {questions.map((q, i) => (
            <fieldset key={q.id} disabled={submitted || !hydrated} className="min-w-0">
              <legend className="mb-3 text-sm font-medium leading-relaxed"><span className="mr-2 font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>{q.prompt}</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((option, choice) => (
                  <label key={option} className={cn("flex cursor-pointer items-start gap-3 rounded-md border border-border p-3 text-sm transition-colors", answers[q.id] === choice && "border-primary/60 bg-primary/5", submitted && q.answer === choice && "border-verdigris bg-verdigris/5")}>
                    <input className="mt-1 accent-primary" type="radio" name={q.id} checked={answers[q.id] === choice} onChange={() => setAnswers((a) => ({ ...a, [q.id]: choice }))} />
                    <span className="min-w-0">{option}</span>
                    {submitted && q.answer === choice && <Check className="ml-auto h-4 w-4 shrink-0 text-verdigris" aria-label="Doğru cevap" />}
                  </label>
                ))}
              </div>
              {submitted && <p className="mt-3 border-l-2 border-verdigris pl-3 text-sm leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">{answers[q.id] === q.answer ? "Doğru. " : "Tekrar düşün. "}</span>{q.explanation}</p>}
            </fieldset>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          {submitted ? <button type="button" onClick={() => { setAnswers({}); setSubmitted(false); }} className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm hover:border-primary"><RotateCcw className="h-4 w-4" />Yeniden dene</button> : <button type="submit" disabled={!result} className="h-11 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40">Cevapları kontrol et</button>}
          <p role="status" className="text-sm text-muted-foreground">{!hydrated ? "Sorular hazırlanıyor." : submitted && result ? `${result.correct} / ${result.total} doğru` : result ? "Hazırsın. Cevaplarını kontrol edebilirsin." : "Sonuç için tüm soruları yanıtla."}</p>
        </div>
      </form>
    </section>
  );
}