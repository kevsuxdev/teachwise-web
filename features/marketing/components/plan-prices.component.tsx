import { StartLink } from "@/features/marketing/components/start-link.component";
import {
  formatPrice,
  getYearlySaving,
} from "@/features/subscription/services/plan-price.service";
import {
  ANNUAL_PLAN,
  MONTHLY_PLAN,
} from "@/features/subscription/services/public-plans.service";

const PLANS = [
  { ...MONTHLY_PLAN, note: "Good for trying one term, a month at a time." },
  {
    ...ANNUAL_PLAN,
    note: `${formatPrice(getYearlySaving([MONTHLY_PLAN, ANNUAL_PLAN]))} less than 12 monthly payments.`,
  },
];

export function PlanPrices() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <ul className="grid divide-border max-md:divide-y md:grid-cols-2 md:divide-x">
        {PLANS.map(({ id, name, amountCentavos, period, note }) => (
          <li key={id} className="p-6 sm:p-8">
            <h2 className="text-lg font-medium">{name}</h2>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
              <span className="text-5xl font-semibold tracking-[-0.03em]">
                {formatPrice(amountCentavos)}
              </span>
              <span className="text-lg text-muted">for 1 {period}</span>
            </p>
            <p
              className={`mt-3 text-pretty ${id === "annual" ? "font-medium text-success" : "text-muted"}`}
            >
              {note}
            </p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border bg-surface p-6 sm:px-8">
        <p className="max-w-md text-pretty">
          Start with the free trial. You choose a plan only when you want to
          keep going.
        </p>
        <StartLink size="large" />
      </div>
    </div>
  );
}
