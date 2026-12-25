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
    <div className="mt-5 grid">
      <ConfirmButton
        title={`Upgrade to ${option.name}?`}
        description={
          <>
            <span className="font-medium text-foreground">
              Your {current.name} plan will end
            </span>{" "}
            and {option.name} will start as soon as you pay. You keep the time
            you have left.
          </>
        }
        details={
          <PlanUpgradeDetails
            option={option}
            current={current}
            remainingTime={remainingTime}
          />
        }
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
