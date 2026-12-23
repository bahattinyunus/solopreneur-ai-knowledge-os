import { useEffect, useRef, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { BookOpen, GraduationCap, RotateCcw, Search, TriangleAlert } from "lucide-react";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Suggestion } from "@/components/ai-elements/suggestion";
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@/components/ai-elements/tool";
import { Button } from "@/components/ui/button";
import {
  ASSISTANT_LIMITS,
  messageSources,
  messageText,
  parseSiteLink,
  type AssistantSource,
  type ChatMessage,
  type ChatPart,
} from "@/lib/assistant";
import { account, askAssistant, isBusy, resetConversation, setNotice, stopAnswer, useChatState } from "@/lib/assistant-chat";
import { useProgress } from "@/lib/progress";
import { IS_STATIC_SITE } from "@/lib/static-site";
import { cn } from "@/lib/utils";
import { AssistantAccount } from "./assistant-account";
import { BrandMark } from "./brand";

const GENERAL_QUESTIONS = [
  "Yapay zekâ öğrenmeye nereden başlamalıyım?",
  "Kuantum dolanıklık nedir?",
  "Girişimcilik için hangi bölümleri birlikte okumalıyım?",
  "İklim değişikliği üzerine güncel araştırmalar neler?",
];
const LESSON_QUESTIONS = ["Bu dersi ana hatlarıyla özetle", "Bu dersten sonra ne okumalıyım?", "Bu dersin anahtar kavramlarını açıkla"];
const DEPT_QUESTIONS = ["Bu bölüme nereden başlamalıyım?", "Bu alandaki güncel araştırmalar neler?", "Bu bölümü hangi bölümler tamamlar?"];

/** The page the visitor is on, without the sub-path the GitHub Pages copy is served from. */
function useSitePath(): string {
  const { pathname } = useLocation();
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base && pathname.startsWith(base) ? pathname.slice(base.length) || "/" : pathname;
}

type LinkProps = { children: ReactNode; className?: string; onNavigate: (() => void) | undefined };

/** A link the assistant wrote: pages of this site open in place, anything unknown stays plain text. */
function SiteLinkTo({ href, children, className, onNavigate }: LinkProps & { href: string }) {
  const link = parseSiteLink(href);
  const props = { className, ...(onNavigate ? { onClick: onNavigate } : {}) };
  if (!link) return <span>{children}</span>;
  switch (link.kind) {
    case "ders":
      return <Link to="/oku/$" params={{ _splat: link.path }} {...props}>{children}</Link>;
    case "bolum":
      return <Link to="/fakulteler/$fakulte/$bolum" params={{ fakulte: link.faculty, bolum: link.dept }} {...props}>{children}</Link>;
    case "fakulte":
      return <Link to="/fakulteler/$fakulte" params={{ fakulte: link.faculty }} {...props}>{children}</Link>;
    case "sayfa":
      return <Link to={link.to} {...props}>{children}</Link>;
    case "dis":
      return <a href={link.href} target="_blank" rel="noreferrer" className={className}>{children}</a>;
  }
}

function sourceHref(source: AssistantSource): string {
  return source.kind === "ders" ? `/oku/${source.path}` : `/fakulteler/${source.faculty}/${source.dept}`;
}

function SourceChips({ sources, onNavigate }: { sources: AssistantSource[]; onNavigate: (() => void) | undefined }) {
  if (sources.length === 0) return null;
  return (
    <div className="mt-1 border-t border-border pt-3">
      <p className="eyebrow">Bakılan sayfalar</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {sources.map((source) => (
          <li key={sourceHref(source)} className="min-w-0 max-w-full">
            <SiteLinkTo
              href={sourceHref(source)}
              onNavigate={onNavigate}
              className="flex min-w-0 items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-foreground transition-colors hover:border-primary/50"
            >
              {source.kind === "ders" ? (
                <BookOpen className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
              ) : (
                <GraduationCap className="size-3.5 shrink-0 text-verdigris" aria-hidden="true" />
              )}
              <span className="min-w-0 truncate">{source.title}</span>
            </SiteLinkTo>
          </li>
        ))}
      </ul>
    </div>
  );
}

