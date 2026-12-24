import { Suspense, type ReactNode } from "react";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { AccountSummary } from "@/features/account/components/account-summary.component";
import { signOut } from "@/features/auth/actions/auth.action";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export function AccountPanel({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <ThemeToggle />
      {children}
      <Suspense
        fallback={
          <div className="flex h-13 items-center gap-3 overflow-hidden px-1">
            <span className="size-9 shrink-0 rounded-full bg-surface motion-safe:animate-pulse" />
            <Skeleton className="h-4 w-32 shrink-0" />
          </div>
        }
      >
        <AccountSummary />
      </Suspense>
      <SignOutForm label="Sign out" signOut={signOut} variant="menu" />
    </div>
  );
}
