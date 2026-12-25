import { PaymentList } from "@/features/subscription/components/payment-list.component";
import { PaymentResult } from "@/features/subscription/components/payment-result.component";
import { PlanChoice } from "@/features/subscription/components/plan-choice.component";
import { PlanSummary } from "@/features/subscription/components/plan-summary.component";
import { getPlanStatus } from "@/features/subscription/services/plan-status.service";
import {
  getPayments,
  getSubscription,
} from "@/features/subscription/services/subscription.service";
import { readTextFilter, type SearchParams } from "@/lib/list-filters";
import { parsePageNumber } from "@/lib/page";

type PlanOverviewProps = { searchParams: Promise<SearchParams> };

export async function PlanOverview({ searchParams }: PlanOverviewProps) {
  const { payment, page: requestedPage } = await searchParams;
  const page = parsePageNumber(requestedPage);
  const [subscription, planStatus, payments] = await Promise.all([
    getSubscription(),
    getPlanStatus(),
    getPayments(page),
  ]);
  const { status, plans, isPaymentAvailable } = subscription;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <PaymentResult
          payment={readTextFilter(payment)}
          endsOn={planStatus.endsOn}
        />
        <PlanSummary planStatus={planStatus} />
      </div>
      <PlanChoice
        title={status === "active" ? "Add more time" : "Choose a plan"}
        plans={plans}
        isPaymentAvailable={isPaymentAvailable}
      />
      {payments.total > 0 && (
        <PaymentList payments={payments} plans={plans} page={page} />
      )}
    </div>
  );
}