function toolTitle(part: Extract<ChatPart, { type: "dynamic-tool" }>): string {
  const done = part.state !== "input-available";
  if (part.toolName === "katalogda_ara") return `${done ? "Katalogda arandı" : "Katalogda aranıyor"}: “${part.input["sorgu"] ?? ""}”`;
  const title = part.sources?.[0]?.title;
  if (part.toolName === "bolum_getir") return title ? `Bölüme bakıldı: ${title}` : "Bölüme bakılıyor";
  return title ? `Ders okundu: ${title}` : "Ders okunuyor";
}

function AnswerParts({ message, streaming, onNavigate }: { message: ChatMessage; streaming: boolean; onNavigate: (() => void) | undefined }) {
  return (
    <>
      {message.parts.map((part, index) =>
        part.type === "text" ? (
          <MessageResponse
            key={index}
            isAnimating={streaming}
            className="[&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1"
            components={{
              a: ({ href, children }) => (
                <SiteLinkTo href={typeof href === "string" ? href : ""} onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:opacity-80">
                  {children}
                </SiteLinkTo>
              ),
            }}
          >
            {part.text}
          </MessageResponse>
        ) : (
          <Tool key={part.toolCallId} defaultOpen={false} className="mb-0 border-border bg-card/60">
            <ToolHeader type="dynamic-tool" state={part.state} toolName={part.toolName} title={toolTitle(part)} className="p-2.5 text-left [&_span]:min-w-0 [&_span]:truncate [&>div]:min-w-0" />
            <ToolContent className="space-y-3 border-t border-border p-3">
              <ToolInput input={part.input} />
              <ToolOutput
                errorText={part.errorText}
                output={part.summary ? <p className="p-2.5 text-xs text-muted-foreground">{part.summary}</p> : undefined}
              />
            </ToolContent>
          </Tool>
        ),
      )}
    </>
  );
}

