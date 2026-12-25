import { PlanOptionCard } from "@/features/subscription/components/plan-option-card.component";
import { getYearlySaving } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";

type PlanChoiceProps = {
  options: PlanOption[];
  remainingTime: string;
  isPaymentAvailable: boolean;
};

export function PlanChoice({
  options,
  remainingTime,
  isPaymentAvailable,
}: PlanChoiceProps) {
  const current = options.find(({ isCurrent }) => isCurrent);
  const canPay = options.some(({ isAvailable }) => isAvailable);

  return (
    <section className="mt-2">
      <h2 className="text-lg font-semibold tracking-tight">
        {current ? "Plans" : "Choose a plan"}
      </h2>
      <p className="mt-1 text-sm text-muted">
        Both plans include everything in Teachwise.
      </p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {options.map((option) => (
          <PlanOptionCard
            key={option.id}
            option={option}
            current={current}
            saving={option.period === "year" ? getYearlySaving(options) : 0}
            remainingTime={remainingTime}
            isPaymentAvailable={isPaymentAvailable}
          />
        ))}
      </ul>
      {canPay && (
        <p className="mt-4 max-w-prose text-sm text-pretty text-muted">
          {isPaymentAvailable
            ? "You pay once on PayMongo’s secure page. We never see your card or wallet details."
            : "You can’t pay online yet. We’re still setting this up, so please check back soon."}
        </p>
      )}
    </section>
  );
}
