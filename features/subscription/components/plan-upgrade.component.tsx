import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { openCheckout } from "@/features/subscription/actions/subscription.action";
import { PlanUpgradeDetails } from "@/features/subscription/components/plan-upgrade-details.component";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";

type PlanUpgradeProps = {
  option: PlanOption;
  current: PlanOption;
  remainingTime: string;
};

export function PlanUpgrade({
  option,
  current,
  remainingTime,
}: PlanUpgradeProps) {
  return (
    <div className="grid">
      <ConfirmButton
        title={`Upgrade to ${option.name}?`}
        description={`This ends your ${current.name} plan. You can’t switch back while ${option.name} is running.`}
        details={
          <PlanUpgradeDetails
            option={option}
            current={current}
            remainingTime={remainingTime}
          />
        }
        cancelLabel="Not now"
        confirmLabel={`Pay ${formatPrice(option.amountCentavos)}`}
        pendingLabel="Opening the payment page…"
        confirmVariant="primary"
        variant="primary"
        action={openCheckout.bind(null, option.id)}
      >
        Upgrade to {option.name}
      </ConfirmButton>
    </div>
  );
}
