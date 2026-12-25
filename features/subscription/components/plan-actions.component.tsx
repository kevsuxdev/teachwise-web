import { ActionButton } from "@/components/ui/action-button.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { setPlanCanceled } from "@/features/subscription/actions/subscription.action";
import type { PlanStatus } from "@/features/subscription/services/plan-status.service";

export function PlanActions({ planStatus }: { planStatus: PlanStatus }) {
  const { name, endsOn, isCanceled } = planStatus;

  if (isCanceled) {
    return (
      <ActionButton
        action={setPlanCanceled.bind(null, false)}
        variant="secondary"
        pendingLabel="Saving…"
      >
        Keep plan
      </ActionButton>
    );
  }

  return (
    <ConfirmButton
      title={`Cancel ${name}?`}
      description={`You can use everything until your plan ends, and change your mind until then. After that, you can still open and download your records, but you can’t add or change anything.`}
      details={
        <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2.5 rounded-xl border border-border p-4 text-sm">
          <dt className="text-muted">Runs until</dt>
          <dd className="text-right font-medium">{endsOn}</dd>
          <dt className="text-muted">Refund</dt>
          <dd className="text-right font-medium">None</dd>
        </dl>
      }
      cancelLabel="Keep plan"
      confirmLabel="Cancel plan"
      pendingLabel="Canceling…"
      action={setPlanCanceled.bind(null, true)}
    >
      Cancel plan
    </ConfirmButton>
  );
}
