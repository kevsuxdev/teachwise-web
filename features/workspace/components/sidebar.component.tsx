import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/shared/logo.component";
import {
  PlanLink,
  PlanLinkSkeleton,
} from "@/features/subscription/components/plan-link.component";
import { AccountMenu } from "@/features/workspace/components/account-menu.component";
import { SidebarTips } from "@/features/workspace/components/sidebar-tips.component";
import { SidebarToggle } from "@/features/workspace/components/sidebar-toggle.component";
import { WorkspaceNav } from "@/features/workspace/components/workspace-nav.component";

export function Sidebar() {
  return (
    <aside
      data-rail
      className="rail sticky top-0 z-10 hidden h-svh w-64 shrink-0 flex-col bg-card p-4 text-foreground transition-[width] duration-250 ease-out motion-reduce:transition-none lg:flex print:hidden collapsed:w-19"
    >
      <SidebarTips>
        <Link
          href="/dashboard"
          className="mt-2 mb-3 w-fit max-w-56 shrink-0 overflow-hidden rounded-sm pl-3 transition-[padding,max-width] duration-250 ease-out motion-reduce:transition-none collapsed:max-w-9.5 collapsed:pl-2"
        >
          <Logo isReversed className="h-6 w-auto max-w-none" />
        </Link>
        <div className="-mr-4 -ml-2 min-h-0 flex-1 overflow-x-hidden overflow-y-auto scroll-py-1 py-1 pl-2 [scrollbar-width:thin]">
          <div className="w-[calc(14rem-1px)] transition-[width] duration-250 ease-out motion-reduce:transition-none collapsed:w-[calc(2.75rem-1px)]">
            <WorkspaceNav />
          </div>
        </div>
        <div className="flex flex-col gap-0.5 border-t border-border pt-2">
          <Suspense fallback={<PlanLinkSkeleton />}>
            <PlanLink />
          </Suspense>
          <SidebarToggle />
          <AccountMenu />
        </div>
      </SidebarTips>
    </aside>
  );
}
