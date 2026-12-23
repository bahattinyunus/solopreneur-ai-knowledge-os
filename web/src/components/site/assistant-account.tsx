import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ManageAccountButton, SignInButton, SignOutButton, SignUpButton } from "@lovable.dev/lovable-auth-js";
import { LogOut, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable-client";
import { account, showConversation, useChatState } from "@/lib/assistant-chat";
import { clearAssistantHistory, getAssistantHistory, saveAssistantExchange } from "@/lib/assistant-history.functions";

/**
 * Sign-in controls of the assistant, and the link between the conversation and the visitor's
 * account: the saved conversation is loaded once someone is signed in, and every finished answer is
 * saved from then on.
 */
export function AssistantAccount() {
  const router = useRouter();
  const { data: session, isPending } = lovable.auth.useSession();
  const userId = session?.user.id ?? null;
  const { owner } = useChatState();
  const [authError, setAuthError] = useState<string | null>(null);

  const fetchHistory = useServerFn(getAssistantHistory);
  const save = useServerFn(saveAssistantExchange);
  const clear = useServerFn(clearAssistantHistory);
  const history = useQuery({
    queryKey: ["assistant-history", userId],
    queryFn: () => fetchHistory(),
    enabled: !!userId,
    retry: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (isPending) return;
    if (!userId) {
      if (owner !== null) showConversation([], null);
    } else if (owner !== userId && history.data && !history.isFetching) {
      showConversation(history.data, userId);
    }
  }, [isPending, userId, owner, history.data, history.isFetching]);

  useEffect(() => {
    if (!userId) return;
    account.save = ({ question, answer }) =>
      save({ data: { question: question.parts.map((p) => (p.type === "text" ? p.text : "")).join(""), answer: answer.parts } });
    account.clear = () => clear();
    return () => {
      account.save = null;
      account.clear = null;
    };
  }, [userId, save, clear]);

  const onError = (error: { message?: string } | null | undefined) => setAuthError(error?.message ?? "İşlem tamamlanamadı.");
  const refresh = () => {
    void router.invalidate();
  };

  if (isPending) return <div className="h-8" aria-hidden="true" />;

  if (!session) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="min-w-0 flex-1 text-xs leading-snug text-muted-foreground">
          Giriş yaparsan sohbetin hesabında saklanır ve her cihazında açılır.
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          <SignUpButton client={lovable.auth} callbackURL="/yardimci" errorCallbackURL="/yardimci" locale="tr" onSignedIn={refresh} onError={onError}>
            <Button variant="ghost" size="sm">Hesap oluştur</Button>
          </SignUpButton>
          <SignInButton client={lovable.auth} callbackURL="/yardimci" errorCallbackURL="/yardimci" locale="tr" onSignedIn={refresh} onError={onError}>
            <Button variant="outline" size="sm">Giriş yap</Button>
          </SignInButton>
        </div>
        {authError && <p className="w-full text-xs text-destructive" role="alert">{authError}</p>}
      </div>
    );
  }

  const name = session.user.name ?? session.user.email ?? "Hesabım";
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {session.user.image ? (
          <img src={session.user.image} alt="" className="size-7 shrink-0 rounded-full object-cover" />
        ) : (
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
            <UserRound className="size-4" aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm text-foreground">{name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {history.isError ? "Kayıtlı sohbet açılamadı; yeni iletiler yine de saklanır." : "Sohbetin hesabında saklanıyor."}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <ManageAccountButton client={lovable.auth} locale="tr" onError={onError}>
          <Button variant="ghost" size="sm">Hesabı yönet</Button>
        </ManageAccountButton>
        <SignOutButton client={lovable.auth} callbackURL="/" onSignedOut={refresh} onError={onError}>
          <Button variant="outline" size="sm">
            <LogOut className="size-3.5" aria-hidden="true" /> Çıkış yap
          </Button>
        </SignOutButton>
      </div>
      {authError && <p className="w-full text-xs text-destructive" role="alert">{authError}</p>}
    </div>
  );
}
