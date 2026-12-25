"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { openCheckout } from "@/features/subscription/actions/subscription.action";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function PlanCheckout({ option }: { option: PlanOption }) {
  const [state, action] = useActionState(
    openCheckout.bind(null, option.id),
    INITIAL_FORM_STATE,
  );

  return (
    <form action={action} className="flex flex-col gap-4">
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <SubmitButton pendingLabel="Opening the payment page…">
        Pay {formatPrice(option.amountCentavos)}
      </SubmitButton>
    </form>
  );
}
