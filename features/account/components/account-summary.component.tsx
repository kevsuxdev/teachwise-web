import { Avatar } from "@/components/ui/avatar.component";
import { getCurrentUser } from "@/features/account/services/account.service";

export async function AccountSummary() {
  const { firstName, lastName, email } = await getCurrentUser();

  return (
    <>
      <Avatar
        firstName={firstName}
        lastName={lastName}
        className="size-9 text-sm"
      />
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-sm font-medium">
          {firstName} {lastName}
        </span>
        <span className="block truncate text-sm text-muted">{email}</span>
      </span>
    </>
  );
}
