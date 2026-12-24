import type { ClassSummary } from "@/features/classes/types/class.type";

export type Deadline = {
  id: string;
  title: string;
  dueOn: string;
  completedAt: string | null;
  class: ClassSummary | null;
};
