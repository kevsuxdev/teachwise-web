import { useActionState } from "react";
import { Card } from "@/components/ui/card.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { openCheckout } from "@/features/subscription/actions/subscription.action";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

type PlanCheckoutProps = { option: PlanOption; isPaymentAvailable: boolean };

export function PlanCheckout({
  option,
  isPaymentAvailable,
}: PlanCheckoutProps) {
  const [state, action] = useActionState(openCheckout, INITIAL_FORM_STATE);
  const { id, name, amountCentavos, startsOn, runsUntil } = option;
  const price = formatPrice(amountCentavos);

  return (
    <Card className="p-5 sm:p-6">
      <div aria-live="polite">
        <div className="flex items-baseline justify-between gap-4 font-semibold">
          <h3>{name}</h3>
          <p>{price}</p>
        </div>
        <dl className="mt-3 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 text-sm">
          <dt className="text-muted">Starts</dt>
          <dd className="text-right">{startsOn}</dd>
          <dt className="text-muted">Runs until</dt>
          <dd className="text-right">{runsUntil}</dd>
        </dl>
      </div>
      {isPaymentAvailable ? (
        <form action={action} className="mt-5 flex flex-col gap-4">
          {state.message && (
            <FormMessage tone="error">{state.message}</FormMessage>
          )}
          <SubmitButton
            name="plan"
            value={id}
            pendingLabel="Opening the payment page…"
            className="w-full"
          >
            Pay {price}
          </SubmitButton>
        </form>
      ) : (
        <p className="mt-5 text-sm text-pretty text-muted">
          You can’t pay online yet. We’re still setting this up, so please check
          back soon.
        </p>
      )}
    </Card>
  );
}
