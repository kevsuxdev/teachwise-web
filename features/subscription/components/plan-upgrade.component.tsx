import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { openCheckout } from "@/features/subscription/actions/subscription.action";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";

type PlanUpgradeProps = {
  option: PlanOption;
  current: PlanOption;
  endsOn: string;
};

export function PlanUpgrade({ option, current, endsOn }: PlanUpgradeProps) {
  return (
    <div className="mt-5 grid">
      <ConfirmButton
        title={`Upgrade to ${option.name}?`}
        description={`Your ${current.name} plan will end and ${option.name} will start as soon as you pay. The time you have left, until ${endsOn}, is added to the year, so ${option.name} runs until ${option.runsUntil}.`}
        confirmLabel={`Pay ${formatPrice(option.amountCentavos)}`}
        pendingLabel="Opening the payment page…"
        confirmVariant="primary"
        variant="primary"
        action={() => openCheckout(option.id)}
      >
        Upgrade to {option.name}
      </ConfirmButton>
    </div>
  );
}
