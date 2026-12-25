import { Avatar } from "@/components/ui/avatar.component";
import type { User } from "@/features/account/types/user.type";

export function ProfileIdentity({ user }: { user: User }) {
  const { firstName, lastName, email } = user;

  return (
    <div className="mb-6 flex items-center gap-4">
      <Avatar
        firstName={firstName}
        lastName={lastName}
        className="size-14 text-lg"
      />
      <div className="min-w-0">
        <p className="text-lg font-semibold tracking-tight break-words">
          {firstName} {lastName}
        </p>
        <p className="text-sm break-words text-muted">{email}</p>
      </div>
    </div>
  );
}
