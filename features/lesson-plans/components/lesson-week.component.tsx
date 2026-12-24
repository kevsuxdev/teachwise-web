import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { LessonPlanRow } from "@/features/lesson-plans/components/lesson-plan-row.component";
import type { LessonPlanSummary } from "@/features/lesson-plans/types/lesson-plan.type";
import { formatNearbyDate } from "@/lib/format-date";

type LessonWeekProps = {
  title: string;
  lessonPlans: LessonPlanSummary[];
  today: string;
};

export function LessonWeek({ title, lessonPlans, today }: LessonWeekProps) {
  return (
    <Card>
      <CardHeader title={title} />
      <ul className="divide-y divide-border">
        {lessonPlans.map((lessonPlan) => (
          <LessonPlanRow
            key={lessonPlan.id}
            id={lessonPlan.id}
            title={lessonPlan.title}
            status={lessonPlan.status}
            details={[
              getClassLabel(lessonPlan.class),
              lessonPlan.topic,
              lessonPlan.taughtOn &&
                formatNearbyDate(lessonPlan.taughtOn, today),
            ]
              .filter(Boolean)
              .join(", ")}
          />
        ))}
      </ul>
    </Card>
  );
}
