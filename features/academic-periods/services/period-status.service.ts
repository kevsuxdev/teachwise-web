import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";

export type PeriodStatus = "Upcoming" | "Current" | "Ended";

export function getPeriodStatus(
  { startsOn, endsOn }: AcademicPeriod,
  today: string,
): PeriodStatus {
  if (startsOn > today) {
    return "Upcoming";
  }

  return endsOn < today ? "Ended" : "Current";
}
