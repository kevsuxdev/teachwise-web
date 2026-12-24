import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { AccountSettingsSkeleton } from "@/features/account/components/account-settings-skeleton.component";
import { AccountSettings } from "@/features/account/components/account-settings.component";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <PageMain>
      <PageHeader title="Your account" />
      <Suspense fallback={<AccountSettingsSkeleton />}>
        <AccountSettings />
      </Suspense>
    </PageMain>
  );
}
