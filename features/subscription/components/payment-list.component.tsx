import { ListCard } from "@/components/shared/list-card.component";
import { ListRow } from "@/components/shared/list-row.component";
import { Pagination } from "@/components/shared/pagination.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type {
  Payment,
  Plan,
} from "@/features/subscription/types/subscription.type";
import { formatDate, toCalendarDate } from "@/lib/format-date";
import type { Page } from "@/lib/page";
import { getTimeZone } from "@/lib/today";

type PaymentListProps = {
  payments: Page<Payment>;
  plans: Plan[];
  page: number;
};

export async function PaymentList({ payments, plans, page }: PaymentListProps) {
  const timeZone = await getTimeZone();
  const formatDay = (moment: string) =>
    formatDate(toCalendarDate(new Date(moment), timeZone));

  return (
    <ListCard header={<CardHeader title="Payments" />}>
      <ul className="divide-y divide-border">
        {payments.items.map(
          ({ id, plan, amountCentavos, paidAt, coversUntil }) => (
            <ListRow key={id} className="grid-cols-[1fr_auto]">
              <span className="font-medium">
                {plans.find((option) => option.id === plan)?.name}
              </span>
              <span className="text-right font-medium">
                {formatPrice(amountCentavos)}
              </span>
              <span className="text-muted">Until {formatDay(coversUntil)}</span>
              <span className="text-right text-muted">
                Paid {formatDay(paidAt)}
              </span>
            </ListRow>
          ),
        )}
      </ul>
      <Pagination path="/account/plan" page={page} total={payments.total} />
    </ListCard>
  );
}
