"use client";

import { useEffect, useId, useState } from "react";
import { PageColumns } from "@/components/shared/page-columns.component";
import { PlanCheckout } from "@/features/subscription/components/plan-checkout.component";
import { PlanOptionCard } from "@/features/subscription/components/plan-option-card.component";
import { getYearlySaving } from "@/features/subscription/services/plan-price.service";
import type {
  PlanId,
  PlanOption,
} from "@/features/subscription/types/subscription.type";

type PlanChoiceProps = {
  title: string;
  options: PlanOption[];
  isPaymentAvailable: boolean;
};

export function PlanChoice({
  title,
  options,
  isPaymentAvailable,
}: PlanChoiceProps) {
  const titleId = useId();
  const [chosenId, setChosenId] = useState<PlanId | null>(null);
  const selected =
    options.find(({ id }) => id === chosenId) ??
    options.find(({ isSuggested }) => isSuggested) ??
    options[0];

  useEffect(() => {
    window.addEventListener("pageshow", reloadRestoredPage);
    return () => window.removeEventListener("pageshow", reloadRestoredPage);
  }, []);

  return (
    <section>
      <h2 id={titleId} className="text-lg font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-1 mb-4 text-sm text-muted">
        Both plans include everything in Teachwise.
      </p>
      <PageColumns
        aside={
          <PlanCheckout
            option={selected}
            isPaymentAvailable={isPaymentAvailable}
          />
        }
      >
        <div className="flex flex-col gap-4">
          <div
            role="radiogroup"
            aria-labelledby={titleId}
            className="grid gap-4 sm:grid-cols-2"
          >
            {options.map((option) => (
              <PlanOptionCard
                key={option.id}
                option={option}
                saving={option.period === "year" ? getYearlySaving(options) : 0}
                isSelected={option.id === selected.id}
                onSelect={() => setChosenId(option.id)}
              />
            ))}
          </div>
          {isPaymentAvailable && (
            <p className="max-w-prose text-sm text-pretty text-muted">
              You pay once on PayMongo’s secure page, and nothing renews by
              itself. We never see your card or wallet details.
            </p>
          )}
        </div>
      </PageColumns>
    </section>
  );
}

function reloadRestoredPage({ persisted }: PageTransitionEvent): void {
  if (persisted) {
    window.location.reload();
  }
}
