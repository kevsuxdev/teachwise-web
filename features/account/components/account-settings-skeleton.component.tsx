import { FormSkeleton } from "@/components/shared/form-skeleton.component";
import { AccountSection } from "@/features/account/components/account-section.component";

export function AccountSettingsSkeleton() {
  return (
    <AccountSection
      title="Profile"
      description="Your name and the school where you teach."
    >
      <FormSkeleton label="Loading your account" />
    </AccountSection>
  );
}
