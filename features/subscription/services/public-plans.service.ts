import type { Plan } from "@/features/subscription/types/subscription.type";

export const TRIAL_DAYS = 15;

export const MONTHLY_PLAN: Plan = {
  id: "monthly",
  name: "Pro Monthly",
  amountCentavos: 19_900,
  period: "month",
  isAvailable: true,
};

export const ANNUAL_PLAN: Plan = {
  id: "annual",
  name: "Pro Annual",
  amountCentavos: 199_900,
  period: "year",
  isAvailable: true,
};
