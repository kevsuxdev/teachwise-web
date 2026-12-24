"use client";

import { SidebarIcon } from "@/components/icons/sidebar.icon";
import { Button } from "@/components/ui/button.component";
import { toggleSidebar } from "@/features/workspace/services/sidebar-state.service";

export function SidebarToggle() {
  return (
    <Button variant="menu" onClick={toggleSidebar}>
      <SidebarIcon className="size-5 shrink-0" />
      <span className="collapsed:hidden">Collapse sidebar</span>
      <span className="hidden collapsed:inline">Expand sidebar</span>
    </Button>
  );
}
