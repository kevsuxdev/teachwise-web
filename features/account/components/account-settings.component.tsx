import { Fragment } from "react";
import { Avatar } from "@/components/ui/avatar.component";
import { signOutEverywhere } from "@/features/account/actions/account.action";
import { AccountSection } from "@/features/account/components/account-section.component";
import { PasswordForm } from "@/features/account/components/password-form.component";
import { ProfileForm } from "@/features/account/components/profile-form.component";
import { getCurrentUser } from "@/features/account/services/account.service";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export async function AccountSettings() {
  const user = await getCurrentUser();

  return (
    <Fragment key={user.id}>
      <AccountSection
        title="Profile"
        description="Your name and the school where you teach."
      >
        <div className="flex flex-col gap-6">
          <Avatar
            firstName={user.firstName}
            lastName={user.lastName}
            className="size-16 text-xl"
          />
          <ProfileForm user={user} />
        </div>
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
    </Fragment>
  );
}
