import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { PaymentList } from "@/features/subscription/components/payment-list.component";
import { PaymentResult } from "@/features/subscription/components/payment-result.component";
import { PlanChoice } from "@/features/subscription/components/plan-choice.component";
import { PlanSummary } from "@/features/subscription/components/plan-summary.component";
import {
  getPlanOptions,
  getPlanStatus,
} from "@/features/subscription/services/plan-status.service";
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
  const [{ status, isPaymentAvailable }, planStatus, options, payments] =
    await Promise.all([
      getSubscription(),
      getPlanStatus(),
      getPlanOptions(),
      getPayments(page),
    ]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <PaymentResult
          payment={readTextFilter(payment)}
          endsOn={planStatus.endsOn}
        />
        <PlanSummary planStatus={planStatus} />
      </div>
      <FreshOnVisit>
        <PlanChoice
          title={status === "active" ? "Plans" : "Choose a plan"}
          options={options}
          endsOn={planStatus.endsOn}
          remainingTime={planStatus.remainingTime}
          isPaymentAvailable={isPaymentAvailable}
        />
      </FreshOnVisit>
      {payments.total > 0 && (
        <PaymentList payments={payments} plans={options} page={page} />
      )}
    </div>
  );
}
