import { z } from "zod";

/** A user's own editable profile; the username is a display handle, not a sign-in credential. */
export const profileSchema = z.object({
  username: z.string().trim().max(30, "Kullanıcı adı en fazla 30 karakter olabilir."),
  displayName: z.string().trim().max(80, "Görünen ad en fazla 80 karakter olabilir."),
  bio: z.string().trim().max(500, "Tanıtım en fazla 500 karakter olabilir."),
});
export type Profile = z.infer<typeof profileSchema>;
