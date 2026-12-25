import type { Plan } from "@/features/subscription/types/subscription.type";

const CENTAVOS_PER_PESO = 100;
const MONTHS_PER_YEAR = 12;

const priceFormat = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  trailingZeroDisplay: "stripIfInteger",
});

export function formatPrice(amountCentavos: number): string {
  return priceFormat.format(amountCentavos / CENTAVOS_PER_PESO);
}

export function getYearlySaving(plans: Plan[]): number {
  const [monthly, annual] = (["month", "year"] as const).map(
    (period) => plans.find((plan) => plan.period === period)?.amountCentavos,
  );

  return monthly && annual ? monthly * MONTHS_PER_YEAR - annual : 0;
}
