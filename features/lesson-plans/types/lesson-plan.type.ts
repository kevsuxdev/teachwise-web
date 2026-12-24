import type { ClassSummary } from "@/features/classes/types/class.type";

export type LessonPlanStatus = "draft" | "ready";

export type LessonPlanSummary = {
  id: string;
  title: string;
  status: LessonPlanStatus;
  topic: string | null;
  taughtOn: string | null;
  updatedAt: string;
  class: ClassSummary;
};

export type LessonBody = {
  objectives: string | null;
  content: string | null;
  activities: string | null;
};

export type LessonPlan = LessonPlanSummary &
  LessonBody & { isAiAssisted: boolean };

export type LessonPlanStart = Partial<
  LessonBody & Pick<LessonPlan, "title" | "topic" | "isAiAssisted">
>;
