import { signOutEverywhere } from "@/features/account/actions/account.action";
import { AccountSection } from "@/features/account/components/account-section.component";
import { PasswordForm } from "@/features/account/components/password-form.component";
import { ProfileForm } from "@/features/account/components/profile-form.component";
import { ProfileIdentity } from "@/features/account/components/profile-identity.component";
import { getCurrentUser } from "@/features/account/services/account.service";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export async function AccountSettings() {
  const user = await getCurrentUser();

  return (
    <div key={user.id} className="flex flex-col gap-10">
      <AccountSection
        title="Profile"
        description="Your name and the school where you teach."
      >
        <ProfileIdentity user={user} />
        <ProfileForm user={user} />
      </AccountSection>
      <AccountSection
        title="Password"
        description="Changing it signs out your other devices."
      >
        <PasswordForm />
      </AccountSection>
      <AccountSection
        title="Devices"
        description="Lost a phone or used a shared computer? Sign out everywhere, including here."
      >
        <SignOutForm
          label="Sign out on all devices"
          signOut={signOutEverywhere}
        />
      </AccountSection>
    </div>
  );
}
