import Link from "next/link";
import { Avatar } from "@/components/ui/avatar.component";
import { getCurrentUser } from "@/features/account/services/account.service";

export async function AccountLink() {
  const { firstName, lastName } = await getCurrentUser();

  return (
    <Link
      href="/account"
      aria-label={`Your account, ${firstName} ${lastName}`}
      title="Your account"
      className="rounded-full"
    >
      <Avatar firstName={firstName} lastName={lastName} />
    </Link>
  );
}
