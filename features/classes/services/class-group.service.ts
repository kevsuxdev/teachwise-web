import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import type { Class } from "@/features/classes/types/class.type";

const nameOrder = new Intl.Collator("en", { numeric: true });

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
    classes: group.toSorted(compareClasses),
  }));
}

export function compareClasses(first: Class, second: Class): number {
  return nameOrder.compare(getClassLabel(first), getClassLabel(second));
}

export function isActive({ academicPeriod }: Class, today: string): boolean {
  return academicPeriod.endsOn >= today;
}
