import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { account, showConversation, useChatState } from "@/lib/assistant-chat";
import { clearAssistantHistory, getAssistantHistory, saveAssistantExchange } from "@/lib/assistant-history.functions";
import { signOut, useAuth } from "@/lib/auth";
import { AccountAvatar } from "./account-avatar";
import { GoogleButton } from "./google-button";

/**
 * Sign-in controls of the assistant, and the link between the conversation and the visitor's
 * account: the saved conversation is loaded once someone is signed in, and every finished answer is
 * saved from then on.
 */
export function AssistantAccount() {
  const { user, ready } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id ?? null;
  const { owner } = useChatState();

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
    if (!ready) return;
    if (!userId) {
      if (owner !== null) showConversation([], null);
    } else if (owner !== userId && history.data && !history.isFetching) {
      showConversation(history.data, userId);
    }
  }, [ready, userId, owner, history.data, history.isFetching]);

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

  if (!ready) return <div className="h-10" aria-hidden="true" />;

  if (!user) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="min-w-0 flex-1 basis-40 text-xs leading-snug text-muted-foreground">
          Giriş yaparsan sohbetin hesabında saklanır ve her cihazında açılır.
        </p>
        <GoogleButton returnTo="/yardimci" className="shrink-0" />
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <AccountAvatar user={user} />
        <div className="min-w-0">
          <p className="truncate text-sm text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {history.isError ? "Kayıtlı sohbet açılamadı; yeni iletiler yine de saklanır." : "Sohbetin hesabında saklanıyor."}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/panel">Panelim</Link>
        </Button>
        <Button variant="outline" size="sm" onClick={() => void (async () => { await queryClient.cancelQueries(); queryClient.clear(); await signOut(); })()}>
          <LogOut className="size-3.5" aria-hidden="true" /> Çıkış yap
        </Button>
      </div>
    </div>
  );
}
