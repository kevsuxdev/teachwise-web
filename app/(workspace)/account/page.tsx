import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header.component";
import { AccountSettingsSkeleton } from "@/features/account/components/account-settings-skeleton.component";
import { AccountSettings } from "@/features/account/components/account-settings.component";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <PageHeader title="Your account" />
      <Suspense fallback={<AccountSettingsSkeleton />}>
        <AccountSettings />
      </Suspense>
    </main>
  );
}
