import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountSettingsSkeleton } from "@/features/account/components/account-settings-skeleton.component";
import { AccountSettings } from "@/features/account/components/account-settings.component";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10">
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">
        Your account
      </h1>
      <Suspense fallback={<AccountSettingsSkeleton />}>
        <AccountSettings />
      </Suspense>
    </main>
  );
}
