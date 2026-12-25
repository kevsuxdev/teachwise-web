import { Badge, type BadgeTone } from "@/components/ui/badge.component";
import { Card } from "@/components/ui/card.component";
import type { PlanStatus } from "@/features/subscription/services/plan-status.service";

export function PlanSummary({ planStatus }: { planStatus: PlanStatus }) {
  const { status, name, endsOn, timeLeft, notice, isCanceled } = planStatus;
  const isEnded = status === "ended";
  const runningTone: BadgeTone = notice ? "warning" : "success";

  return (
    <Card className="p-5 sm:p-6" aria-live="polite">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="font-medium">{name}</h2>
        {isCanceled ? (
          <Badge tone="neutral">Canceled</Badge>
        ) : (
          <Badge tone={isEnded ? "danger" : runningTone}>{timeLeft}</Badge>
        )}
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        {isEnded ? "Ended" : "Until"} {endsOn}
      </p>
      <p className="mt-4 max-w-prose text-sm text-pretty text-muted">
        {isEnded
          ? "You can still open and download everything. Choose a plan to add and change your records again."
          : "After that, you can still open and download everything, but you can’t add or change anything until you pay."}
      </p>
    </Card>
  );
}
