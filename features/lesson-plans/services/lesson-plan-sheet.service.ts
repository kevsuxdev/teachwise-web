import { getClassLabel } from "@/features/classes/services/class-label.service";
import type { LessonPlan } from "@/features/lesson-plans/types/lesson-plan.type";
import { formatDate } from "@/lib/format-date";

export function describeLessonPlan({
  class: taughtClass,
  topic,
  taughtOn,
}: LessonPlan): string {
  return [getClassLabel(taughtClass), topic, taughtOn && formatDate(taughtOn)]
    .filter(Boolean)
    .join(", ");
}

export function getLessonPlanSections({
  objectives,
  content,
  activities,
}: LessonPlan): { heading: string; text: string }[] {
  return [
    { heading: "Learning objectives", text: objectives ?? "" },
    { heading: "Lesson content", text: content ?? "" },
    { heading: "Activities and materials", text: activities ?? "" },
  ].filter(({ text }) => text);
}
