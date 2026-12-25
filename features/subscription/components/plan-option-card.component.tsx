import { Badge } from "@/components/ui/badge.component";
import { PlanCheckout } from "@/features/subscription/components/plan-checkout.component";
import { PlanUpgrade } from "@/features/subscription/components/plan-upgrade.component";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";

type PlanOptionCardProps = {
  option: PlanOption;
  current?: PlanOption;
  saving: number;
  remainingTime: string;
  isPaymentAvailable: boolean;
};

export function PlanOptionCard({
  option,
  current,
  saving,
  remainingTime,
  isPaymentAvailable,
}: PlanOptionCardProps) {
  const { name, amountCentavos, period, isCurrent, isAvailable, note } = option;

  return (
    <li
      className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${isCurrent ? "border-link bg-surface ring-1 ring-link" : "border-border bg-card"}`}
    >
      <div className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="font-medium">{name}</h3>
        {isCurrent && <Badge>Current plan</Badge>}
      </div>
      <p className="mt-2">
        <span className="text-2xl font-semibold tracking-tight">
          {formatPrice(amountCentavos)}
        </span>{" "}
        <span className="text-muted">for 1 {period}</span>
      </p>
      <p
        className={`mt-0.5 text-sm text-pretty ${saving > 0 ? "font-medium text-success" : "text-muted"}`}
      >
        {saving > 0
          ? `${formatPrice(saving)} less than 12 monthly payments`
          : "Pay one month at a time"}
      </p>
      <p className="mt-4 text-sm text-pretty text-muted">{note}</p>
      {isAvailable && isPaymentAvailable && (
        <div className="mt-auto pt-5">
          {current ? (
            <PlanUpgrade
              option={option}
              current={current}
              remainingTime={remainingTime}
            />
          ) : (
            <PlanCheckout option={option} />
          )}
        </div>
      )}
    </li>
  );
}
