import { FormMessage } from "@/components/ui/form-message.component";
import { findRecordId } from "@/lib/record-id";

const PAID = "paid";

type PaymentResultProps = { payment?: string; endsOn: string };

export function PaymentResult({ payment, endsOn }: PaymentResultProps) {
  if (payment === PAID) {
    return (
      <FormMessage tone="success">
        Thank you. We received your payment, and your plan now runs until{" "}
        {endsOn}.
      </FormMessage>
    );
  }

  const waitingId = findRecordId(payment);

  return (
    waitingId && (
      <FormMessage tone="warning">
        We haven’t received your payment yet. If you paid, it can take a few
        minutes, so please don’t pay again.{" "}
        <a
          href={`/account/payments/${waitingId}`}
          className="rounded-sm font-medium underline underline-offset-4"
        >
          Check again
        </a>
      </FormMessage>
    )
  );
}
