import { Avatar } from "@/components/ui/avatar.component";
import type { User } from "@/features/account/types/user.type";

export function ProfileIdentity({ user }: { user: User }) {
  const { firstName, lastName, jobTitle, institution } = user;
  const role = [jobTitle, institution].filter(Boolean).join(", ");

  return (
    <div className="mb-6 flex items-center gap-4">
      <Avatar
        firstName={firstName}
        lastName={lastName}
        className="size-14 text-lg"
      />
      <div className="min-w-0">
        <p className="font-semibold break-words">
          {firstName} {lastName}
        </p>
        {role && <p className="text-sm break-words text-muted">{role}</p>}
      </div>
    </div>
  );
}
