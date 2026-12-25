export type PlanId = "monthly" | "annual";

export type Plan = {
  id: PlanId;
  name: string;
  amountCentavos: number;
  period: "month" | "year";
  isAvailable: boolean;
};

export type PlanOption = Plan & {
  isCurrent: boolean;
  isSuggested: boolean;
  startsOn: string;
  runsUntil: string;
};

export type Subscription = {
  status: "trial" | "active" | "ended";
  plan: PlanId | null;
  endsAt: string;
  isCanceled: boolean;
  isPaymentAvailable: boolean;
  plans: Plan[];
};

export type Payment = {
  id: string;
  plan: PlanId;
  amountCentavos: number;
  paidAt: string;
  coversUntil: string;
};
