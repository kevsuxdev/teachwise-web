import { getButtonClassName } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { TextLink } from "@/components/ui/text-link.component";
import { signOutEverywhere } from "@/features/account/actions/account.action";
import { AccountSection } from "@/features/account/components/account-section.component";
import { DeleteAccountButton } from "@/features/account/components/delete-account-button.component";
import { PasswordForm } from "@/features/account/components/password-form.component";
import { ProfileForm } from "@/features/account/components/profile-form.component";
import { ProfileIdentity } from "@/features/account/components/profile-identity.component";
import { getCurrentUser } from "@/features/account/services/account.service";
import { IS_ASSISTANT_LOCKED } from "@/features/assistant/services/assistant-status.service";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";
import { DocumentHeaderForm } from "@/features/document-header/components/document-header-form.component";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";
import { PreferencesForm } from "@/features/preferences/components/preferences-form.component";
import { getPreferences } from "@/features/preferences/services/preferences.service";
import { ReminderForm } from "@/features/reminders/components/reminder-form.component";
import { getReminderSettings } from "@/features/reminders/services/reminder-settings.service";
import { getPlanStatus } from "@/features/subscription/services/plan-status.service";

export async function AccountSettings() {
  const [user, planStatus, preferences, documentHeader, reminders] =
    await Promise.all([
      getCurrentUser(),
      getPlanStatus(),
      getPreferences(),
      getDocumentHeader(),
      getReminderSettings(),
    ]);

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
        title="Plan"
        description="Your free trial or paid time, and your payments."
      >
        <p className="mb-4">
          <span className="font-medium">{planStatus.name}</span>
          <span className="text-muted">
            {planStatus.status === "ended" ? ", ended on " : ", until "}
            {planStatus.endsOn}
          </span>
        </p>
        <ButtonLink href="/account/plan" variant="secondary">
          See your plan
        </ButtonLink>
      </AccountSection>
      <AccountSection
        title="Preferences"
        description={
          IS_ASSISTANT_LOCKED
            ? "Used to group your lesson plans, and to fill in the AI assistant when it opens."
            : "Used to group your lesson plans and to fill in the AI assistant."
        }
      >
        <PreferencesForm preferences={preferences} />
      </AccountSection>
      <AccountSection
        id="document-header"
        title="Document header and footer"
        description="Shown on everything you print or save as PDF, and in your Word and Excel files."
      >
        <DocumentHeaderForm header={documentHeader} />
      </AccountSection>
      <AccountSection
        title="Email reminders"
        description="At most one email a day, and only when something is coming up."
      >
        <ReminderForm settings={reminders} email={user.email} />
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
      <AccountSection
        title="Your data"
        description="Take a copy with you, or delete your account and everything in it."
      >
        <p className="mb-5 max-w-prose text-sm text-pretty text-muted">
          The download is one JSON file with all your records. The files you
          uploaded aren’t in it: download those from your resources. For
          spreadsheets, use the Excel and CSV downloads in each class. Our{" "}
          <TextLink href="/privacy">privacy notice</TextLink> explains what we
          keep and why.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="/account/export" className={getButtonClassName("secondary")}>
            Download your data
          </a>
          <DeleteAccountButton />
        </div>
      </AccountSection>
    </div>
  );
}
