import { Suspense } from "react";
import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { MenuButton } from "@/components/ui/menu-button.component";
import { AccountSummary } from "@/features/account/components/account-summary.component";
import { AccountSummarySkeleton } from "@/features/account/components/account-summary-skeleton.component";
import { AccountPanel } from "@/features/workspace/components/account-panel.component";

export function AccountMenu() {
  return (
    <MenuButton
      trigger={
        <>
          <span className="sr-only">Account menu</span>
          <span className="flex w-54 shrink-0 items-center gap-3">
            <Suspense fallback={<AccountSummarySkeleton />}>
              <AccountSummary />
            </Suspense>
            <ChevronDownIcon className="size-5 shrink-0 rotate-180 text-muted" />
          </span>
        </>
      }
      triggerClassName="flex w-full items-center overflow-hidden rounded-lg px-1 py-1.5 transition-colors hover:bg-surface/60 aria-expanded:bg-surface"
      panelClassName="fixed bottom-20 left-4 w-56 p-1.5"
    >
      <AccountPanel />
    </MenuButton>
  );
}
