import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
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

const COLUMNS = "@3xl:grid-cols-[2fr_2fr_2fr_1fr]";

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
      <ListColumns className={COLUMNS}>
        <span>Plan</span>
        <span>Paid on</span>
        <span>Runs until</span>
        <span className="text-right">Amount</span>
      </ListColumns>
      <ul className="divide-y divide-border">
        {payments.items.map(
          ({ id, plan, amountCentavos, paidAt, coversUntil }) => (
            <ListRow key={id} className={`grid-cols-[1fr_auto] ${COLUMNS}`}>
              <span className="font-medium">
                {plans.find((option) => option.id === plan)?.name}
              </span>
              <span className="col-span-2 text-muted @sm:col-span-1 @3xl:text-foreground">
                <span className="@3xl:sr-only">Paid </span>
                {formatDay(paidAt)}
              </span>
              <span className="col-span-2 text-muted @sm:col-span-1 @sm:text-right @3xl:text-left @3xl:text-foreground">
                <span className="@3xl:sr-only">Until </span>
                {formatDay(coversUntil)}
              </span>
              <span className="col-start-2 row-start-1 text-right font-medium tabular-nums @3xl:col-start-auto @3xl:row-start-auto">
                {formatPrice(amountCentavos)}
              </span>
            </ListRow>
          ),
        )}
      </ul>
      <Pagination path="/account/plan" page={page} total={payments.total} />
    </ListCard>
  );
}
