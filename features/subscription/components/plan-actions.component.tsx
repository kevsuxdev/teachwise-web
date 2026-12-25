import { ActionButton } from "@/components/ui/action-button.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { setPlanCanceled } from "@/features/subscription/actions/subscription.action";
import { PlanCancelDetails } from "@/features/subscription/components/plan-cancel-details.component";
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
      description="You can undo this until the plan ends. Your payment won’t be refunded."
      details={<PlanCancelDetails name={name} endsOn={endsOn} />}
      cancelLabel="Keep plan"
      confirmLabel="Cancel plan"
      pendingLabel="Canceling…"
      action={setPlanCanceled.bind(null, true)}
    >
      Cancel plan
    </ConfirmButton>
  );
}
