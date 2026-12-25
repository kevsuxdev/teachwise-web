import { Suspense, type ReactNode } from "react";
import { SkipLink } from "@/components/shared/skip-link.component";
import { PlanNotice } from "@/features/subscription/components/plan-notice.component";
import { MobileHeader } from "@/features/workspace/components/mobile-header.component";
import { Sidebar } from "@/features/workspace/components/sidebar.component";
import { TimeZoneSync } from "@/features/workspace/components/time-zone-sync.component";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <SkipLink />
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
