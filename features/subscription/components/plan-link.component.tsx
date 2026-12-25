import { CreditCardIcon } from "@/components/icons/credit-card.icon";
import { NavLink } from "@/components/ui/nav-link.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { getPlanStatus } from "@/features/subscription/services/plan-status.service";

export async function PlanLink() {
  const { status, name, endsOn, timeLeft } = await getPlanStatus();

  return (
    <NavLink
      href="/account/plan"
      icon={
        <span className="flex size-7 shrink-0 items-center justify-center">
          <CreditCardIcon className="size-5" />
        </span>
      }
      note={status === "active" ? `Until ${endsOn}` : timeLeft}
    >
      {name}
    </NavLink>
  );
}

export function PlanLinkSkeleton() {
  return (
    <div className="flex min-h-11 items-center px-2 py-1">
      <Skeleton className="h-8 w-full" />
    </div>
  );
}
