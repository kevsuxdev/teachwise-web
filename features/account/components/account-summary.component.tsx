import { Avatar } from "@/components/ui/avatar.component";
import { CurrentLink } from "@/components/ui/current-link.component";
import { getCurrentUser } from "@/features/account/services/account.service";

export async function AccountSummary() {
  const { firstName, lastName, email } = await getCurrentUser();

  return (
    <CurrentLink
      href="/account"
      className="flex items-center gap-3 overflow-hidden rounded-lg px-1 py-1.5 transition-colors hover:bg-surface/60 active:bg-surface aria-[current=page]:bg-surface"
    >
      <span className="sr-only">Your account</span>
      <Avatar
        firstName={firstName}
        lastName={lastName}
        className="size-9 text-sm in-aria-[current=page]:bg-card"
      />
      <span className="min-w-41">
        <span className="block truncate text-sm font-medium">
          {firstName} {lastName}
        </span>
        <span className="block truncate text-sm text-muted">{email}</span>
      </span>
    </CurrentLink>
  );
}
