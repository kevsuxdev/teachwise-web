import type { ReactNode } from "react";
import { MobileHeader } from "@/features/workspace/components/mobile-header.component";
import { Sidebar } from "@/features/workspace/components/sidebar.component";
import { TimeZoneSync } from "@/features/workspace/components/time-zone-sync.component";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <TimeZoneSync />
      <Sidebar />
      <MobileHeader />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
