import { Badge } from "@/components/ui/badge.component";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";

type PlanUpgradeDetailsProps = {
  option: PlanOption;
  current: PlanOption;
  remainingTime: string;
};

export function PlanUpgradeDetails({
  option,
  current,
  remainingTime,
}: PlanUpgradeDetailsProps) {
  return (
    <div className="divide-y divide-border rounded-xl border border-border whitespace-normal">
      <dl className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2.5 p-4 text-sm">
        <dt className="font-medium">{current.name}</dt>
        <dd className="text-right">
          <Badge tone="warning">Ends today</Badge>
        </dd>
        <dt className="font-medium">{option.name}</dt>
        <dd className="text-right">
          <Badge>Starts today</Badge>
        </dd>
      </dl>
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2.5 p-4 text-sm">
        <dt className="text-muted">Time added</dt>
        <dd className="text-right">{remainingTime}</dd>
        <dt className="text-muted">Runs until</dt>
        <dd className="text-right">{option.runsUntil}</dd>
      </dl>
      <dl className="flex items-baseline justify-between gap-4 p-4 font-semibold">
        <dt>You pay now</dt>
        <dd className="text-lg">{formatPrice(option.amountCentavos)}</dd>
      </dl>
    </div>
  );
}
