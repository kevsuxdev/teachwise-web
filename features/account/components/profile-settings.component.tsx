import { ProfileForm } from "@/features/account/components/profile-form.component";
import { ProfileIdentity } from "@/features/account/components/profile-identity.component";
import { getCurrentUser } from "@/features/account/services/account.service";

export async function ProfileSettings() {
  const user = await getCurrentUser();

  return (
    <>
      <ProfileIdentity user={user} />
      <ProfileForm key={user.id} user={user} />
    </>
  );
}
