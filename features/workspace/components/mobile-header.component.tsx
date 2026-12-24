import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/shared/logo.component";
import { AccountAvatar } from "@/features/account/components/account-avatar.component";
import { AccountPanel } from "@/features/workspace/components/account-panel.component";
import { MobileMenu } from "@/features/workspace/components/mobile-menu.component";
import { WorkspaceNav } from "@/features/workspace/components/workspace-nav.component";

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-card px-4 sm:px-6 lg:hidden print:hidden">
      <Link href="/dashboard" className="rounded-sm">
        <Logo className="h-6 w-auto" />
      </Link>
      <MobileMenu
        trigger={
          <Suspense
            fallback={
              <span className="block size-10 rounded-full bg-surface" />
            }
          >
            <AccountAvatar />
          </Suspense>
        }
      >
        <WorkspaceNav />
        <div className="mt-2 border-t border-border pt-2">
          <AccountPanel />
        </div>
      </MobileMenu>
    </header>
  );
}
