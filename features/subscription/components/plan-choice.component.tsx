"use client";

import { useActionState } from "react";
import { Card } from "@/components/ui/card.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { openCheckout } from "@/features/subscription/actions/subscription.action";
import {
  formatPrice,
  getYearlySaving,
} from "@/features/subscription/services/plan-price.service";
import type { Plan } from "@/features/subscription/types/subscription.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

type PlanChoiceProps = {
  title: string;
  plans: Plan[];
  isPaymentAvailable: boolean;
};

export function PlanChoice({
  title,
  plans,
  isPaymentAvailable,
}: PlanChoiceProps) {
  const [state, action] = useActionState(openCheckout, INITIAL_FORM_STATE);
  const saving = getYearlySaving(plans);

  return (
    <section>
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <p className="mt-1 max-w-prose text-sm text-pretty text-muted">
        Both plans include everything in Teachwise. You pay once for the time
        you choose, and nothing renews by itself. If you pay early, the new time
        is added to what you have left.
      </p>
      <form action={action} className="mt-4 flex flex-col gap-4">
        {state.message && (
          <FormMessage tone="error">{state.message}</FormMessage>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map(({ id, name, amountCentavos, period }) => (
            <Card key={id} className="flex flex-col p-5 sm:p-6">
              <h3 className="font-medium">{name}</h3>
              <p className="mt-2">
                <span className="text-3xl font-semibold tracking-tight">
                  {formatPrice(amountCentavos)}
                </span>{" "}
                <span className="text-muted">for 1 {period}</span>
              </p>
              <p className="mt-1 mb-5 text-sm text-muted">
                {period === "year" && saving > 0
                  ? `${formatPrice(saving)} less than paying monthly for a year`
                  : "Pay one month at a time"}
              </p>
              {isPaymentAvailable && (
                <SubmitButton
                  name="plan"
                  value={id}
                  variant={period === "year" ? "primary" : "secondary"}
                  pendingLabel="Opening the payment page…"
                  className="mt-auto w-full"
                >
                  Pay {formatPrice(amountCentavos)}
                </SubmitButton>
              )}
            </Card>
          ))}
        </div>
        <p className="max-w-prose text-sm text-pretty text-muted">
          {isPaymentAvailable
            ? "You pay on a secure page by PayMongo, which shows the ways you can pay. We never see your card or wallet details."
            : "You can’t pay online yet. We’re still setting this up, so please check back soon."}
        </p>
      </form>
    </section>
  );
}
