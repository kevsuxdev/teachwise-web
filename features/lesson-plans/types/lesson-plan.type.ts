import type { ClassSummary } from "@/features/classes/types/class.type";

export type LessonPlanSummary = {
  id: string;
  title: string;
  topic: string | null;
  taughtOn: string | null;
  updatedAt: string;
  class: ClassSummary;
};

export type LessonPlan = LessonPlanSummary & {
  objectives: string | null;
  content: string | null;
  activities: string | null;
};
