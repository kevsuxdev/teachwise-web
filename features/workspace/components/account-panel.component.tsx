import { Suspense } from "react";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { AccountSummary } from "@/features/account/components/account-summary.component";
import { signOut } from "@/features/auth/actions/auth.action";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export function AccountPanel() {
  return (
    <div className="flex flex-col gap-1">
      <Suspense fallback={<Skeleton className="m-2 h-10" />}>
        <AccountSummary />
      </Suspense>
      <ThemeToggle />
      <SignOutForm label="Sign out" signOut={signOut} variant="menu" />
    </div>
  );
}
