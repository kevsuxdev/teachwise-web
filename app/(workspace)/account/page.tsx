import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/shared/logo.component";
import { AccountSettingsSkeleton } from "@/features/account/components/account-settings-skeleton.component";
import { AccountSettings } from "@/features/account/components/account-settings.component";
import { signOut } from "@/features/auth/actions/auth.action";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <>
      <header className="bg-panel text-panel-foreground">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-6 py-3">
          <Logo />
          <SignOutForm label="Sign out" signOut={signOut} />
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <h1 className="mb-8 text-2xl font-semibold tracking-tight">
          Your account
        </h1>
        <Suspense fallback={<AccountSettingsSkeleton />}>
          <AccountSettings />
        </Suspense>
      </main>
    </>
  );
}
