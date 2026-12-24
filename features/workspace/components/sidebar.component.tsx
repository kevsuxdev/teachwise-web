import Link from "next/link";
import { Logo } from "@/components/shared/logo.component";
import { AccountPanel } from "@/features/workspace/components/account-panel.component";
import { WorkspaceNav } from "@/features/workspace/components/workspace-nav.component";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col overflow-y-auto border-r border-border bg-card p-4 lg:flex print:hidden">
      <Link href="/dashboard" className="mt-2 mb-8 self-start rounded-sm px-3">
        <Logo className="h-6 w-auto" />
      </Link>
      <WorkspaceNav />
      <div className="mt-auto border-t border-border pt-3">
        <AccountPanel />
      </div>
    </aside>
  );
}
