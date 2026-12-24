import type { ClassSummary } from "@/features/classes/types/class.type";

export function getClassLabel({
  name,
  section,
}: Omit<ClassSummary, "id">): string {
  return section ? `${name}, ${section}` : name;
}
