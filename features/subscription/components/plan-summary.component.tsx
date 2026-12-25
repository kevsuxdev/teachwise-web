import { Badge, type BadgeTone } from "@/components/ui/badge.component";
import { Card } from "@/components/ui/card.component";
import { AutoRenew } from "@/features/subscription/components/auto-renew.component";
import type { PlanStatus } from "@/features/subscription/services/plan-status.service";

export function PlanSummary({ planStatus }: { planStatus: PlanStatus }) {
  const { status, name, endsOn, timeLeft, notice } = planStatus;
  const isEnded = status === "ended";
  const runningTone: BadgeTone = notice ? "warning" : "success";

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="text-xl font-semibold tracking-tight">{name}</h2>
        <Badge tone={isEnded ? "danger" : runningTone}>{timeLeft}</Badge>
      </div>
      <p className="mt-1.5">
        {isEnded ? "Ended on" : "Runs until"}{" "}
        <span className="font-medium">{endsOn}</span>
      </p>
      <p className="mt-3 max-w-prose text-sm text-pretty text-muted">
        {isEnded
          ? "You can still open and download everything. Choose a plan to add and change your records again."
          : "After that, you can still open and download everything, but you can’t add or change anything until you pay."}
      </p>
      <AutoRenew />
    </Card>
  );
}
