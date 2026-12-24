import { Avatar } from "@/components/ui/avatar.component";
import { getCurrentUser } from "@/features/account/services/account.service";

export async function AccountAvatar() {
  const { firstName, lastName } = await getCurrentUser();

  return <Avatar firstName={firstName} lastName={lastName} />;
}
