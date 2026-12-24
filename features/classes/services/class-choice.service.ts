import type { ClassSummary } from "@/features/classes/types/class.type";

export function findChosenClass(
  classes: ClassSummary[],
  classId: string | undefined,
): ClassSummary | undefined {
  return classes.length === 1
    ? classes[0]
    : classes.find(({ id }) => id === classId);
}
