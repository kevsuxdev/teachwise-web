import { PlanStep } from "@/features/subscription/components/plan-step.component";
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
    <ol className="whitespace-normal">
      <PlanStep>
        <p className="text-muted">{current.name}</p>
        <p className="text-sm font-medium text-warning">
          Ends as soon as you pay
        </p>
      </PlanStep>
      <PlanStep isMain isLast>
        <p className="font-medium">{option.name}</p>
        <p className="mt-0.5 text-2xl font-semibold tracking-tight">
          Until {option.runsUntil}
        </p>
        <p className="mt-1 text-sm text-pretty text-muted">
          1 {option.period}, plus {remainingTime} left over from {current.name}
        </p>
      </PlanStep>
    </ol>
  );
}
