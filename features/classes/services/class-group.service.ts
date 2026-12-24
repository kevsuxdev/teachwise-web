import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import type { Class } from "@/features/classes/types/class.type";

export type ClassesInPeriod = {
  academicPeriod: AcademicPeriod;
  classes: Class[];
};

export function groupByAcademicPeriod(classes: Class[]): ClassesInPeriod[] {
  const groups = Map.groupBy(
    classes,
    ({ academicPeriod }) => academicPeriod.id,
  );

  return [...groups.values()].map((group) => ({
    academicPeriod: group[0].academicPeriod,
    classes: group,
  }));
}

export function isActive({ academicPeriod }: Class, today: string): boolean {
  return academicPeriod.endsOn >= today;
}

export type PeriodStatus = "Upcoming" | "Current" | "Ended";

export function getPeriodStatus(
  academicPeriod: AcademicPeriod,
  today: string,
): PeriodStatus {
  if (isCurrentPeriod(academicPeriod, today)) {
    return "Current";
  }

  return academicPeriod.startsOn > today ? "Upcoming" : "Ended";
}

export function isCurrentPeriod(
  { startsOn, endsOn }: AcademicPeriod,
  today: string,
): boolean {
  return startsOn <= today && today <= endsOn;
}
