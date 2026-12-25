import { Suspense, type ReactNode } from "react";
import { PlanNotice } from "@/features/subscription/components/plan-notice.component";
import { MobileHeader } from "@/features/workspace/components/mobile-header.component";
import { Sidebar } from "@/features/workspace/components/sidebar.component";
import { TimeZoneSync } from "@/features/workspace/components/time-zone-sync.component";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to the page content
      </a>
      <TimeZoneSync />
      <Sidebar />
      <MobileHeader />
      <div className="flex min-w-0 flex-1 flex-col">
        <Suspense>
          <PlanNotice />
        </Suspense>
        {children}
      </div>
    </div>
  );
}
