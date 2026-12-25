import { Card } from "@/components/ui/card.component";
import type { PlanOption } from "@/features/subscription/types/subscription.type";

type RunningPlanProps = {
  current: PlanOption;
  upgrade?: PlanOption;
  endsOn: string;
};

export function RunningPlan({ current, upgrade, endsOn }: RunningPlanProps) {
  return (
    <Card className="p-5 sm:p-6" aria-live="polite">
      <h3 className="font-semibold">{current.name} is running</h3>
      <p className="mt-2 text-sm text-pretty text-muted">
        You’ve already paid until {endsOn}.{" "}
        {upgrade
          ? `You can pay for this plan again when it ends, or choose ${upgrade.name} to upgrade now.`
          : "You can choose a plan again when it ends."}
      </p>
    </Card>
  );
}
