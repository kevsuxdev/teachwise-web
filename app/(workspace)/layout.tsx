import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Logo } from "@/components/shared/logo.component";
import { AccountLink } from "@/features/account/components/account-link.component";
import { signOut } from "@/features/auth/actions/auth.action";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="bg-panel text-panel-foreground">
        <div className="mx-auto flex w-full max-w-4xl items-center gap-2 px-6 py-3 sm:gap-4">
          <Link href="/dashboard" className="rounded-sm">
            <Logo className="h-5 w-auto sm:h-6.5" />
          </Link>
          <nav aria-label="Main" className="ml-4 hidden sm:block">
            <Link
              href="/dashboard"
              className="rounded-sm font-medium underline-offset-4 hover:underline"
            >
              Dashboard
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <Suspense
              fallback={<span className="size-10 rounded-full bg-surface/20" />}
            >
              <AccountLink />
            </Suspense>
            <SignOutForm label="Sign out" signOut={signOut} />
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
