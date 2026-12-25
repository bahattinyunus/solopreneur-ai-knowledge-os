import { UserRound } from "lucide-react";
import type { AccountUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

export function AccountAvatar({ user, className }: { user: AccountUser; className?: string }) {
  return user.avatar ? (
    <img src={user.avatar} alt="" referrerPolicy="no-referrer" className={cn("size-7 shrink-0 rounded-full object-cover", className)} />
  ) : (
    <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground", className)}>
      <UserRound className="size-1/2" aria-hidden="true" />
    </span>
  );
}
