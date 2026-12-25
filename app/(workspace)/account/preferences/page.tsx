import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/shared/form-skeleton.component";
import { AccountSection } from "@/features/account/components/account-section.component";
import { AccountSections } from "@/features/account/components/account-sections.component";
import { IS_ASSISTANT_LOCKED } from "@/features/assistant/services/assistant-status.service";
import { PreferencesSettings } from "@/features/preferences/components/preferences-settings.component";
import { ReminderSettings } from "@/features/reminders/components/reminder-settings.component";

export const metadata: Metadata = { title: "Preferences" };

export default function PreferencesPage() {
  return (
    <AccountSections>
      <AccountSection
        title="Teaching"
        description={
          IS_ASSISTANT_LOCKED
            ? "Used to group your lesson plans, and to fill in the AI assistant when it opens."
            : "Used to group your lesson plans and to fill in the AI assistant."
        }
      >
        <Suspense fallback={<FormSkeleton label="Loading your preferences" />}>
          <PreferencesSettings />
        </Suspense>
      </AccountSection>
      <AccountSection
        title="Email reminders"
        description="At most one email a day, and only when something is coming up."
      >
        <Suspense fallback={<FormSkeleton label="Loading your reminders" />}>
          <ReminderSettings />
        </Suspense>
      </AccountSection>
    </AccountSections>
  );
}
