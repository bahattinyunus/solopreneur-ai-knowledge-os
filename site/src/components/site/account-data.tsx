import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Trash2 } from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteAccountData } from "@/lib/account-data.functions";
import { signOut } from "@/lib/auth";

/** Lets a signed-in visitor erase what their account stores; signing out afterwards clears this device's copy too. */
export function AccountData() {
  const queryClient = useQueryClient();
  const remove = useServerFn(deleteAccountData);
  const mutation = useMutation({
    mutationFn: () => remove(),
    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.clear();
      await signOut();
    },
  });

  return (
    <section aria-labelledby="veriler" className="rounded-lg border border-border bg-card p-6 sm:p-8">
      <h2 id="veriler" className="font-display text-2xl font-medium">
        Verilerin
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Neyin nerede saklandığını{" "}
        <Link to="/gizlilik" className="text-primary underline underline-offset-4">
          gizlilik sayfasında
        </Link>{" "}
        okuyabilirsin. İlerlemenin yedeğini{" "}
        <Link to="/masam" className="text-primary underline underline-offset-4">
          çalışma masandan
        </Link>{" "}
        indirebilirsin.
      </p>
      <AlertDialog>
        <AlertDialogTrigger
          disabled={mutation.isPending}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-md border border-destructive/50 px-5 text-sm text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-60"
        >
          <Trash2 className="size-4" aria-hidden="true" /> {mutation.isPending ? "Siliniyor…" : "Hesap verilerimi sil"}
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hesabındaki her şey silinsin mi?</AlertDialogTitle>
            <AlertDialogDescription>
              Tamamladığın dersler, notların, kart yanıtların, yardımcı sohbetin ve profil yazıların kalıcı olarak silinir ve çıkış yapılır. Bu işlem
              geri alınamaz.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Vazgeç</AlertDialogCancel>
            <AlertDialogAction onClick={() => mutation.mutate()}>Evet, hepsini sil</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {mutation.isError && (
        <p className="mt-4 text-sm text-destructive" role="alert">
          Verilerin silinemedi. Biraz sonra yeniden dene.
        </p>
      )}
    </section>
  );
}
