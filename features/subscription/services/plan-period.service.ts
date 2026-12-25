import type { Plan } from "@/features/subscription/types/subscription.type";

const MONTHS: Record<Plan["period"], number> = { month: 1, year: 12 };

export function addPeriod(start: Date, period: Plan["period"]): Date {
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + MONTHS[period]);

  if (end.getUTCDate() !== start.getUTCDate()) {
    end.setUTCDate(0);
  }

  return end;
}