/** The ZEHRA assistant: one conversation, used both as a page and in the side panel. */
export function Assistant({ variant, onNavigate }: { variant: "page" | "panel"; onNavigate?: () => void }) {
  const { messages, status, error, notice } = useChatState();
  const progress = useProgress();
  const path = useSitePath();
  const here = parseSiteLink(path);
  const busy = isBusy(status);
  const composer = useRef<HTMLDivElement>(null);

  // The question box keeps the cursor: when the assistant opens and after every answer.
  useEffect(() => {
    if (!busy) composer.current?.querySelector("textarea")?.focus({ preventScroll: true });
  }, [busy]);

  const ask = async (text: string) => {
    setNotice(null);
    const exchange = await askAssistant(text, { page: path, finished: Object.keys(progress.done).slice(-ASSISTANT_LIMITS.finished) });
    if (!exchange || !account.save) return;
    try {
      await account.save(exchange);
    } catch (cause) {
      console.error("assistant save failed", cause);
      setNotice("Bu yanıt hesabına kaydedilemedi; sohbet bu sekmede durmaya devam ediyor.");
    }
  };

  const startOver = async () => {
    resetConversation();
    if (!account.clear) return;
    try {
      await account.clear();
    } catch (cause) {
      console.error("assistant clear failed", cause);
      setNotice("Kayıtlı sohbet silinemedi. Lütfen yeniden deneyin.");
    }
  };

  const questions = here?.kind === "ders" ? LESSON_QUESTIONS : here?.kind === "bolum" ? DEPT_QUESTIONS : GENERAL_QUESTIONS;
  const last = messages[messages.length - 1];
  const waiting = status === "submitted" || (status === "streaming" && last?.role === "assistant" && last.parts.length === 0);

  return (
    <div className={cn("flex min-h-0 flex-col", variant === "panel" ? "h-full" : "h-[calc(100dvh-9rem)] min-h-[32rem] overflow-hidden rounded-lg border border-border bg-card/40")}>
      <div className={cn("border-b border-border px-4 py-3", variant === "panel" && "pr-12")}>
        <div className="flex items-center gap-2.5 text-primary">
          <BrandMark className="size-6" />
          <h2 className="font-display text-lg font-medium text-foreground">ZEHRA Yardımcısı</h2>
        </div>
        <div className="mt-3">
          {IS_STATIC_SITE ? (
            <p className="text-xs leading-snug text-muted-foreground">
              Bu sohbet yalnızca bu sekmede durur. Hesabında saklamak için{" "}
              <a href="https://solo-learning-compass.lovable.app/yardimci" className="text-primary underline underline-offset-4">
                ZEHRA’nın ana sitesinde
              </a>{" "}
              giriş yap.
            </p>
          ) : (
            <AssistantAccount />
          )}
        </div>
      </div>

      <Conversation className="min-h-0">
        <ConversationContent className="gap-6 p-4">
          {messages.length === 0 ? (
            <ConversationEmptyState
              className="h-auto py-8"
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <BrandMark className="size-12 text-primary" />
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-medium text-foreground">Ne öğrenmek istiyorsun?</h3>
                  <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Derslere ve araştırma gündemine bakıp yanıtlarım, ilgili sayfaları gösteririm ve sıradaki adımı öneririm.
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {questions.map((question) => (
                    <Suggestion key={question} suggestion={question} onClick={(text) => void ask(text)} className="h-auto max-w-full whitespace-normal py-2 text-left" />
                  ))}
                </div>
              </div>
            </ConversationEmptyState>
          ) : (
            messages.map((message) => {
              if (message.role === "user") {
                return (
                  <Message key={message.id} from="user">
                    <MessageContent className="whitespace-pre-wrap">{messageText(message)}</MessageContent>
                  </Message>
                );
              }
              if (message.parts.length === 0) return null;
              const writing = busy && message.id === last?.id;
              return (
                <Message key={message.id} from="assistant" className="max-w-full">
                  <MessageContent className="w-full gap-3">
                    <AnswerParts message={message} streaming={writing} onNavigate={onNavigate} />
                    {!writing && <SourceChips sources={messageSources(message)} onNavigate={onNavigate} />}
                  </MessageContent>
                </Message>
              );
            })
          )}
          {waiting && (
            <div className="flex items-center gap-2 text-sm">
              <Search className="size-4 text-muted-foreground" aria-hidden="true" />
              <Shimmer>Derslere ve araştırmalara bakıyorum…</Shimmer>
            </div>
          )}
          {error && (
            <div role="alert" className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-foreground">
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
              <p>{error}</p>
            </div>
          )}
          {notice && <p role="status" className="text-xs text-muted-foreground">{notice}</p>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div ref={composer} className="border-t border-border p-3">
        <PromptInput onSubmit={({ text }) => void ask(text)}>
          <PromptInputTextarea
            placeholder="Bir konu, kavram ya da bölüm sor…"
            aria-label="Yardımcıya sorun"
            maxLength={ASSISTANT_LIMITS.question}
            className="min-h-14"
          />
          <PromptInputFooter className="justify-between">
            <Button type="button" variant="ghost" size="sm" onClick={() => void startOver()} disabled={messages.length === 0} className="text-muted-foreground">
              <RotateCcw className="size-3.5" aria-hidden="true" /> Yeni sohbet
            </Button>
            <PromptInputSubmit status={status} onStop={stopAnswer} aria-label={busy ? "Yanıtı durdur" : "Gönder"} />
          </PromptInputFooter>
        </PromptInput>
        <p className="mt-2 text-center text-[11px] leading-snug text-muted-foreground">
          Yanıtlar yapay zekâ ile üretilir ve hata içerebilir; kaynak sayfalardan doğrulayın.
        </p>
      </div>
    </div>
  );
}
