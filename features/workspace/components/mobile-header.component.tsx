import Link from "next/link";
import { Suspense } from "react";
import { MenuIcon } from "@/components/icons/menu.icon";
import { Logo } from "@/components/shared/logo.component";
import { MenuButton } from "@/components/ui/menu-button.component";
import { AccountSummary } from "@/features/account/components/account-summary.component";
import { AccountSummarySkeleton } from "@/features/account/components/account-summary-skeleton.component";
import {
  PlanLink,
  PlanLinkSkeleton,
} from "@/features/subscription/components/plan-link.component";
import { AccountPanel } from "@/features/workspace/components/account-panel.component";
import { WorkspaceNav } from "@/features/workspace/components/workspace-nav.component";

export function MobileHeader() {
  return (
    <header className="rail sticky top-0 z-10 flex h-14 items-center justify-between bg-card px-4 text-foreground sm:px-6 lg:hidden print:hidden">
      <Link href="/dashboard" className="rounded-sm">
        <Logo isReversed className="h-6 w-auto" />
      </Link>
      <MenuButton
        trigger={
          <>
            <MenuIcon className="size-5 shrink-0" />
            Menu
          </>
        }
        triggerClassName="-mr-3 flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium aria-expanded:bg-surface"
        panelClassName="fixed top-16 right-4 max-h-[calc(100dvh-5rem)] w-80 max-w-[calc(100vw-2rem)] p-2"
      >
        <WorkspaceNav />
        <div className="mt-2 border-t border-border pt-2">
          <div className="flex items-center gap-3 px-1.5 py-2">
            <Suspense fallback={<AccountSummarySkeleton />}>
              <AccountSummary />
            </Suspense>
          </div>
          <Suspense fallback={<PlanLinkSkeleton />}>
            <PlanLink />
          </Suspense>
          <AccountPanel />
        </div>
      </MenuButton>
    </header>
  );
}
