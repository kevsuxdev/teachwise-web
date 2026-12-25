import type { Metadata } from "next";
import { SettingRow } from "@/components/shared/setting-row.component";
import { signOutEverywhere } from "@/features/account/actions/account.action";
import { AccountSection } from "@/features/account/components/account-section.component";
import { AccountSections } from "@/features/account/components/account-sections.component";
import { PasswordForm } from "@/features/account/components/password-form.component";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export const metadata: Metadata = { title: "Security" };

export default function SecurityPage() {
  return (
    <AccountSections>
      <AccountSection
        title="Password"
        description="Changing it signs out your other devices."
      >
        <PasswordForm />
      </AccountSection>
      <AccountSection
        title="Devices"
        description="For when you lose a phone or use a shared computer."
        hasRows
      >
        <SettingRow
          title="Sign out everywhere"
          text="This signs you out here too."
        >
          <SignOutForm
            label="Sign out on all devices"
            signOut={signOutEverywhere}
          />
        </SettingRow>
      </AccountSection>
    </AccountSections>
  );
}
