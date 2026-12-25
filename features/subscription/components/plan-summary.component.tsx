import { Badge, type BadgeTone } from "@/components/ui/badge.component";
import { Card } from "@/components/ui/card.component";
import type { PlanStatus } from "@/features/subscription/services/plan-status.service";

const RULE =
  "When the time is up, you can still open and download everything, but you can’t add or change anything until you pay.";

export function PlanSummary({ planStatus }: { planStatus: PlanStatus }) {
  const { status, name, endsOn, timeLeft, notice } = planStatus;
  const runningTone: BadgeTone = notice ? "warning" : "success";

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="text-lg font-semibold tracking-tight">{name}</h2>
        <Badge tone={status === "ended" ? "danger" : runningTone}>
          {timeLeft}
        </Badge>
      </div>
      <p className="mt-2 max-w-prose text-pretty text-muted">
        {status === "ended"
          ? `It ended on ${endsOn}. You can still open and download everything. Choose a plan to add and change your records again.`
          : `You can use everything until ${endsOn}. ${RULE}`}
      </p>
    </Card>
  );
}
