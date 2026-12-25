import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getProfile, saveProfile } from "@/lib/profile.functions";
import { profileSchema, type Profile } from "@/lib/profile";

export function ProfileEditor({ userId }: { userId: string }) {
  const fetch = useServerFn(getProfile);
  const query = useQuery({ queryKey: ["profile", userId], queryFn: () => fetch(), retry: false });
  return (
    <section aria-labelledby="profil" className="rounded-lg border border-border bg-card p-6 sm:p-8">
      <h2 id="profil" className="font-display text-2xl font-medium">Profil bilgilerin</h2>
      <p className="mt-2 text-sm text-muted-foreground">Bu bilgileri yalnızca sen görürsün. Kullanıcı adı giriş için kullanılmaz; girişin Google ile sürer.</p>
      {query.isPending ? <p role="status" className="mt-6 text-sm text-muted-foreground">Profilin yükleniyor…</p>
        : query.isError ? <div className="mt-6"><p role="alert" className="text-sm text-destructive">Profilin yüklenemedi.</p><Button variant="outline" className="mt-3" onClick={() => void query.refetch()}>Yeniden dene</Button></div>
        : <ProfileForm key={userId} userId={userId} initial={query.data} />}
    </section>
  );
}

function ProfileForm({ userId, initial }: { userId: string; initial: Profile }) {
  const [values, setValues] = useState(initial);
  const [notice, setNotice] = useState<{ error: boolean; text: string } | null>(null);
  const queryClient = useQueryClient();
  const save = useServerFn(saveProfile);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: (profile) => {
      queryClient.setQueryData(["profile", userId], profile);
      setNotice({ error: false, text: "Profilin kaydedildi." });
    },
    onError: () => setNotice({ error: true, text: "Profilin kaydedilemedi. Yeniden dene." }),
  });
  return (
    <form className="mt-6 grid gap-5 sm:grid-cols-2" onSubmit={(e) => {
      e.preventDefault();
      const parsed = profileSchema.safeParse(values);
      if (!parsed.success) { setNotice({ error: true, text: parsed.error.issues[0]?.message ?? "Bilgileri denetle." }); return; }
      setNotice(null);
      mutation.mutate({ data: parsed.data });
    }}>
      <div className="space-y-2"><Label htmlFor="profile-name">Görünen ad</Label><Input id="profile-name" value={values.displayName} maxLength={80} autoComplete="name" onChange={(e) => setValues({ ...values, displayName: e.target.value })} /></div>
      <div className="space-y-2"><Label htmlFor="profile-username">Kullanıcı adı</Label><Input id="profile-username" value={values.username} maxLength={30} autoComplete="username" onChange={(e) => setValues({ ...values, username: e.target.value })} /></div>
      <div className="space-y-2 sm:col-span-2"><Label htmlFor="profile-bio">Kısa tanıtım</Label><Textarea id="profile-bio" value={values.bio} maxLength={500} rows={3} onChange={(e) => setValues({ ...values, bio: e.target.value })} /><p className="text-xs text-muted-foreground">{values.bio.length} / 500 karakter</p></div>
      <div className="sm:col-span-2"><Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Kaydediliyor…" : "Profili kaydet"}</Button>{notice && <p className={`mt-3 text-sm ${notice.error ? "text-destructive" : "text-primary"}`} role={notice.error ? "alert" : "status"}>{notice.text}</p>}</div>
    </form>
  );
}
