import { Avatar } from "@/components/ui/avatar.component";
import { getCurrentUser } from "@/features/account/services/account.service";

export async function AccountSummary() {
  const { firstName, lastName, email } = await getCurrentUser();

  return (
    <div className="flex items-center gap-3 p-2">
      <Avatar firstName={firstName} lastName={lastName} />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">
          {firstName} {lastName}
        </p>
        <p className="truncate text-sm text-muted">{email}</p>
      </div>
    </div>
  );
}
