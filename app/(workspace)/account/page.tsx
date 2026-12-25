import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/shared/form-skeleton.component";
import { AccountSection } from "@/features/account/components/account-section.component";
import { AccountSections } from "@/features/account/components/account-sections.component";
import { DataSection } from "@/features/account/components/data-section.component";
import { ProfileSettings } from "@/features/account/components/profile-settings.component";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <AccountSections>
      <AccountSection
        title="Profile"
        description="Your name and the school where you teach. Your sign-in email can’t be changed yet."
      >
        <Suspense fallback={<FormSkeleton label="Loading your profile" />}>
          <ProfileSettings />
        </Suspense>
      </AccountSection>
      <DataSection />
    </AccountSections>
  );
}
